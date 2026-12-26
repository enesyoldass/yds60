(function () {
'use strict';
const KEY = 'yds60', EXAM = '2027-03-28', NEW_PER_DAY = 15;
const STEPS_DAYS = [0, 1, 3, 7, 14, 30, 60];
const TOPIC = { yapi:'Cümle yapısı', zaman:'Zamanlar', modal:'Modal ve passive', baglac:'Bağlaçlar', edat:'Edatlar', clause:'Relative ve noun clause', fiilimsi:'If, gerund, kısaltmalar', kelime:'Kelime', cumle:'Cümle tamamlama', ceviri:'Çeviri', diyalog:'Diyalog ve yakın anlam', okuma:'Paragraf' };
const KIND = { kelime:'Kelime', gramer:'Dil bilgisi', cumle:'Cümle tamamlama', ceviri:'Çeviri', paragraf:'Paragraf', diyalog:'Diyalog tamamlama', yakin:'Anlamca en yakın cümle', cloze:'Cloze test', ptamam:'Paragraf tamamlama', anlam:'Anlam bütünlüğünü bozan cümle' };
const DAYS = ['Paz','Pzt','Sal','Çar','Per','Cum','Cmt'];
const $ = s => document.querySelector(s), app = $('#app'), audio = $('#audio');

/* ---------- Tarih ---------- */
const local = ['localhost','127.0.0.1'].includes(location.hostname);
const fake = local && new URLSearchParams(location.search).get('tarih');
const iso = d => d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
const today = () => fake || iso(new Date());
const parse = s => { const [y,m,d] = s.split('-').map(Number); return new Date(y, m-1, d, 12); };
const addDays = (s,n) => { const d = parse(s); d.setDate(d.getDate()+n); return iso(d); };
const diff = (a,b) => Math.round((parse(b)-parse(a))/864e5);

/* ---------- Kayıt ---------- */
const blank = () => ({ v:1, words:{}, newLog:{}, ans:{}, topics:{}, mist:{}, done:{}, run:{}, place:null, log:{} });
let S = blank();
try { const raw = JSON.parse(localStorage.getItem(KEY)); if (raw && raw.v === 1) S = Object.assign(blank(), raw); } catch (e) {}
let saveFailed = false;
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { if (!saveFailed) { saveFailed = true; alert('İlerlemen kaydedilemedi. Cihazda yer kalmamış ya da gizli sekmede olabilirsin.'); } } }
const log = () => S.log[today()] || (S.log[today()] = { q:0, ok:0, c:0 });

/* ---------- İçerik dizini ---------- */
const units = YDS.units, Q = {}, W = {};
const mk = (a, passage, src) => (Q[a[0]] = { id:a[0], kind:a[1], topic:a[2], stem:a[3], opts:a[4], exp:a[5], passage, src });
const placeItems = [...YDS.placement.questions.map(a => mk(a,null,'place')), ...YDS.placement.passages.flatMap(p => p.qs.map(a => mk(a,p,'place')))];
units.forEach(u => {
  u.passages = u.passages || (u.passage ? [u.passage] : []);
  u.g = u.questions.map(a => mk(a,null,u.id));
  u.r = u.passages.flatMap(p => p.qs.map(a => mk(a,p,u.id)));
  u.words.forEach(w => W[w[0]] = { w:w[0], pos:w[1], tr:w[2], ex:w[3], exTr:w[4], unit:u });
});
YDS.extra.forEach(a => mk(a,null,'extra'));
/* Strateji rehberi */
const guides = YDS.guides;
guides.forEach(u => { u.kind = 'guide'; u.g = u.questions.map(a => mk(a,null,u.id)); u.r = u.passages.flatMap(p => p.qs.map(a => mk(a,p,u.id))); });
const unitOf = id => units.find(u => u.id === id) || guides.find(u => u.id === id);
const GUIDE = { kelime:'st_kelime', gramer:'st_gramer', cumle:'st_cumle', ceviri:'st_ceviri', paragraf:'st_oku2', diyalog:'st_diyalog', yakin:'st_diyalog', cloze:'st_cloze', ptamam:'st_butun', anlam:'st_butun' };
const guideOf = q => unitOf(q.kind === 'gramer' && ['baglac','edat'].includes(q.topic) ? 'st_baglac' : GUIDE[q.kind]);
units.forEach(u => {
  const p = (YDS.past||{})[u.id]; if (!p) { u.p = []; return; }
  u.book = YDS.booklets[p[0]];
  u.p = p[1].map(n => { const x = YDS.pastQ(p[0], n); return Q[x.id] = { id:x.id, kind:x.kind, topic:x.topic, stem:`${u.book.name} YDS, ${n}. soru`, opts:[x.ans, ...'ABCDE'.replace(x.ans,'')], exp:`Doğru şık <b>${x.ans}</b>. ${x.hint||''}`, passage:null, src:'past', page:x.page, url:u.book.url }; });
});
const weekdayUnits = units.filter(u => u.kind === 'weekday');

/* ---------- Yardımcılar ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const br = s => esc(s).replace(/\n/g,'<br>').replace(/----[.,;]?/g,'<span class="gap">$&</span>');
function rng(seed) { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h += 0x6D2B79F5; let t = Math.imul(h ^ h>>>15, 1|h); t ^= t + Math.imul(t ^ t>>>7, 61|t); return ((t ^ t>>>14)>>>0)/4294967296; }; }
function shuffle(n, seed) { const r = rng(seed), a = [...Array(n).keys()]; for (let i=n-1;i>0;i--) { const j = Math.floor(r()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
const pct = (a,b) => b ? Math.round(100*a/b) : 0;
const mainStep = u => u.kind === 'sun' ? ['test'] : ['gramer','oku'];
const doneOf = (u,s) => (S.done[u.id]||{})[s];
const complete = u => mainStep(u).every(s => doneOf(u,s));
const guideToday = () => guides.filter(u => (doneOf(u,'strateji')||{}).d === today()).pop() || guides.find(u => !doneOf(u,'strateji'));
const completeDate = u => complete(u) ? mainStep(u).map(s => doneOf(u,s).d).sort().pop() : null;

function currentUnit() {
  const t = today(), dow = parse(t).getDay();
  const fin = units.filter(u => completeDate(u) === t).pop();
  if (fin) return fin;
  const kind = dow === 6 ? 'sat' : dow === 0 ? 'sun' : null;
  if (kind) {
    const we = units.find(u => u.kind === kind && !complete(u) && weekdayUnits.some(d => d.week === u.week && complete(d)));
    if (we) return we;
  }
  return weekdayUnits.find(u => !complete(u)) || units.find(u => !complete(u)) || null;
}

/* ---------- Kelime tekrarı ---------- */
const dueWords = () => Object.keys(S.words).filter(w => W[w] && S.words[w].due <= today()).sort((a,b) => S.words[a].due < S.words[b].due ? -1 : 1);
function newWords() {
  const cur = currentUnit();
  const last = !cur ? weekdayUnits.length-1 : cur.kind === 'weekday' ? weekdayUnits.indexOf(cur)
    : Math.max(0, weekdayUnits.findIndex(u => u.week <= cur.week && !complete(u)) + 1 || weekdayUnits.filter(u => u.week <= cur.week).length) - 1;
  return weekdayUnits.slice(0,last+1).flatMap(u => u.words.map(w => w[0])).filter(w => !S.words[w]).slice(0, Math.max(0, NEW_PER_DAY - (S.newLog[today()]||0)));
}
function grade(w, g) {
  const isNew = !S.words[w], o = S.words[w] || { b:0, n:0, miss:0 };
  if (isNew) S.newLog[today()] = (S.newLog[today()]||0) + 1;
  o.n++;
  if (g === 0) { o.b = 0; o.miss++; o.due = today(); }
  else if (g === 1) { o.b = 1; o.due = addDays(today(),1); }
  else { o.b = Math.min(isNew ? 2 : o.b+1, STEPS_DAYS.length-1); o.due = addDays(today(), STEPS_DAYS[o.b]); }
  S.words[w] = o; log().c++; save();
}
const known = () => Object.values(S.words).filter(o => o.b >= 3).length;

/* ---------- Soru kaydı ---------- */
function record(q, ok, inMist) {
  const a = S.ans[q.id] || (S.ans[q.id] = { n:0, ok:0 });
  a.n++; if (ok) a.ok++; a.d = today(); a.last = ok ? 1 : 0;
  const t = S.topics[q.topic] || (S.topics[q.topic] = []); t.push(ok ? 1 : 0); if (t.length > 20) t.shift();
  const l = log(); l.q++; if (ok) l.ok++;
  if (!ok) S.mist[q.id] = { s:0, due:addDays(today(),1) };
  else if (S.mist[q.id] && (inMist || S.mist[q.id].due <= today())) {
    const m = S.mist[q.id]; m.s++;
    if (m.s >= 2) delete S.mist[q.id]; else m.due = addDays(today(),3);
  }
  save();
}
const topicRate = t => { const a = S.topics[t]||[]; return a.reduce((x,y)=>x+y,0) / (a.length||1); };
const weakness = t => { const a = S.topics[t]||[]; return 1 - (a.reduce((x,y)=>x+y,0)+1)/(a.length+2); };
const weakTopics = () => Object.keys(S.topics).filter(t => S.topics[t].length >= 2 && t !== 'okuma' && topicRate(t) < .7).sort((a,b) => weakness(b)-weakness(a));
const mistDue = () => Object.keys(S.mist).filter(i => Q[i] && S.mist[i].due <= today());
const band = () => !S.place || !S.place.done ? null : S.place.score < 13 ? 'low' : S.place.score > 20 ? 'high' : 'mid';
const weakN = () => band() === 'low' ? 8 : 5;
function weakItems() {
  const r = rng(today() + log().q);
  return Object.values(Q).filter(q => !q.passage && (q.src === 'extra' || (q.src === 'place' && band()) || units.some(u => u.id === q.src && complete(u)) || (S.done[q.src]||{}).strateji))
    .map(q => { const a = S.ans[q.id]; return { q, s: weakness(q.topic)*2.5 + (a ? 0 : 1.2) + (a && !a.last ? .8 : 0) - (a && a.d === today() ? 4 : 0) + r()*.4 }; })
    .sort((a,b) => b.s-a.s).slice(0,weakN()).map(x => x.q);
}

/* ---------- Ekran durumu ---------- */
let tab = 'bugun', view = null; // view: odak ekranı
const ICON = {
  bugun:'<path d="M4 11.5 12 5l8 6.5V20h-5v-5H9v5H4z"/>', kelime:'<rect x="7" y="4" width="13" height="13" rx="2.5"/><path d="M4 8v10a2.5 2.5 0 0 0 2.5 2.5H16"/>',
  dersler:'<path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V5c-3-.5-6 0-8 1.500z"/><path d="M12 6.500V19"/>',
  yanlis:'<path d="M20 12a8 8 0 1 1-2.500-5.800"/><path d="M20 3v4h-4"/>', ilerleme:'<path d="M5 20v-6M12 20V9M19 20V4"/>' };
const TABS = [['bugun','Bugün'],['kelime','Kelime'],['dersler','Dersler'],['yanlis','Yanlışlar'],['ilerleme','İlerleme']];

function render(keepScroll) {
  document.body.classList.toggle('focus', !!view);
  $('#tabs').innerHTML = TABS.map(([k,n]) => `<button data-a="tab" data-v="${k}" class="${tab===k?'on':''}" ${tab===k?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>${n}</button>`).join('');
  app.innerHTML = view ? VIEW[view.type]() : SCREEN[tab]();
  if (!keepScroll) scrollTo(0,0);
}
const topBar = (i,n,label) => `<div class="top"><button data-a="close" aria-label="Kapat">✕</button><div class="bar"><i style="width:${n?100*i/n:0}%"></i></div><span>${label||i+' / '+n}</span></div>`;
const task = (a,v,title,sub,right,done) => `<button class="task ${done?'done':''}" data-a="${a}" data-v="${v}"><i class="mark" style="font-style:normal">${done?'✓':''}</i><span><b>${title}</b><small>${sub}</small></span><em>${right}</em></button>`;
const res = d => d ? `${d.ok}/${d.n}` : '';

const pastTask = u => task('quiz', u.id+':cikmis', 'Çıkmış sorular', `${u.book.name} YDS, ${u.p.length} soru`, res(doneOf(u,'cikmis')) || (u.kind==='weekday'?'10 dk':'20 dk'), doneOf(u,'cikmis'));
const guideTask = (u, daily) => { const d = doneOf(u,'strateji'), n = u.g.length+u.r.length; return task('lesson', u.id+':strateji', (daily?'Strateji: ':'')+u.title, daily ? (n ? `Yöntem, örnek ve ${n} soru` : 'Kısa okuma') : u.sub, d ? (d.n ? res(d) : '') : daily ? (n ? '15 dk' : '5 dk') : '', d); };
function unitTasks(u) {
  const due = dueWords().length, nw = newWords().length, out = [];
  const did = (S.log[today()]||{}).c;
  out.push(task('cards','', 'Kelime kartları', due+nw ? `${nw} yeni, ${due} tekrar` : did ? 'Bugünkü kartlar bitti' : 'Bugün kart yok', due+nw ? '10-15 dk' : '', !(due+nw) && did));
  const gd = guideToday(); if (gd) out.push(guideTask(gd, true));
  if (u.kind === 'sun') {
    out.push(task('lesson', u.id+':test', 'Karışık test', '20 soru, süre yok', res(doneOf(u,'test')) || '35 dk', doneOf(u,'test')));
  } else {
    out.push(task('lesson', u.id+':gramer', u.kind === 'sat' ? 'Gramer tekrarı' : 'Gramer: ' + u.title, `Kısa anlatım ve ${u.g.length} soru`, res(doneOf(u,'gramer')) || (u.kind==='sat'?'30 dk':'25 dk'), doneOf(u,'gramer')));
    out.push(task('quiz', u.id+':oku', u.kind === 'sat' ? `Okuma: ${u.passages.length} paragraf` : 'Okuma: ' + u.passages[0].title, `${u.r.length} soru`, res(doneOf(u,'oku')) || (u.kind==='sat'?'40 dk':'10 dk'), doneOf(u,'oku')));
  }
  if (u.p.length) out.push(pastTask(u));
  const md = mistDue().length;
  if (u.kind === 'sun' || md) out.push(task('mist','', 'Yanlış tekrarı', md ? `${md} soru bekliyor` : 'Bekleyen yanlış yok', md ? '10 dk' : '', !md));
  if (u.kind === 'weekday') {
    const d = (S.log[today()]||{}).weak, wk = !d && weakTopics().length && weakItems()[0].topic;
    out.push(task('weak','', 'Zayıf konu antrenmanı', wk ? `Öncelik: ${TOPIC[wk]}` : d ? `${d.n} soru` : `${weakN()} karışık soru`, d ? res(d) : '5 dk', d));
  }
  return out.join('');
}

const SCREEN = {
  bugun() {
    const t = today(), left = diff(t,EXAM), u = currentUnit(), mon = addDays(t, -((parse(t).getDay()+6)%7));
    let h = left > 0 ? `<div class="count"><b>${left}</b><span><strong>gün kaldı</strong><br>YDS, 28 Mart 2027 Pazar</span></div>` : left === 0 ? '<div class="count"><span><strong>Sınav bugün. Başarılar!</strong><br>Hiçbir soruyu boş bırakma.</span></div>' : '';
    if (t >= '2027-01-27' && t <= '2027-02-11') h += `<div class="card"><b>Başvuru: 3-11 Şubat</b><br><span class="mut">Kesin tarihi ve ücreti osym.gov.tr'den kontrol et.</span></div>`;
    h += '<ul class="week">' + [...Array(7)].map((_,i) => { const d = addDays(mon,i), l = S.log[d], on = l && l.q+l.c > 0; return `<li class="${on?'on':''} ${d===t?'now':''}">${DAYS[(i+1)%7]}<i>${on?'✓':''}</i></li>`; }).join('') + '</ul>';
    if (!S.place || !S.place.done) {
      const n = S.place ? Object.keys(S.place.a).length : 0;
      h += `<div class="card"><h2 style="margin-top:0">${n ? 'Seviye testin yarım kaldı' : 'Önce seviye testi'}</h2><p>40 soru, 45-60 dakika. Bilmediğin soruda tahmin yapma, "Bilmiyorum"a bas. İstediğin yerde bırakabilirsin.</p><button class="btn" data-a="place">${n ? `Devam et (${n}/40)` : 'Teste başla'}</button></div>`;
    }
    if (!u) return h + `<div class="card"><h2 style="margin-top:0">Yüklü dersler bitti</h2><p>Yeni hafta için İlerleme'den özetini paylaş. Bu arada kelime ve yanlış tekrarına devam et.</p></div>` + task('cards','','Kelime kartları',`${dueWords().length} tekrar`,'',!dueWords().length) + task('mist','','Yanlış tekrarı',`${mistDue().length} soru`,'',!mistDue().length) + task('weak','','Zayıf konu antrenmanı',`${weakN()} soru`,'',false);
    h += `<h2>${u.kind === 'weekday' ? `${u.week}. hafta, ${weekdayUnits.filter(x=>x.week===u.week).indexOf(u)+1}. gün` : u.kind === 'sat' ? 'Cumartesi' : 'Pazar'}</h2>` + unitTasks(u);
    if (complete(u)) {
      const nx = weekdayUnits.find(x => !complete(x)) || units.find(x => !complete(x));
      h += nx ? `<p class="mut">Bugünün dersi tamam. İstersen önden gidebilirsin.</p><button class="btn sec" data-a="unit" data-v="${nx.id}">Sıradaki derse geç: ${nx.title}</button>` : '<p class="mut">Yüklü bütün dersler tamam. Yeni hafta için İlerleme\'den özetini paylaş.</p>';
    }
    return h;
  },
  kelime() {
    const due = dueWords().length, nw = newWords().length, seen = Object.keys(S.words).length;
    setTimeout(() => loadTrack(track), 0);
    return `<h1>Kelime</h1><div class="card"><p><b>${nw}</b> yeni, <b>${due}</b> tekrar bekliyor.</p><button class="btn" data-a="cards" ${due+nw?'':'disabled'}>${due+nw?'Kartlara başla':'Bugünkü kartlar bitti'}</button></div>
    <h2>Dinle</h2><div class="card"><p class="mut small">Sabah servisi için. Ekranı kilitleyebilirsin. Sıra: İngilizce, Türkçe, örnek cümle.</p>
    <div class="play">${weekdayUnits.map((u,i)=>`<button data-a="track" data-v="${i}" class="${i===track?'on':''}" aria-label="${i+1}. gün kelimeleri">${i+1}. gün</button>`).join('')}</div>
    <button class="btn sec" id="playbtn" data-a="play">${audio.paused?'▶ Oynat':'❚❚ Duraklat'}</button></div>
    <h2>Kelimelerin</h2><p class="mut small">${seen} kelime görüldü, ${known()} tanesi oturdu.</p><input type="search" id="find" placeholder="Kelime ya da anlam ara" aria-label="Kelime ara"><div class="card" id="wl">${wordList('')}</div>`;
  },
  dersler() {
    const weeks = [...new Set(units.map(u=>u.week))];
    let wd = 0;
    return '<h1>Dersler</h1><h2>Strateji rehberi</h2><p class="mut small">Her soru türüne nasıl yaklaşılır? Sırayla git ya da istediğini aç.</p>' + guides.map(u => guideTask(u)).join('') + weeks.map(w => { wd = 0; return `<h2>${w}. hafta</h2>` + units.filter(u=>u.week===w).map(u => {
      const label = u.kind==='weekday' ? `${++wd}. gün` : u.kind==='sat' ? 'Cumartesi' : 'Pazar', st = mainStep(u).map(s=>doneOf(u,s)).filter(Boolean);
      return task('unit',u.id,u.title,label, st.length ? `${st.reduce((a,d)=>a+d.ok,0)}/${st.reduce((a,d)=>a+d.n,0)}` : '', complete(u)); }).join(''); }).join('') + '<p class="mut small">Sonraki haftalar, ilerlemene göre eklenecek.</p>';
  },
  yanlis() {
    const all = Object.keys(S.mist).filter(i=>Q[i]), due = mistDue().length;
    if (!all.length) return '<h1>Yanlışlar</h1><div class="card"><p style="margin:0">Henüz yanlışın yok. Yanlış yaptığın sorular buraya gelir, iki ayrı günde doğru yapınca çıkar.</p></div>';
    return `<h1>Yanlışlar</h1><div class="card"><p><b>${due}</b> soru bugün tekrar bekliyor. İki kez doğru yaptığın soru listeden çıkar.</p><button class="btn" data-a="mist" ${due?'':'disabled'}>${due?`Tekrar et (${Math.min(due,10)} soru)`:'Bugünlük bitti'}</button></div>` +
      all.reverse().map(i => { const q = Q[i]; return `<details><summary>${br(q.src==='past' || q.kind!=='cloze' ? q.stem : q.passage.title+' '+q.stem)}</summary><p class="mut small">${TOPIC[q.topic]}${q.passage?' · '+q.passage.title:''}</p>${q.src==='past' ? `<p>${q.exp}</p>${pdfLink(q)}` : `<p><b>${esc(q.opts[0])}</b></p><p>${q.exp}</p>`}</details>`; }).join('');
  },
  ilerleme() {
    const L = Object.values(S.log), q = L.reduce((a,l)=>a+l.q,0), ok = L.reduce((a,l)=>a+l.ok,0), days = L.filter(l=>l.q+l.c).length;
    const ts = Object.keys(TOPIC).filter(t=>(S.topics[t]||[]).length).sort((a,b)=>topicRate(a)-topicRate(b));
    let h = `<h1>İlerleme</h1><div class="stats"><div class="card"><b>${days}</b><span>gün çalışma</span></div><div class="card"><b>%${pct(ok,q)}</b><span>${q} soruda doğru</span></div><div class="card"><b>${known()}</b><span>oturan kelime</span></div></div>`;
    if (S.place && S.place.done) h += `<div class="card"><b>Seviye testi: ${S.place.score}/40</b><p class="mut small" style="margin:4px 0 0">${bandText()}</p><button class="link" data-a="result">Sonucu aç</button></div>`;
    h += '<h2>Konulara göre</h2><div class="card">' + (ts.length ? '<p class="mut small">Her konudaki son 20 cevabın. En zayıf konu üstte.</p>' + ts.map(meter).join('') : '<p style="margin:0">Soru çözdükçe konu başarın burada görünecek.</p>') + '</div>';
    h += `<h2>Yeni hafta ve yedek</h2><div class="card"><p>Hafta sonu özetini kopyalayıp Claude'a gönder. Yeni haftanın soruları buna göre hazırlanır.</p><button class="btn" data-a="share">Özeti kopyala</button><button class="btn sec" data-a="backup">Yedek dosyası al</button><button class="btn sec" data-a="restore">Yedekten geri yükle</button><input type="file" id="file" accept=".json,application/json" hidden><p class="mut small" style="margin:12px 0 0">İlerlemen yalnızca bu cihazda durur. Uygulamayı silersen kaybolur, haftada bir yedek al.</p></div>`;
    return h;
  }
};
const pdfLink = q => `<a class="btn sec" href="${q.url}#page=${q.page}" target="_blank" rel="noopener">Kitapçığı aç, PDF sayfası ${q.page}</a>`;
const meter = t => { const a = S.topics[t], ok = a.reduce((x,y)=>x+y,0); return `<div class="meter"><div><span>${TOPIC[t]}</span><span class="mut">${ok}/${a.length}</span></div><div class="bar"><i style="width:${pct(ok,a.length)}%"></i></div></div>`; };
const bandText = () => ({ low:'Temel gramere ağırlık veriyoruz. Zayıf konu antrenmanın 8 soruya çıktı.', mid:'Plan olduğu gibi uygun. Zayıf konuların antrenmanda öne çıkacak.', high:'Temelin iyi. Özetini Claude\'a gönder, soru tiplerine daha erken geçelim.' }[band()]);
function wordList(f) {
  f = f.toLocaleLowerCase('tr'); const list = Object.values(W).filter(o => f ? o.w.includes(f) || o.tr.toLocaleLowerCase('tr').includes(f) : S.words[o.w]);
  return list.length ? list.map(o => `<div class="row"><b>${esc(o.w)}</b><span>${esc(o.tr)}</span></div>`).join('') : `<span class="mut">${f?'Eşleşen kelime yok.':'Kart çalıştıkça kelimelerin burada birikecek.'}</span>`;
}

/* ---------- Odak ekranları ---------- */
const VIEW = {
  cards() {
    const v = view, w = W[v.queue[0]];
    if (!w) return `${topBar(1,1,'Bitti')}<h1>Kartlar bitti</h1><div class="card"><p style="margin:0">${v.total} kelime çalıştın. İlk görüşte bilemediğin: ${v.missed.size}.</p></div><button class="btn" data-a="close">Tamam</button>`;
    return `${topBar(v.total-new Set(v.queue).size, v.total)}<button class="flash" data-a="flip"><span class="mut small">${S.words[w.w]?'Tekrar':'Yeni kelime'} · ${w.pos}</span><span class="w" lang="en">${esc(w.w)}</span>${v.flip?`<span class="t">${esc(w.tr)}</span>`:''}<span class="e" lang="en">${esc(w.ex)}</span>${v.flip?`<span class="mut">${esc(w.exTr)}</span>`:'<span class="mut small">Anlamı için dokun</span>'}</button>
    ${v.flip ? `<div class="grades"><button class="no" data-a="grade" data-v="0">Bilemedim<small>birazdan</small></button><button data-a="grade" data-v="1">Zorlandım<small>yarın</small></button><button class="ok" data-a="grade" data-v="2">Bildim<small>${nextDays(w.w)} gün sonra</small></button></div>` : '<button class="btn" data-a="flip">Anlamını göster</button>'}
    <button class="link" data-a="say">Sesli oku</button>`;
  },
  lesson() {
    const u = view.unit, n = view.step === 'gramer' ? u.g.length : u.g.length+u.r.length;
    return `<div class="top"><button data-a="close" aria-label="Kapat">✕</button></div><h1>${u.title}</h1><div class="lesson">${u.lesson}</div>${n ? `<button class="btn" data-a="quiz" data-v="${u.id}:${view.step}">${u.kind === 'guide' ? `Yöntemi dene, ${n} soru` : `${n} soruya geç`}</button>` : `<button class="btn" data-a="read" data-v="${u.id}">Okudum</button>`}`;
  },
  quiz() {
    const v = view, q = v.items[v.i];
    if (!q) return quizEnd();
    if (v.help) { const g = guideOf(q); return `<div class="top"><button data-a="help" aria-label="Soruya dön">✕</button></div><h1>${g.title}</h1><div class="lesson">${g.lesson}</div><button class="btn" data-a="help">Soruya dön</button>`; }
    const ord = v.order[q.id], sel = v.sel, chk = v.checked, L = 'ABCDE';
    const body = `<div><div class="kind">${q.src==='past'?'Çıkmış soru, ':''}${KIND[q.kind]}</div><p class="stem" lang="en">${q.kind==='cloze'&&q.passage?`${q.stem} numaralı boşluk`:br(q.stem)}</p>${q.src==='past'?`${pdfLink(q)}<p class="mut small" style="margin:12px 0">Soruyu ÖSYM kitapçığında çöz, şıkkını burada işaretle.</p>`:''}<div class="${q.src==='past'?'letters':''}">${ord.map((o,k) => `<button class="opt ${chk?(o===0?'ok':o===sel?'no':''):o===sel?'sel':''}" data-a="pick" data-v="${o}" ${chk?'disabled':''} aria-pressed="${o===sel}"><i>${L[k]}</i>${q.src==='past'?'':`<span>${esc(q.opts[o])}</span>`}</button>`).join('')}</div>
      ${chk ? `<div class="exp ${sel===0?'ok':'no'}" role="status"><strong>${sel===0?'Doğru':'Yanlış'}</strong>${q.exp}</div><button class="btn" data-a="next">${v.i+1<v.items.length?'Sonraki soru':'Bitir'}</button>`
      : v.mode === 'place' ? `<div class="go"><button class="btn" data-a="answer" ${sel==null?'disabled':''}>Sonraki soru</button><button class="btn sec" data-a="skip">Bilmiyorum</button></div>`
      : `<div class="go"><button class="btn" data-a="check" ${sel==null?'disabled':''}>Kontrol et</button></div>`}${v.mode === 'place' ? '' : '<button class="link" data-a="help">Bu soru türü nasıl çözülür?</button>'}</div>`;
    return topBar(v.i, v.items.length, `${v.i+1} / ${v.items.length}`) + (q.passage ? `<div class="split"><article class="pass" lang="en"><h3>${esc(q.passage.title)}</h3><p>${esc(q.passage.text)}</p></article>${body}</div>` : body);
  },
  result() {
    const p = S.place, by = {};
    placeItems.forEach(q => { const b = by[q.topic] || (by[q.topic] = [0,0]); b[1]++; if (p.a[q.id] === 0) b[0]++; });
    const ts = Object.keys(by).sort((a,b) => by[a][0]/by[a][1]-by[b][0]/by[b][1]);
    return `<div class="top"><button data-a="close" aria-label="Kapat">✕</button></div><h1>${p.score} / 40 doğru</h1><p>${bandText()}</p><p class="mut small">Bu kısa bir testtir, YDS puanı tahmini değildir.</p><h2>En zayıftan en güçlüye</h2><div class="card">${ts.map(t=>`<div class="meter"><div><span>${TOPIC[t]}</span><span class="mut">${by[t][0]}/${by[t][1]}</span></div><div class="bar"><i style="width:${pct(...by[t])}%"></i></div></div>`).join('')}</div><p>Yanlışların, açıklamalarıyla birlikte Yanlışlar bölümünde. Yarından itibaren tekrar karşına çıkacak.</p><button class="btn" data-a="close">Bugüne dön</button>`;
  }
};
const nextDays = w => STEPS_DAYS[S.words[w] ? Math.min(S.words[w].b+1, STEPS_DAYS.length-1) : 2];
function quizEnd() {
  const v = view, ok = Object.values(v.res).filter(x=>x).length, n = v.items.length, bad = v.items.filter(q=>!v.res[q.id]);
  return `${topBar(1,1,'Bitti')}<h1>${ok} / ${n} doğru</h1>${bad.length ? `<p>Yanlışların deftere eklendi, tekrar karşına çıkacak.</p><div class="card">${Object.entries(bad.reduce((a,q)=>(a[q.topic]=(a[q.topic]||0)+1,a),{})).map(([t,c])=>`<div class="row"><span>${TOPIC[t]}</span><b>${c} yanlış</b></div>`).join('')}</div>` : '<p>Hepsi doğru.</p>'}<button class="btn" data-a="close">Tamam</button>`;
}

function startQuiz(items, mode, key) {
  const r = key && S.run[key] ? S.run[key] : {}, order = {};
  items.forEach(q => order[q.id] = q.src==='past' ? [...'ABCDE'].map(l => q.opts.indexOf(l)) : q.kind==='anlam' ? ['I','II','III','IV','V'].map(l => q.opts.indexOf(l)) : shuffle(q.opts.length, q.id + (mode==='place' ? '' : ((S.ans[q.id]||{}).n||0) + today())));
  view = { type:'quiz', items, mode, key, order, sel:null, checked:false, res:{...r}, i:0 };
  while (view.i < items.length && items[view.i].id in view.res) view.i++;
  render();
}
function finishQuiz() {
  const v = view, ok = Object.values(v.res).filter(x=>x).length, d = { d:today(), ok, n:v.items.length };
  if (v.key) { const [u,s] = v.key.split(':'); (S.done[u] = S.done[u]||{})[s] = d; delete S.run[v.key]; }
  if (v.mode === 'weak') log().weak = d;
  save();
}
function startPlace() {
  if (!S.place) { S.place = { a:{}, done:null }; save(); }
  const order = {}; placeItems.forEach(q => order[q.id] = shuffle(5,q.id));
  view = { type:'quiz', items:placeItems, mode:'place', order, sel:null, checked:false, res:{}, i:0 };
  while (view.i < 40 && placeItems[view.i].id in S.place.a) view.i++;
  render();
}
function placeAnswer(o) {
  const v = view, q = v.items[v.i]; S.place.a[q.id] = o; record(q, o === 0); v.i++; v.sel = null;
  if (v.i >= v.items.length) { S.place.done = today(); S.place.score = placeItems.filter(q => S.place.a[q.id] === 0).length; save(); view = { type:'result' }; }
  else save();
  render();
}

/* ---------- Ses ---------- */
let track = 0, blobs = {}, wantPlay = false;
async function getTrack(i) { if (!blobs[i]) { const r = await fetch(`ses/gun${i+1}.m4a`); if (!r.ok) throw 0; blobs[i] = URL.createObjectURL(await r.blob()); } return blobs[i]; }
async function loadTrack(i) { try { const u = await getTrack(i); if (track === i && audio.src !== u) { audio.src = u; if (wantPlay) audio.play().catch(()=>{}); } } catch (e) {} }
function setTrack(i) { track = i; loadTrack(i); if (tab==='kelime' && !view) render(true); if ('mediaSession' in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title:`${i+1}. gün kelimeleri`, artist:'YDS 60+' }); }
audio.addEventListener('ended', () => { if (track+1 < weekdayUnits.length) setTrack(track+1); else { wantPlay = false; setTrack(0); } });
audio.addEventListener('playing', () => { if (track+1 < weekdayUnits.length) getTrack(track+1).catch(()=>{}); });
['play','pause'].forEach(e => audio.addEventListener(e, () => { const b = $('#playbtn'); if (b) b.textContent = audio.paused ? '▶ Oynat' : '❚❚ Duraklat'; }));
function say(t) { if (!('speechSynthesis' in window)) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = .9; speechSynthesis.speak(u); }

/* ---------- Özet ve yedek ---------- */
function summary() {
  const L = Object.entries(S.log).sort(), hard = Object.entries(S.words).filter(([,o])=>o.miss>1).map(([w])=>w);
  return ['YDS 60+ ilerleme özeti, ' + today(), S.place && S.place.done ? `Seviye testi: ${S.place.score}/40 (${S.place.done})` : 'Seviye testi: çözülmedi',
    'Konular (son 20 cevap): ' + Object.keys(S.topics).map(t=>`${TOPIC[t]} ${S.topics[t].reduce((a,b)=>a+b,0)}/${S.topics[t].length}`).join(', '),
    'Dersler: ' + (units.flatMap(u=>mainStep(u).filter(s=>doneOf(u,s)).map(s=>`${u.id}/${s} ${res(doneOf(u,s))}`)).join(', ') || 'yok'),
    'Strateji: ' + (guides.filter(u=>doneOf(u,'strateji')).map(u=>`${u.title} ${res(doneOf(u,'strateji'))}`).join(', ') || 'yok'),
    `Kelime: ${Object.keys(S.words).length} görüldü, ${known()} oturdu. Zorlananlar: ${hard.join(', ')||'yok'}`,
    'Bekleyen yanlışlar: ' + (Object.keys(S.mist).join(', ')||'yok'),
    'Günler: ' + L.slice(-14).map(([d,l])=>`${d.slice(5)}: ${l.q} soru, ${l.c} kart`).join('; ')].join('\n');
}
async function copy(t) { try { await navigator.clipboard.writeText(t); return true; } catch (e) { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); return ok; } }
async function backup() {
  const name = `yds-yedek-${today()}.json`, f = new File([JSON.stringify(S)], name, { type:'application/json' });
  if (navigator.canShare && navigator.canShare({ files:[f] }) && matchMedia('(pointer:coarse)').matches) { try { await navigator.share({ files:[f] }); } catch (e) {} return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = name; a.click();
}

/* ---------- Olaylar ---------- */
const ACT = {
  tab(v) { tab = v; view = null; render(); },
  close() { if (view && view.help) return ACT.help(); if (view && view.type === 'result') tab = 'bugun'; view = null; render(); },
  place: startPlace,
  result() { view = { type:'result' }; render(); },
  cards() { const q = [...dueWords(), ...newWords()]; if (!q.length) return; view = { type:'cards', queue:q, total:q.length, flip:false, missed:new Set() }; render(); },
  flip() { view.flip = !view.flip; render(true); },
  say() { say(view.queue[0]); },
  grade(v) { const w = view.queue.shift(); grade(w,+v); if (v === '0') { view.missed.add(w); view.queue.splice(Math.min(5,view.queue.length),0,w); } view.flip = false; render(); },
  lesson(v) { const [u,s] = v.split(':'); view = { type:'lesson', unit:unitOf(u), step:s }; render(); },
  help() { view.help = !view.help; render(); },
  read(v) { (S.done[v] = S.done[v]||{}).strateji = { d:today(), ok:0, n:0 }; save(); ACT.close(); },
  quiz(v) { const [id,s] = v.split(':'), u = unitOf(id); startQuiz(s==='cikmis' ? u.p : s==='oku' ? u.r : s==='test' || s==='strateji' ? [...u.g,...u.r] : u.g, 'unit', v); },
  mist() { const i = mistDue().slice(0,10).map(x=>Q[x]); if (i.length) startQuiz(i,'mist'); },
  weak() { startQuiz(weakItems(),'weak'); },
  unit(v) { const u = units.find(x=>x.id===v); view = { type:'unit', unit:u }; render(); },
  pick(v) { view.sel = +v; render(true); },
  check() { const v = view, q = v.items[v.i], ok = v.sel === 0; if (v.sel == null) return; v.checked = true; v.res[q.id] = ok; record(q, ok, v.mode==='mist'); if (v.key) { S.run[v.key] = v.res; save(); } if (v.i === v.items.length-1) finishQuiz(); render(true); const e = $('.exp'); if (e) e.scrollIntoView({ block:'center' }); },
  next() { view.i++; view.sel = null; view.checked = false; render(); },
  answer() { if (view.sel != null) placeAnswer(view.sel); },
  skip() { placeAnswer(-1); },
  track(v) { setTrack(+v); },
  play() { if (audio.paused) { wantPlay = true; if (audio.src) audio.play().catch(()=>{}); else loadTrack(track); } else { wantPlay = false; audio.pause(); } },
  async share(_, b) { b.textContent = await copy(summary()) ? 'Kopyalandı' : 'Kopyalanamadı'; },
  backup, restore() { $('#file').click(); }
};
VIEW.unit = () => { const u = view.unit; return `<div class="top"><button data-a="close" aria-label="Kapat">✕</button></div><h1>${u.title}</h1>` + (u.kind==='sun' ? task('lesson',u.id+':test','Karışık test',`${u.g.length+u.r.length} soru`,res(doneOf(u,'test')),doneOf(u,'test'))
  : task('lesson',u.id+':gramer','Gramer',`Anlatım ve ${u.g.length} soru`,res(doneOf(u,'gramer')),doneOf(u,'gramer')) + task('quiz',u.id+':oku','Okuma',`${u.passages.length} paragraf, ${u.r.length} soru`,res(doneOf(u,'oku')),doneOf(u,'oku')))
  + (u.p.length ? pastTask(u) : '') + (u.words.length ? `<h2>Günün kelimeleri</h2><div class="card">${u.words.map(w=>`<div class="row"><b>${esc(w[0])}</b><span>${esc(w[2])}</span></div>`).join('')}</div>` : ''); };

document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) ACT[b.dataset.a](b.dataset.v, b); });
document.addEventListener('input', e => { if (e.target.id === 'find') $('#wl').innerHTML = wordList(e.target.value.trim()); });
document.addEventListener('change', async e => {
  if (e.target.id !== 'file' || !e.target.files[0]) return;
  try { const d = JSON.parse(await e.target.files[0].text()); if (!d || d.v !== 1 || typeof d.words !== 'object' || typeof d.log !== 'object') throw 0;
    if (confirm('Bu cihazdaki ilerlemenin yerine yedek yüklensin mi?')) { S = Object.assign(blank(), d); save(); render(); } }
  catch (x) { alert('Bu dosya bir YDS 60+ yedeği değil.'); }
  e.target.value = '';
});
document.addEventListener('keydown', e => {
  if (!view || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'Escape') return ACT.close();
  if (view.help) return;
  if (view.type === 'quiz' && view.items[view.i]) {
    const n = '12345'.indexOf(e.key);
    if (n >= 0 && !view.checked) ACT.pick(view.order[view.items[view.i].id][n]);
    else if (e.key === 'Enter') { e.preventDefault(); view.checked ? ACT.next() : view.mode === 'place' ? ACT.answer() : ACT.check(); }
  } else if (view.type === 'cards' && view.queue.length) {
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); ACT.flip(); }
    else if (view.flip && '123'.includes(e.key)) ACT.grade(String(e.key-1));
  }
});

/* ---------- Çevrimdışı ve güncelleme ---------- */
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(()=>{});
let shownDay = today();
document.addEventListener('visibilitychange', () => { if (document.hidden) return; if (shownDay !== today()) { shownDay = today(); if (!view) render(); } });
if ('serviceWorker' in navigator && !new URLSearchParams(location.search).has('nosw')) {
  navigator.serviceWorker.register('sw.js').then(reg => {
    const offer = w => { const b = $('#banner'); b.hidden = false; b.innerHTML = '<span>Yeni içerik hazır</span><button>Yükle</button>'; b.querySelector('button').onclick = () => { navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once:true }); w.postMessage('gec'); }; };
    if (reg.waiting && navigator.serviceWorker.controller) offer(reg.waiting);
    const watch = w => w && w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) offer(w); });
    watch(reg.installing);
    reg.addEventListener('updatefound', () => watch(reg.installing));
    document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(()=>{}); });
  }).catch(()=>{});
}
window.YDSTest = { Q, W, units, guides, placeItems, get S() { return S; }, currentUnit, newWords, dueWords, weakItems, summary };
render();
})();

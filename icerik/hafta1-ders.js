// 1. hafta: cümle yapısı ve temel zamanlar. DOĞRU SEÇENEK HER ZAMAN İLK SIRADA.
(function () {
const W = YDS.week1words;
YDS.units.push(
{ id:"h1g1", week:1, kind:"weekday", title:"Cümlenin iskeleti", words:W[0],
  lesson:`
<p>YDS cümleleri uzundur ama her birinin bir iskeleti vardır: <b>özne + yüklem</b>. İskeleti bulursan gerisi yalnızca ek bilgidir.</p>
<h3>Üç adımda iskelet</h3>
<ol><li><b>Çekimli fiili bul.</b> Zaman taşıyan fiil: <i>is, has, increased, can help</i>.</li>
<li><b>"Kim, ne?" diye sor.</b> Cevap öznedir.</li>
<li><b>Aradakileri paranteze al.</b> Edatlı gruplar (<i>of, in, with…</i>) ve <i>who / which / that</i> ile başlayan bölümler özne değildir.</li></ol>
<div class="ex"><b>The number</b> (of people) (who work from home) <b>has increased</b> (since 2020).<span>Evden çalışan insanların sayısı 2020'den beri arttı.</span></div>
<h3>Özne tekil mi, çoğul mu?</h3>
<p>Fiil, kendisine en yakın isme değil <b>asıl özneye</b> uyar.</p>
<table><tr><th>Özne</th><th>Fiil</th></tr>
<tr><td>The number of students</td><td>tekil: <b>has</b> increased</td></tr>
<tr><td>A number of students</td><td>çoğul: <b>have</b> complained</td></tr>
<tr><td>Each of / One of the students</td><td>tekil: <b>is</b></td></tr>
<tr><td>Learning languages (V-ing)</td><td>tekil: <b>takes</b> time</td></tr></table>
<h3>Bir cümlede kaç yüklem olur?</h3>
<p>İki çekimli fiil varsa onları bağlayan bir şey olmalı: bağlaç (<i>because, although</i>), <i>who / which / that</i> ya da noktalı virgül. Bağlayan yoksa fiillerden biri V-ing, V3 ya da to V hâlindedir.</p>
<div class="tip">Paragraf okurken de aynısını yap: önce yüklem, sonra özne, en son ayrıntı.</div>`,
  questions:[
["h1g1a","gramer","yapi","The main cause of these problems ---- poor planning.",["is","are","being","to be","have been"],"Özne <b>The main cause</b> (tekil). \"of these problems\" araya giren ek bilgi."],
["h1g1b","gramer","yapi","The number of people who live alone ---- steadily since the 1980s.",["has increased","have increased","increasing","to increase","are increasing"],"<b>The number of</b> tekildir: has. since de Present Perfect ister."],
["h1g1c","gramer","yapi","A number of scientists ---- that the theory is incomplete.",["believe","believes","believing","to believe","is believed"],"<b>A number of</b> = birçok → çoğul fiil: believe."],
["h1g1d","gramer","yapi","Learning a new language at an older age ---- time and patience.",["requires","require","requiring","to require","are requiring"],"Özne <b>Learning ...</b> (V-ing) tekil sayılır: requires."],
["h1g1e","gramer","yapi","The bridge ---- the two halves of the city was built in 1973.",["connecting","connects","connected by","is connecting","has connected"],"Cümlenin yüklemi zaten <b>was built</b>. Bağlaç olmadığı için ikinci çekimli fiil gelemez: connecting (= which connects)."],
["h1g1f","gramer","yapi","Each of the students in these classes ---- given a separate project.",["is","are","have","being","were"],"<b>Each of</b> + çoğul isim → tekil fiil."],
["h1g1g","gramer","yapi","In which option is the main verb of this sentence given?\n\"The medicine that doctors recommended to the patients caused serious side effects.\"",["caused","recommended","doctors","effects","patients"],"\"that doctors recommended to the patients\" paranteze alınır. İskelet: <b>The medicine caused</b> side effects."],
["h1g1h","gramer","yapi","The houses near the river ---- badly damaged in the flood last year.",["were","was","is","being","has been"],"Özne <b>The houses</b> (çoğul), river değil. last year → were."]
  ],
  passage:{ id:"h1p1", title:"The Potato Arrives in Europe", text:"Today the potato is one of the most common foods in Europe, but it was not always welcome there. Spanish explorers brought it from South America in the sixteenth century. At first, many Europeans refused to eat it. Some believed that it caused disease, while others thought that a plant which grew under the ground was fit only for animals. Attitudes gradually changed, mainly because the potato had clear advantages. It grew well in poor soil and produced more food per field than wheat did. During wars, it was also safer than grain, since armies could not easily carry away a crop that was still in the ground. By the nineteenth century, millions of people depended on it.",
    qs:[
["h1p1a","paragraf","okuma","According to the passage, many Europeans did not want to eat potatoes at first because ----.",["they had false beliefs about the plant","potatoes were too expensive","wheat was easier to grow","potatoes did not grow well in Europe","Spanish explorers warned them about it"],"Kanıt: \"Some <b>believed</b> that it caused disease\" ve yalnızca hayvanlara uygun olduğu düşüncesi."],
["h1p1b","paragraf","okuma","It is stated in the passage that the potato ----.",["provided more food than wheat on the same area of land","needed rich soil to grow well","was first grown in Spain","was preferred mainly by soldiers","disappeared during wars"],"Kanıt: \"produced <b>more food per field than wheat</b>\"."],
["h1p1c","paragraf","okuma","It can be understood from the passage that during wars potatoes were ----.",["harder for armies to take than grain","used mostly to feed animals","the only food that people could find","sold to other countries","collected before they were ready"],"Kanıt: orduların toprak altındaki ürünü <b>kolayca götürememesi</b>."]
    ]}
},
{ id:"h1g2", week:1, kind:"weekday", title:"Simple Present ve Present Continuous", words:W[1],
  lesson:`
<h3>Simple Present: V1 / V1-s</h3>
<p>Genel gerçekler, alışkanlıklar ve bilimsel bilgiler. YDS metinlerinin temel zamanıdır.</p>
<div class="ex">Water <b>boils</b> at a lower temperature on high mountains.<span>Su yüksek dağlarda daha düşük sıcaklıkta kaynar.</span></div>
<h3>Present Continuous: am / is / are + V-ing</h3>
<p>Şu an süren ya da bugünlerde değişmekte olan durumlar.</p>
<div class="ex">Sea levels <b>are rising</b> faster than expected.<span>Deniz seviyeleri beklenenden hızlı yükseliyor.</span></div>
<table><tr><th>Simple Present</th><th>Present Continuous</th></tr>
<tr><td>usually, often, rarely, every year, generally</td><td>now, currently, at the moment, nowadays, more and more</td></tr></table>
<h3>-ing almayan fiiller</h3>
<p>Durum bildirenler genelde -ing almaz: <b>know, believe, need, belong, contain, consist of, seem, depend on, own</b>.</p>
<div class="ex">This drink <b>contains</b> caffeine. <s>is containing</s><span>Bu içecek kafein içeriyor.</span></div>
<div class="tip">Türkçede "içeriyor, biliyor" dediğimiz için bu fiillerde hata yapmak kolaydır. Eke değil, fiilin anlamına bak.</div>`,
  questions:[
["h1g2a","gramer","zaman","Currently, the company ---- a new type of battery that charges in five minutes.",["is developing","develops","developed","had developed","was developing"],"<b>Currently</b> → şu sıralar süren iş: is developing."],
["h1g2b","gramer","zaman","The human body ---- approximately 206 bones in adulthood.",["contains","is containing","contain","was containing","containing"],"Genel gerçek ve durum fiili: <b>contains</b>. contain -ing almaz."],
["h1g2c","gramer","zaman","Bears usually ---- very little during the winter months.",["eat","are eating","eats","ate","have eaten"],"<b>usually</b> + genel gerçek; özne çoğul: eat."],
["h1g2d","gramer","zaman","More and more people ---- to live in smaller cities these days.",["are choosing","chooses","chose","had chosen","were choosing"],"<b>More and more</b> ve <b>these days</b> süregelen değişimi gösterir."],
["h1g2e","gramer","zaman","This land ---- to a family that has farmed here for generations.",["belongs","is belonging","belong","are belonging","belonging"],"<b>belong to</b> durum fiilidir, -ing almaz. Özne tekil: belongs."],
["h1g2f","gramer","zaman","The moon ---- around the Earth in about 27 days.",["travels","is travelling","travel","has travelled","was travelling"],"Değişmeyen bilimsel gerçek: Simple Present, tekil özne → travels."],
["h1g2g","gramer","zaman","Although experts ---- that the vaccine is safe, some people still refuse it.",["believe","are believing","believes","believing","had believed"],"believe durum fiili; özne experts çoğul. Yan taraftaki \"<b>still refuse</b>\" de present."],
["h1g2h","cumle","cumle","The world's population is growing rapidly; ----.",["therefore, the demand for food is increasing","however, more people are being born every day","for example, there is enough food for everyone","otherwise, cities are becoming more crowded","instead, it reached one billion around 1800"],"Nüfus artışının sonucu gıda talebinin artması: <b>therefore</b>. however zıtlık ister; oysa daha çok doğum aynı yönde."]
  ],
  passage:{ id:"h1p2", title:"Why We Need to Sleep", text:"Sleep may look like a waste of time, but the brain is far from inactive during the night. While we are asleep, it processes the experiences of the day and strengthens important memories. In one type of experiment, two groups of people learn the same list of words. One group sleeps before being tested, whereas the other stays awake for the same number of hours. Those who sleep usually remember more. Sleep also affects our mood and our ability to make decisions. A person who has slept badly tends to react more slowly and to take greater risks. For this reason, many experts argue that sleeping less in order to study more is a poor strategy for students.",
    qs:[
["h1p2a","paragraf","okuma","It is clear from the passage that during sleep the brain ----.",["continues to work actively","stops processing information","loses unimportant words","works only if we are tired","makes better decisions"],"Kanıt: \"the brain is <b>far from inactive</b>\" = hiç de hareketsiz değil."],
["h1p2b","paragraf","okuma","In the experiment described in the passage, ----.",["both groups study the same material","only one group is given a test","the groups learn different words","one group sleeps longer than the other","people who stay awake get better results"],"Kanıt: \"two groups of people learn <b>the same list of words</b>\". İkinci grup hiç uyumuyor."],
["h1p2c","paragraf","okuma","According to many experts, students who sleep less to study more ----.",["are not using an effective method","remember more words","take fewer risks","react faster in exams","need special training"],"Kanıt: \"is a <b>poor strategy</b>\" = kötü bir yöntem."]
    ]}
},
{ id:"h1g3", week:1, kind:"weekday", title:"Simple Past ve Present Perfect", words:W[2],
  lesson:`
<p>Bu ikisi YDS'nin en sevdiği ayrımdır. Türkçede ikisi de "yaptı" diye çevrilebildiği için karışır.</p>
<h3>Simple Past: V2</h3>
<p>Zamanı <b>belli ve bitmiş</b> olay.</p>
<div class="ex">Fleming <b>discovered</b> penicillin in 1928.<span>Fleming penisilini 1928'de keşfetti.</span></div>
<h3>Present Perfect: have / has + V3</h3>
<p>Geçmişte başlayıp <b>bugüne uzanan</b> ya da zamanı söylenmeyen, etkisi süren olay.</p>
<div class="ex">Antibiotics <b>have saved</b> millions of lives since the 1940s.<span>Antibiyotikler 1940'lardan beri milyonlarca hayat kurtardı.</span></div>
<table><tr><th>Simple Past</th><th>Present Perfect</th></tr>
<tr><td>in 1999, last year, two days ago, in the 19th century, when…</td><td>since 1999, so far, recently, over the last ten years, already, yet, until now</td></tr></table>
<h3>since ve for</h3>
<p><b>since</b> + başlangıç noktası (since 2010). <b>for</b> + süre (for ten years).</p>
<div class="ex">Life <b>has changed</b> since the internet <b>became</b> popular.<span>İnternet yaygınlaştığından beri hayat değişti.</span></div>
<p>Kalıp: <b>have V3 + since + V2</b>.</p>
<div class="tip">for tek başına yetmez. "He lived there for ten years" olay bittiyse doğrudur. Bugüne uzanıp uzanmadığına bak.</div>`,
  questions:[
["h1g3a","gramer","zaman","The Industrial Revolution ---- in Britain in the eighteenth century.",["began","has begun","begins","had been beginning","has been beginning"],"<b>in the eighteenth century</b> bitmiş zaman: Simple Past."],
["h1g3b","gramer","zaman","Since it opened in 2004, the museum ---- more than five million visitors.",["has attracted","attracted","attracts","is attracting","was attracting"],"<b>Since</b> + V2, ana cümlede have/has V3."],
["h1g3c","gramer","zaman","So far, researchers ---- only a small part of the ocean floor.",["have explored","explored","explore","had explored","were exploring"],"<b>So far</b> (şimdiye kadar) → Present Perfect."],
["h1g3d","gramer","zaman","Over the last fifty years, the average temperature of the lake ---- by two degrees.",["has risen","rose","rises","is rising","had risen"],"<b>Over the last fifty years</b> bugüne uzanır: has risen."],
["h1g3e","gramer","zaman","The writer ---- his first novel when he was only nineteen.",["published","has published","publishes","has been publishing","will publish"],"<b>when he was nineteen</b> belli bir geçmiş zaman: published."],
["h1g3f","gramer","baglac","Living conditions in the area have improved greatly ---- the new hospital was built.",["since","for","ago","during","until"],"have V3 + <b>since</b> + V2 kalıbı. during isim alır, cümle almaz."],
["h1g3g","gramer","zaman","Electric cars ---- in the nineteenth century, but they ---- truly popular only recently.",["appeared / have become","have appeared / became","appear / become","had appeared / become","were appearing / had become"],"İlk boşluk bitmiş zaman (in the nineteenth century), ikincisi <b>recently</b> ile bugüne bağlı."],
["h1g3h","ceviri","ceviri","Scientists have not yet found a complete cure for the disease.",["Bilim insanları hastalık için henüz kesin bir tedavi bulamamıştır.","Bilim insanları hastalık için kesin bir tedavi bulamayacaktır.","Bilim insanlarına göre hastalığın henüz kesin bir tedavisi yoktu.","Bilim insanları hastalığın tedavisini henüz yeterince araştırmamıştır.","Hastalığın kesin tedavisini bulan bilim insanı henüz bilinmemektedir."],"have not <b>yet</b> found = henüz bulamadı. Yalnızca özne, zaman ve olumsuzluğu eşleştirmen yeterli."]
  ],
  passage:{ id:"h1p3", title:"The Clever Octopus", text:"Octopuses are among the most intelligent animals in the sea. In laboratories, they have learned to open jars, find their way through mazes and even recognise individual people. What makes this surprising is that they are not related to other intelligent animals such as apes or dolphins. In fact, about two thirds of an octopus's nerve cells are located in its arms rather than in its brain. As a result, each arm can respond to the environment to some extent on its own. Despite their abilities, most octopuses live for only one or two years, and the young do not learn from their parents, since the mother dies soon after her eggs open. Each octopus, therefore, has to discover the world by itself.",
    qs:[
["h1p3a","paragraf","okuma","It is stated in the passage that most of an octopus's nerve cells ----.",["are found in its arms","are located in its brain","develop after its second year","are similar to those of dolphins","are lost when it is in a laboratory"],"Kanıt: \"about two thirds ... are located <b>in its arms</b> rather than in its brain\"."],
["h1p3b","paragraf","okuma","Young octopuses do not learn from their mothers because ----.",["their mothers die around the time they are born","their mothers live in different areas","they are already intelligent at birth","they prefer to learn from each other","their mothers leave to find food"],"Kanıt: \"the mother <b>dies soon after her eggs open</b>\"."],
["h1p3c","paragraf","okuma","One can conclude from the passage that the intelligence of octopuses ----.",["developed separately from that of apes and dolphins","is a result of their long lives","depends on living in groups","has been exaggerated by scientists","can only be seen in the wild"],"Onlar maymun ve yunuslarla <b>akraba değil</b>; demek ki zekâları ayrı gelişti. Ömürleri de kısa."]
    ]}
},
{ id:"h1g4", week:1, kind:"weekday", title:"Past Continuous ve Past Perfect", words:W[3],
  lesson:`
<h3>Past Continuous: was / were + V-ing</h3>
<p>Geçmişte bir anda <b>sürmekte olan</b> iş. Kısa olay Simple Past, arka plandaki uzun olay Past Continuous olur.</p>
<div class="ex">While he <b>was working</b> in the field, a farmer <b>found</b> an ancient coin.<span>Bir çiftçi tarlada çalışırken antik bir sikke buldu.</span></div>
<h3>Past Perfect: had + V3</h3>
<p>Geçmişteki iki olaydan <b>daha önce olanı</b>.</p>
<div class="ex">When we arrived, the train <b>had left</b>.<span>Biz vardığımızda tren kalkmıştı.</span></div>
<table><tr><th>Kalıp</th><th>Zaman uyumu</th></tr>
<tr><td>By the time + <b>V2</b></td><td><b>had V3</b></td></tr>
<tr><td>After + <b>had V3</b></td><td><b>V2</b></td></tr>
<tr><td>Before + <b>V2</b></td><td><b>had V3</b></td></tr>
<tr><td>While + <b>was / were V-ing</b></td><td><b>V2</b></td></tr></table>
<h3>Zaman çizgisi</h3>
<p>Emin olamazsan iki olayı sırala: hangisi önce oldu? <b>Önceki = had V3, sonraki = V2.</b></p>
<div class="tip">had V3 tek başına durmaz. Cümlede geçmişteki ikinci noktayı ara. Yoksa cevap büyük olasılıkla Simple Past'tır.</div>`,
  questions:[
["h1g4a","gramer","zaman","By the time the doctors identified the disease, it ---- to several neighbouring countries.",["had spread","has spread","spreads","will spread","is spreading"],"<b>By the time + V2</b> → had V3. Yayılma daha önce."],
["h1g4b","gramer","zaman","While workers ---- a new metro line, they came across the remains of a Roman road.",["were digging","have dug","dig","are digging","have been digging"],"<b>While</b> + süren arka plan: were digging; kısa olay: came across."],
["h1g4c","gramer","zaman","The explorers were exhausted because they ---- for three days without rest.",["had been walking","have been walking","walk","are walking","will be walking"],"Yorgunluk geçmişte, yürüme ondan <b>önce</b> ve sürerek: had been V-ing."],
["h1g4d","gramer","zaman","After the government ---- the tax, the price of sugar fell sharply.",["had removed","removes","has removed","will remove","is removing"],"<b>After + had V3</b>, ana cümle V2 (fell)."],
["h1g4e","gramer","zaman","The scientist ---- on an entirely different problem when she made her famous discovery.",["was working","has worked","works","is working","has been working"],"Keşif anında sürmekte olan iş: <b>was working</b>."],
["h1g4f","gramer","zaman","Before the printing press was invented, monks ---- books by hand for centuries.",["had copied","have copied","copy","are copying","will have copied"],"<b>Before + V2</b> → daha önce olan iş had V3."],
["h1g4g","cumle","cumle","When the rescue team finally reached the village, ----.",["most of the people had already left","most of the people have already left","most of the people will leave soon","most of the people are leaving","most of the people have been leaving"],"reached geçmişte bir nokta; geçmişle uyumlu tek seçenek <b>had already left</b>."],
["h1g4h","ceviri","ceviri","Yangın başladığında binadaki herkes uyuyordu.",["Everyone in the building was sleeping when the fire started.","Everyone in the building slept after the fire had started.","The fire had started before everyone in the building slept.","Everyone in the building has been sleeping since the fire started.","The fire started because everyone in the building was sleeping."],"uyuyordu = <b>was sleeping</b> (süren), başladığında = when ... <b>started</b> (kısa olay)."]
  ],
  passage:{ id:"h1p4", title:"The Key to Hieroglyphs", text:"For centuries, no one could read the writing of ancient Egypt. The knowledge of hieroglyphs had been lost, and scholars could only guess what the signs meant. This began to change in 1799, when French soldiers who were rebuilding a fort near the town of Rosetta discovered a large broken stone. The same text had been carved on it in three scripts: hieroglyphic, Demotic and ancient Greek. Because scholars were able to read Greek, they could use it to work out the other two. The task was still extremely difficult. It was not until 1822 that the French scholar Jean-François Champollion announced that he had understood how the system worked. His success opened the way to the modern study of ancient Egypt.",
    qs:[
["h1p4a","paragraf","okuma","The Rosetta Stone was useful to scholars mainly because ----.",["it included a text in a language they already knew","it was found in perfect condition","it was much older than other stones","it explained the history of the fort","it had been translated by soldiers"],"Kanıt: \"Because scholars were <b>able to read Greek</b>\". Taş kırık bulunmuştu."],
["h1p4b","paragraf","okuma","According to the passage, before 1799 scholars ----.",["were not able to understand hieroglyphs","had read only a few Egyptian books","believed hieroglyphs were a form of Greek","had no interest in ancient Egypt","had already found similar stones"],"Kanıt: \"<b>no one could read</b> the writing of ancient Egypt\"."],
["h1p4c","paragraf","okuma","It can be inferred from the passage that Champollion's achievement ----.",["came more than twenty years after the stone was found","was made while he was serving as a soldier","was rejected by other scholars","did not require knowledge of other scripts","ended the study of ancient Egypt"],"1799'da bulundu, <b>1822'de</b> çözüldü: 23 yıl."]
    ]}
},
{ id:"h1g5", week:1, kind:"weekday", title:"Gelecek zaman ve zaman uyumu", words:W[4],
  lesson:`
<h3>Geleceği anlatmak</h3>
<table><tr><th>Yapı</th><th>Ne zaman?</th></tr>
<tr><td><b>will + V1</b></td><td>öngörü, karar: Prices will rise.</td></tr>
<tr><td><b>be going to + V1</b></td><td>plan, belirtisi görülen olay</td></tr>
<tr><td><b>will have + V3</b></td><td>gelecekte bir ana kadar <b>bitmiş</b> olacak: <b>by 2050</b></td></tr>
<tr><td><b>will be + V-ing</b></td><td>gelecekte bir anda sürüyor olacak</td></tr></table>
<h3>Altın kural</h3>
<p><b>when, as soon as, until, before, after, by the time, if, unless</b> ile başlayan bölümde <b>will kullanılmaz</b>. Anlam gelecek olsa da present gelir.</p>
<div class="ex">We will start when everyone <b>arrives</b>. <s>will arrive</s><span>Herkes geldiğinde başlayacağız.</span></div>
<h3>Zaman uyumu</h3>
<p>İki tarafın zamanı aynı dünyada olmalı:</p>
<table><tr><th>Yan cümle</th><th>Ana cümle</th></tr>
<tr><td>By the time + <b>V1</b></td><td><b>will have V3</b></td></tr>
<tr><td>By the time + <b>V2</b></td><td><b>had V3</b></td></tr>
<tr><td>When / If + <b>V1</b></td><td><b>will V1</b></td></tr>
<tr><td>When + <b>V2</b></td><td><b>V2 / was V-ing / had V3</b></td></tr></table>
<div class="tip">Seçeneklere bakmadan önce boş olmayan tarafın zamanını bul. Çoğu soruda iki ya da üç seçenek yalnızca bununla elenir.</div>`,
  questions:[
["h1g5a","gramer","zaman","By 2050, the population of the city ---- ten million, according to experts.",["will have reached","has reached","reached","had reached","reaches"],"<b>By + gelecek tarih</b> → will have V3."],
["h1g5b","gramer","zaman","The negotiations will not begin until both sides ---- to the conditions.",["agree","will agree","agreed","had agreed","would agree"],"<b>until</b>'den sonra will gelmez: agree."],
["h1g5c","gramer","zaman","When the new tunnel is completed, travel time between the two cities ---- to one hour.",["will fall","fell","had fallen","has fallen","was falling"],"When + V1 (is completed) → <b>will V1</b>."],
["h1g5d","gramer","zaman","By the time the firm ---- the product next year, its rivals will have produced a cheaper version.",["launches","launched","will launch","had launched","was launching"],"<b>By the time + V1</b>, will have V3. next year olsa da will gelmez."],
["h1g5e","gramer","zaman","If the drought continues, many farmers ---- their crops this summer.",["will lose","lost","had lost","would have lost","were losing"],"<b>If + V1 → will V1</b>."],
["h1g5f","gramer","zaman","This time next week, the astronauts ---- the Earth on board the space station.",["will be circling","circled","have circled","were circling","had been circling"],"<b>This time next week</b>: o anda sürüyor olacak → will be V-ing."],
["h1g5g","cumle","cumle","----, many species in the region will disappear.",["Unless the forests are protected","Because the forests were protected","Although the forests had been protected","As soon as the forests were protected","If the forests had been protected"],"Ana cümle will disappear: yan cümle present olmalı. <b>Unless ... are protected</b> anlamca da uyuyor."],
["h1g5h","gramer","zaman","The court will announce its decision after it ---- all the evidence.",["has examined","will examine","examined","had examined","was examining"],"after'dan sonra will yok. Önce bitmesi vurgulanıyorsa <b>has V3</b> kullanılır."]
  ],
  passage:{ id:"h1p5", title:"Hot Cities", text:"On a summer evening, the centre of a large city can be several degrees warmer than the countryside around it. This is known as the 'urban heat island' effect. Materials such as concrete and asphalt absorb heat during the day and release it slowly at night. Cities also have fewer trees, which normally cool the air by providing shade and releasing water. In addition, cars, factories and air conditioners produce extra heat. The effect is more than a matter of comfort. During heatwaves, elderly people in city centres are particularly vulnerable, because their bodies cannot recover if the nights remain hot. Some cities are now painting roofs white, since pale surfaces reflect sunlight, and are planting trees along their streets.",
    qs:[
["h1p5a","paragraf","okuma","According to the passage, cities stay warm at night partly because ----.",["building materials give off the heat they stored during the day","trees release water after sunset","white roofs reflect sunlight","people use their cars more at night","the countryside sends warm air to the city"],"Kanıt: beton ve asfalt \"absorb heat during the day and <b>release it slowly at night</b>\"."],
["h1p5b","paragraf","okuma","It is pointed out in the passage that hot nights are dangerous for elderly people since ----.",["they do not allow their bodies to recover","most of them live alone","they do not use air conditioners","they prefer to go out in the evening","they cannot sleep in the countryside"],"Kanıt: \"their bodies <b>cannot recover</b> if the nights remain hot\"."],
["h1p5c","paragraf","okuma","The last sentence of the passage gives examples of ----.",["ways to make cities cooler","causes of the heat island effect","problems caused by heatwaves","materials that absorb heat","jobs created by city governments"],"Beyaz çatılar ve ağaçlar <b>çözüm</b> örnekleridir."]
    ]}
}
);
})();

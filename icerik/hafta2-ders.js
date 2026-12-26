// 2. hafta: alışkanlık kalıpları, modal'lar, passive. DOĞRU SEÇENEK HER ZAMAN İLK SIRADA.
(function () {
const W = YDS.week2words;
YDS.units.push(
{ id:"h2g1", week:2, kind:"weekday", title:"used to, would ve be used to", words:W[0],
  lesson:`
<p>Birbirine çok benzeyen bu kalıplar YDS'de yan yana seçenek olarak gelir.</p>
<table><tr><th>Kalıp</th><th>Anlam</th></tr>
<tr><td><b>used to + V1</b></td><td>eskiden yapardı, artık yapmıyor</td></tr>
<tr><td><b>would + V1</b></td><td>eskiden tekrar tekrar yapardı (yalnızca eylem)</td></tr>
<tr><td><b>be used to + V-ing / isim</b></td><td>-e alışkın olmak</td></tr>
<tr><td><b>get used to + V-ing / isim</b></td><td>-e alışmak</td></tr>
<tr><td><b>be used to + V1</b></td><td>-mek için kullanılmak (passive)</td></tr></table>
<div class="ex">People <b>used to write</b> letters.<span>İnsanlar eskiden mektup yazardı.</span></div>
<div class="ex">Nurses <b>are used to working</b> at night.<span>Hemşireler gece çalışmaya alışkındır.</span></div>
<div class="ex">This tool <b>is used to cut</b> metal.<span>Bu alet metal kesmek için kullanılır.</span></div>
<h3>would nerede olmaz?</h3>
<p>Durum bildiren fiillerle geçmiş alışkanlık anlamında <b>would</b> kullanılmaz: There <b>used to be</b> a park here. <s>There would be</s></p>
<h3>Geçmişten bakınca gelecek</h3>
<p>Geçmişteki birinin gelecek beklentisi <b>would + V1</b> ya da <b>was going to</b> ile anlatılır: They believed that the war <b>would end</b> soon.</p>
<div class="tip">Önce "to"dan sonrasına bak. V-ing varsa "alışkın", V1 varsa "eskiden" ya da "için kullanılır".</div>`,
  questions:[
["h2g1a","gramer","zaman","Before electric lighting became common, people ---- to bed much earlier than they do today.",["used to go","are used to going","get used to going","are used to go","have gone"],"Artık sürmeyen eski alışkanlık: <b>used to + V1</b>."],
["h2g1b","gramer","zaman","Having lived in Norway for ten years, she ---- long, dark winters.",["is used to","used to","would","is used for","uses to"],"Sonrasında isim var ve anlam \"alışkın\": <b>be used to + isim</b>."],
["h2g1c","gramer","zaman","There ---- a large forest here, but it was cut down in the 1950s.",["used to be","would be","is used to being","has been","was used to be"],"Eski bir <b>durum</b>: used to be. would durum fiilleriyle bu anlamda kullanılmaz."],
["h2g1d","gramer","zaman","It may take several months for new workers to get used to ---- at night.",["working","work","worked","be working","have worked"],"<b>get used to + V-ing</b>: buradaki to edattır."],
["h2g1e","gramer","modal","Today, satellites ---- monitor changes in the polar ice.",["are used to","used to","are used to being","get used to","were used for"],"Uydular izlemek <b>için kullanılır</b>: be used to + V1 (passive)."],
["h2g1f","gramer","zaman","In 1900, few people believed that humans ---- on the moon one day.",["would walk","will walk","walk","have walked","are going to walk"],"Geçmişten bakınca gelecek: believed → <b>would V1</b>."],
["h2g1g","ceviri","ceviri","İnsanlar eskiden haberleri yalnızca gazetelerden öğrenirdi.",["People used to learn the news only from newspapers.","People are used to learning the news only from newspapers.","People have learned the news only from newspapers.","Newspapers were used to learn only the news.","People have got used to learning the news from newspapers."],"eskiden öğrenirdi = <b>used to learn</b>. are used to learning \"öğrenmeye alışkın\" demektir."],
["h2g1h","cumle","cumle","Although many people used to believe that the Sun moved around the Earth, ----.",["we now know that the opposite is true","they could see it move across the sky","this belief was widespread for centuries","it was taught at most universities","few people questioned this idea"],"Eski inanç ↔ <b>bugün bildiğimiz</b>: Although zıtlık ister. Diğerleri inancı destekliyor."]
  ],
  passage:{ id:"h2p1", title:"Did People Use to Sleep Twice?", text:"Most of us expect to sleep once a night, without a break. According to the historian Roger Ekirch, however, people in Europe used to sleep in two parts before the nineteenth century. They would go to bed soon after dark, wake up around midnight, and stay awake for an hour or more. During this time, they would pray, read or even visit neighbours before their 'second sleep'. Ekirch found hundreds of references to this habit in old documents. He argues that it disappeared as artificial light became common. Not everyone is convinced that this pattern is natural for humans. In 2015, researchers who studied three societies living without electricity reported that people there generally slept only once a night. The habit may therefore have been limited to certain places and periods.",
    qs:[
["h2p1a","paragraf","okuma","According to Ekirch, people stopped sleeping in two parts because of ----.",["the spread of artificial light","changes in religious habits","visits from their neighbours","new medical advice","the need to work at night"],"Kanıt: \"it disappeared <b>as artificial light became common</b>\"."],
["h2p1b","paragraf","okuma","It can be understood from the passage that the 2015 study ----.",["raised doubts about whether sleeping twice is natural","confirmed Ekirch's explanation","examined old European documents","showed that electricity improves sleep","found that people without electricity hardly sleep"],"Elektriksiz toplumlar da tek parça uyuyor: iki uykunun <b>doğal olduğu kuşkulu</b>."],
["h2p1c","paragraf","okuma","Between their two sleeps, people in the past ----.",["were active in different ways","stayed in bed without talking","prepared food for the next day","lit the streets of the town","went to work"],"Kanıt: \"they would <b>pray, read or even visit neighbours</b>\"."]
    ]}
},
{ id:"h2g2", week:2, kind:"weekday", title:"Modal'lar: must, should, may, can", words:W[1],
  lesson:`
<p>Modal'dan sonra fiil hep <b>V1</b> gelir. Asıl iş, cümlenin hangi anlamı istediğini bulmaktır.</p>
<table><tr><th>Anlam</th><th>Modal</th></tr>
<tr><td>zorunluluk</td><td><b>must, have to</b></td></tr>
<tr><td>yasak</td><td><b>must not, cannot</b></td></tr>
<tr><td>gerek yok</td><td><b>don't have to, need not</b></td></tr>
<tr><td>tavsiye</td><td><b>should, ought to</b></td></tr>
<tr><td>olasılık</td><td><b>may, might, could</b></td></tr>
<tr><td>yetenek, imkân</td><td><b>can, be able to</b></td></tr>
<tr><td>güçlü tahmin</td><td>olumlu <b>must</b>, olumsuz <b>cannot</b></td></tr></table>
<h3>En sık tuzak</h3>
<div class="ex">You <b>must not</b> park here.<span>Buraya park etmen yasak.</span></div>
<div class="ex">You <b>don't have to</b> pay; it is free.<span>Ödemene gerek yok, ücretsiz.</span></div>
<h3>Geçmişte yetenek</h3>
<p><b>could</b> genel yetenek; <b>was / were able to</b> bir kez başarılan iş: The firefighters <b>were able to</b> save the building.</p>
<div class="tip">Cümlede nedeni ara: "it is free" gerek yok, "it is dangerous" yasak ya da tavsiye, "I am not sure" olasılık demektir.</div>`,
  questions:[
["h2g2a","gramer","modal","Visitors ---- pay an entrance fee, as the museum is free for everyone.",["do not have to","must not","cannot","should have","ought to"],"Ücretsiz → <b>gerek yok</b>: do not have to. must not yasak bildirir."],
["h2g2b","gramer","modal","Passengers ---- leave their seats while the plane is taking off; it is strictly forbidden.",["must not","do not have to","need not","may","might"],"\"strictly forbidden\" → yasak: <b>must not</b>."],
["h2g2c","gramer","modal","Scientists are still not certain, but the new planet ---- have water on its surface.",["might","must","cannot","has to","should to"],"\"not certain\" → olasılık: <b>might</b>. must güçlü kesinlik bildirir."],
["h2g2d","gramer","modal","That man ---- be the new director; the new director is a woman.",["cannot","must","may","should","has to"],"Olumsuz güçlü tahmin: <b>cannot be</b> (olamaz)."],
["h2g2e","gramer","modal","After hours of work, the rescue team ---- reach the climbers trapped on the mountain.",["was able to","can","must","is able to","should"],"Geçmişte bir kez başarılan iş: <b>was able to</b>."],
["h2g2f","gramer","modal","If you have a fever, you ---- plenty of water, according to most doctors.",["should drink","should to drink","may have drunk","had to drink","are drinking"],"Tavsiye: <b>should + V1</b>. should'dan sonra to gelmez."],
["h2g2g","gramer","modal","Camels ---- survive for long periods without water, which makes them ideal for desert travel.",["can","must","should","need","ought to"],"Yetenek: <b>can</b>. need olsa \"need to\" gerekirdi."],
["h2g2h","yakin","diyalog","It is not necessary for students to bring their own computers.",["Students do not have to bring their own computers.","Students must not bring their own computers.","Students cannot use their own computers.","Students should have brought their own computers.","Students are not willing to bring their own computers."],"not necessary = <b>do not have to</b>. must not \"yasak\" olurdu."]
  ],
  passage:{ id:"h2p2", title:"Whose Continent Is It?", text:"Antarctica has no government and no permanent population, yet it is far from lawless. In 1959, twelve countries signed the Antarctic Treaty, which states that the continent must be used only for peaceful purposes. Military activity is forbidden, and scientific results have to be shared. A later agreement, signed in 1991, prohibits mining and requires countries to protect the environment. Tourists, whose numbers have risen sharply, must also follow strict rules. They should keep at least five metres away from penguins, and they may not take anything home, not even a stone. Visitors have to clean their boots before landing as well, since a single seed from another continent could damage the local plant life. Some experts argue that these measures may not be sufficient if tourism continues to grow.",
    qs:[
["h2p2a","paragraf","okuma","According to the passage, visitors must clean their boots in order not to ----.",["bring foreign plants to the continent","frighten the penguins","damage scientific equipment","carry stones home","make the ships dirty"],"Kanıt: \"a single <b>seed from another continent</b> could damage the local plant life\"."],
["h2p2b","paragraf","okuma","It is stated in the passage that the agreement signed in 1991 ----.",["does not allow mining","ended all tourism","was the first treaty about Antarctica","permits limited military activity","was signed by twelve countries"],"Kanıt: \"<b>prohibits mining</b>\". On iki ülke 1959 antlaşmasıyla ilgili."],
["h2p2c","paragraf","okuma","Some experts are worried that the present rules ----.",["may not be enough if more tourists come","are too strict for scientists","prevent countries from sharing results","are ignored by most governments","harm the economy of the continent"],"Kanıt: \"may <b>not be sufficient</b> if tourism continues to grow\"."]
    ]}
},
{ id:"h2g3", week:2, kind:"weekday", title:"Geçmişe dönük modal'lar", words:W[2],
  lesson:`
<p>Kalıp hep aynı: <b>modal + have + V3</b>. Olay geçmiştedir, modal bizim yorumumuzdur.</p>
<table><tr><th>Kalıp</th><th>Anlam</th></tr>
<tr><td><b>must have V3</b></td><td>yapmış olmalı (güçlü tahmin)</td></tr>
<tr><td><b>may / might have V3</b></td><td>yapmış olabilir</td></tr>
<tr><td><b>can't / couldn't have V3</b></td><td>yapmış olamaz</td></tr>
<tr><td><b>should have V3</b></td><td>yapmalıydı ama yapmadı</td></tr>
<tr><td><b>could have V3</b></td><td>yapabilirdi ama yapmadı</td></tr>
<tr><td><b>need not have V3</b></td><td>yapmasına gerek yoktu ama yaptı</td></tr>
<tr><td><b>would have V3</b></td><td>yapardı (koşul gerçekleşseydi)</td></tr></table>
<div class="ex">The lights are off; they <b>must have gone</b> out.<span>Işıklar kapalı, dışarı çıkmış olmalılar.</span></div>
<div class="ex">You <b>should have told</b> me earlier.<span>Bana daha önce söylemeliydin.</span></div>
<h3>Kanıt mı, pişmanlık mı?</h3>
<p>Cümlede kanıt varsa <b>must / can't have</b>, belirsizlik varsa <b>may / might have</b>, eleştiri ya da pişmanlık varsa <b>should have</b> ara.</p>
<div class="tip">had to V1 gerçekten yapılmış zorunluluktur: "They had to leave" = ayrılmak zorunda kaldılar. must have V3 ise yalnızca tahmindir.</div>`,
  questions:[
["h2g3a","gramer","modal","The ancient Egyptians ---- advanced knowledge of mathematics, as the pyramids were built with great accuracy.",["must have had","should have had","cannot have had","need not have had","must have"],"Kanıttan güçlü sonuç, geçmiş: <b>must have had</b>."],
["h2g3b","gramer","modal","The government ---- the public about the flood, but the warning came only after the water had risen.",["should have warned","must have warned","may have warned","cannot have warned","had to warn"],"Eleştiri: yapmalıydı ama zamanında yapmadı → <b>should have V3</b>."],
["h2g3c","gramer","modal","No one knows why the city was abandoned; its people ---- because of a long drought.",["may have left","should have left","need not have left","must leave","would leave"],"\"No one knows\" → belirsizlik: <b>may have V3</b>."],
["h2g3d","gramer","modal","He ---- the letter himself, since he could neither read nor write.",["cannot have written","must have written","should have written","may write","had to write"],"Okuma yazma bilmiyorsa yazmış <b>olamaz</b>: cannot have V3."],
["h2g3e","gramer","modal","You ---- so much food; only three people came to the party.",["need not have prepared","must have prepared","could not prepare","may have prepared","must not prepare"],"Yapıldı ama gereksizdi: <b>need not have V3</b>."],
["h2g3f","gramer","modal","During the war, many families ---- their homes because the fighting had reached their villages.",["had to leave","must have to leave","should leave","need not have left","may leave"],"Gerçekleşmiş zorunluluk: <b>had to + V1</b>."],
["h2g3g","gramer","modal","With a little more time, the team ---- the work, but the deadline had already passed.",["could have finished","must have finished","can finish","had to finish","should finish"],"Yapabilirdi ama yapamadı: <b>could have V3</b>."],
["h2g3h","ceviri","ceviri","The accident could have been prevented if the driver had been more careful.",["Sürücü daha dikkatli olsaydı kaza önlenebilirdi.","Sürücü daha dikkatli olduğu için kaza önlenebildi.","Sürücü daha dikkatli olursa kazalar önlenebilir.","Kazayı önlemek için sürücünün daha dikkatli olması gerekiyordu.","Sürücü dikkatli olmasına rağmen kaza önlenemedi."],"could have been prevented = <b>önlenebilirdi</b> (ama önlenmedi)."]
  ],
  passage:{ id:"h2p3", title:"The Ship Without a Crew", text:"In December 1872, sailors on a British ship noticed another vessel moving strangely in the Atlantic. When they went on board, they found that the Mary Celeste was in fairly good condition, but completely empty. The ten people who had been on the ship, including the captain's wife and young daughter, had disappeared. The lifeboat was missing, so they must have left in it. Yet there was plenty of food and water, and most of the cargo of alcohol was still there. Why, then, did they leave a ship that was not sinking? Pirates cannot have attacked it, since nothing valuable had been taken. One theory is that gas from the alcohol frightened the captain. He might have ordered everyone into the lifeboat, fearing an explosion. No trace of them was ever found.",
    qs:[
["h2p3a","paragraf","okuma","The writer thinks that a pirate attack is unlikely because ----.",["valuable things were still on the ship","the ship was sinking","pirates did not sail in the Atlantic","the lifeboat was missing","the captain had a weapon"],"Kanıt: \"<b>nothing valuable had been taken</b>\"."],
["h2p3b","paragraf","okuma","According to one theory, the captain left the ship because he ----.",["was afraid that it would explode","had run out of food and water","saw another ship nearby","wanted to save the cargo","had been attacked"],"Kanıt: \"<b>fearing an explosion</b>\"."],
["h2p3c","paragraf","okuma","It is clear from the passage that the fate of the people on the Mary Celeste ----.",["has never been discovered","was explained by the British sailors","was reported by the captain's daughter","became known when the lifeboat was found","was hidden by the owners of the ship"],"Kanıt: \"<b>No trace</b> of them was ever found\"."]
    ]}
},
{ id:"h2g4", week:2, kind:"weekday", title:"Passive: edilgen yapı", words:W[3],
  lesson:`
<p>İşi yapan değil, <b>işten etkilenen</b> öznedir. Formül: <b>be + V3</b>. Zamanı be taşır.</p>
<table><tr><th>Zaman</th><th>Active</th><th>Passive</th></tr>
<tr><td>Present</td><td>make</td><td><b>is made</b></td></tr>
<tr><td>Present Cont.</td><td>is making</td><td><b>is being made</b></td></tr>
<tr><td>Past</td><td>made</td><td><b>was made</b></td></tr>
<tr><td>Perfect</td><td>has made</td><td><b>has been made</b></td></tr>
<tr><td>Past Perfect</td><td>had made</td><td><b>had been made</b></td></tr>
<tr><td>Modal</td><td>can make</td><td><b>can be made</b></td></tr>
<tr><td>Modal, geçmiş</td><td>must have made</td><td><b>must have been made</b></td></tr></table>
<h3>Active mi, passive mi? İki soru</h3>
<ol><li><b>Özne işi kendisi yapabilir mi?</b> Köprü inşa edemez, inşa <b>edilir</b>.</li>
<li><b>Boşluktan sonra nesne var mı?</b> Nesne varsa çoğunlukla active; <b>by</b>, edat ya da nokta varsa çoğunlukla passive.</li></ol>
<div class="ex">The bridge <b>was built</b> by Roman engineers.<span>Köprü Romalı mühendislerce inşa edildi.</span></div>
<h3>Passive olmayan fiiller</h3>
<p>Nesne almayan fiiller edilgen yapılmaz: <b>happen, occur, appear, emerge, disappear, exist, arise, consist of</b>. Türkçesi "oluşmak, meydana gelmek" diye edilgen gibi durur, dikkat.</p>
<div class="tip">Seçeneklerin yarısı active, yarısı passive ise önce bu iki soruyu sor, zamana sonra bak.</div>`,
  questions:[
["h2g4a","gramer","modal","The Great Wall of China ---- over many centuries by several different dynasties.",["was built","built","has built","was building","builds"],"Duvar inşa <b>edilir</b>, <b>by</b> var: was built."],
["h2g4b","gramer","modal","At the moment, the old theatre ----, so all performances have been moved to another hall.",["is being restored","is restoring","restores","has restored","was restored"],"<b>At the moment</b> + edilgen: is being V3."],
["h2g4c","gramer","modal","A serious accident ---- on the motorway early yesterday morning.",["occurred","was occurred","has been occurred","is occurred","was being occurred"],"<b>occur</b> nesne almaz, passive olmaz."],
["h2g4d","gramer","modal","Since 1950, thousands of new species ---- in the rainforests of South America.",["have been discovered","have discovered","were discovered","are discovering","had discovered"],"Since → perfect; türler keşfed<b>ilir</b>: have been V3."],
["h2g4e","gramer","modal","The disease ---- if it is noticed at an early stage.",["can be treated","can treat","can be treating","can have treated","treats"],"Hastalık tedavi <b>edilir</b>: modal + be + V3."],
["h2g4f","gramer","modal","By the time the archaeologists arrived, most of the graves ---- by thieves.",["had been emptied","had emptied","have been emptied","were emptying","are emptied"],"By the time + V2 → had; <b>by thieves</b> → passive: had been V3."],
["h2g4g","gramer","modal","The volcano ---- the entire town in less than a day.",["destroyed","was destroyed","has been destroyed","is destroyed","was being destroyed"],"Boşluktan sonra nesne var (the entire town) ve yanardağ yok <b>eden</b>: active."],
["h2g4h","ceviri","ceviri","Bu ilaç yalnızca doktor tavsiyesiyle kullanılmalıdır.",["This medicine should be used only on a doctor's advice.","Only doctors should use this medicine.","This medicine should have been used on a doctor's advice.","Doctors advise people not to use this medicine.","This medicine is used only by doctors."],"kullanılmalıdır = <b>should be used</b> (modal + passive)."]
  ],
  passage:{ id:"h2p4", title:"The Long Journey of Paper", text:"Paper was invented in China about two thousand years ago. Its invention is traditionally linked to Cai Lun, a court official who described the process in AD 105, although older pieces have since been found. It was made from cheap materials such as tree bark, old cloth and fishing nets. For centuries, the method was known only in East Asia. In the eighth century it reached Central Asia, and from there it was carried to the Middle East, where large paper mills were established. Europe learned about paper much later; it was not widely produced there until the thirteenth century. When printing spread in the fifteenth century, the demand for paper grew rapidly. Until the nineteenth century, however, it was still made mainly from old cloth. Only then was wood used on a large scale, which made paper much cheaper.",
    qs:[
["h2p4a","paragraf","okuma","It can be inferred from the passage that Cai Lun ----.",["was probably not the first person to make paper","invented printing as well","kept the method secret","travelled to Central Asia","used wood to make cheap paper"],"Kanıt: \"although <b>older pieces</b> have since been found\"."],
["h2p4b","paragraf","okuma","According to the passage, paper became much cheaper when ----.",["wood began to be used widely","mills were built in the Middle East","printing spread in Europe","old cloth was used","it reached Central Asia"],"Kanıt: son cümle, \"<b>wood</b> used on a large scale\"."],
["h2p4c","paragraf","okuma","The passage is mainly about ----.",["how paper was developed and spread","why printing was important in Europe","the life of a court official","the disadvantages of using wood","trade between China and Europe"],"Metin kâğıdın <b>icadını ve yayılışını</b> zaman sırasıyla anlatıyor."]
    ]}
},
{ id:"h2g5", week:2, kind:"weekday", title:"İleri passive: is said to, have sth done", words:W[4],
  lesson:`
<h3>"Denir ki, sanılıyor ki"</h3>
<p>YDS metinlerinde çok geçer. İki biçimi vardır:</p>
<div class="ex"><b>It is believed that</b> the vase is Roman.<span>Vazonun Roma dönemine ait olduğuna inanılıyor.</span></div>
<div class="ex">The vase <b>is believed to be</b> Roman.<span>Aynı anlam, özne öne alınmış.</span></div>
<table><tr><th>Olayın zamanı</th><th>Kalıp</th></tr>
<tr><td>şimdi ya da genel</td><td>is said <b>to V1</b></td></tr>
<tr><td>şu an sürüyor</td><td>is said <b>to be V-ing</b></td></tr>
<tr><td>geçmişte</td><td>is said <b>to have V3</b></td></tr>
<tr><td>geçmişte ve edilgen</td><td>is said <b>to have been V3</b></td></tr></table>
<p>Aynı kalıpla gelenler: <b>believed, thought, known, reported, expected, claimed, estimated</b>.</p>
<h3>Başkasına yaptırmak</h3>
<p><b>have / get + nesne + V3</b>: We <b>had</b> the car <b>repaired</b>. (Arabayı tamir ettirdik.)</p>
<p><b>have + kişi + V1</b>, <b>get + kişi + to V1</b>, <b>make + kişi + V1</b>.</p>
<h3>Edilgen V-ing ve to V</h3>
<p><b>to be V3</b> ve <b>being V3</b>: No one likes <b>being criticised</b>. The problem needs <b>to be solved</b>.</p>
<div class="tip">is said / believed / thought gördüğünde sor: olay geçmişte mi? Evetse seçenekte <b>to have</b> ara.</div>`,
  questions:[
["h2g5a","gramer","modal","The painting is believed ---- by a student of Leonardo da Vinci in the 1490s.",["to have been painted","to paint","to be painting","to have painted","being painted"],"Olay geçmişte ve tablo yapıl<b>an</b>: to have been V3."],
["h2g5b","gramer","modal","The new drug is expected ---- on the market next year.",["to be","to have been","being","that it is","been"],"Gelecek beklentisi: <b>is expected to V1</b>."],
["h2g5c","gramer","modal","It ---- that more than 7,000 languages are spoken in the world today.",["is estimated","estimates","has estimated","is estimating","estimated"],"Boş özne <b>It</b> + that → passive: It is estimated that."],
["h2g5d","gramer","modal","The museum had the damaged statue ---- by a team of experts.",["restored","restore","to restore","restoring","been restored"],"<b>have + nesne + V3</b>: heykeli onarttı."],
["h2g5e","gramer","fiilimsi","Many children are afraid of ---- alone in the dark.",["being left","leaving to","to be left","be left","having left"],"Edattan sonra V-ing; bırakıl<b>mak</b> edilgen: <b>being V3</b>."],
["h2g5f","gramer","modal","Several rules need ---- before the new system can be introduced.",["to be changed","to change them","changed","be changed","to have changed"],"Kurallar değiştir<b>ilir</b>: need <b>to be V3</b>."],
["h2g5g","yakin","diyalog","People say that the king was murdered by his own brother.",["The king is said to have been murdered by his own brother.","The king is said to have murdered his own brother.","The king said that his brother had been murdered.","People say that the king's brother was murdered.","The king is known to have hated his own brother."],"Olay geçmişte, kral öldürül<b>en</b>: is said <b>to have been murdered</b>."],
["h2g5h","ceviri","ceviri","The island is thought to have been inhabited for more than 4,000 years.",["Adada 4.000 yıldan uzun süredir yaşandığı düşünülmektedir.","Adada 4.000 yıl önce kimsenin yaşamadığı düşünülmektedir.","Adanın 4.000 yıl önce terk edildiği düşünülmektedir.","Adada 4.000'den fazla insanın yaşadığı düşünülmektedir.","Adada yaşayanlar, tarihlerinin 4.000 yıl öncesine uzandığını düşünmektedir."],"is thought = düşünülmektedir; to have been inhabited = <b>orada yaşanmış olduğu</b>."]
  ],
  passage:{ id:"h2p5", title:"The Ten Per Cent Myth", text:"It is often said that we use only ten per cent of our brains. The idea is attractive, since it suggests that great abilities are waiting to be discovered, and it has been used to sell books, courses and films. Scientists, however, reject it completely. Brain scans show that activity can be seen in nearly every part of the brain over the course of a day, even during sleep. Moreover, damage to almost any area has some effect. The brain is also an expensive organ: it makes up about two per cent of our body weight but uses roughly twenty per cent of our energy. It is unlikely that such an organ would have evolved if most of it were useless. No one knows exactly where the claim came from, though it is sometimes wrongly said to have been made by Einstein.",
    qs:[
["h2p5a","paragraf","okuma","The writer mentions the energy used by the brain in order to ----.",["show that an unused brain would make no sense","prove that the brain is the largest organ","explain why we need to sleep","advise people to eat more","support the ten per cent claim"],"Bu kadar enerji harcayan bir organın çoğu <b>işe yaramaz olamaz</b>: iddiaya karşı kanıt."],
["h2p5b","paragraf","okuma","According to the passage, brain scans show that ----.",["nearly all parts of the brain are active during a day","the brain stops working during sleep","only a small part of the brain can be seen","damage to the brain has no effect","clever people use more of their brains"],"Kanıt: \"in <b>nearly every part of the brain</b> over the course of a day\"."],
["h2p5c","paragraf","okuma","It is stated in the passage that the claim ----.",["has been used to make money","was first made by Einstein","is accepted by most scientists","was discovered in an experiment","appears only in films"],"Kanıt: \"used to <b>sell books, courses and films</b>\". Einstein'a yanlışlıkla bağlanıyor."]
    ]}
}
);
})();

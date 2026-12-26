// Çıkmış YDS soruları. Soru metni İÇERMEZ (hakları ÖSYM'de saklıdır): yalnızca numara, sayfa, konu, doğru şık ve kendi ipuçlarımız.
// 2019-2021 kitapçıkları mart denemelerine ayrıldı.
(function () {
const K = "https://dokuman.osym.gov.tr/pdfdokuman/";
YDS.booklets = {
  "2017-1": { name:"2017 İlkbahar", url:K+"2017/YDSILKBAHAR/2017_YDS_Ilkbahar_Ingilizce.pdf", key:"CDDBDCDDCBEBCCEEACCBEBEDAAACCBBDCAEBCEACCCECEEDADBCBDCABCDBECDADCCEADACDADCBDDCA",
    pages:[[1,3],[7,4],[12,5],[17,6],[22,7],[27,8],[31,9],[35,10],[38,11],[40,12],[42,13],[43,14],[46,15],[47,16],[50,17],[51,18],[54,19],[55,20],[58,21],[59,22],[62,23],[63,24],[65,25],[67,26],[69,27],[71,28],[73,29],[75,30],[78,31]] },
  "2017-2": { name:"2017 Sonbahar", url:K+"2017/YDSSONBAHAR/2017_YDS_Sonbahar_Ingilizce.pdf", key:"CCAEABDDDABDEDCDCEDBECDBBECEADCEDACCDABDBACADEEDDCAEADBAEDDEBDAACAEDBDECBADDECDC",
    pages:[[1,3],[7,4],[12,5],[17,6],[22,7],[27,8],[31,9],[35,10],[39,11],[43,12],[47,13],[51,14],[55,15],[59,16],[63,17],[65,18],[67,19],[70,20],[72,21],[74,22],[76,23]] },
  "2018-1": { name:"2018 İlkbahar", url:K+"2018/YDSILKBAHAR/CS/ING24072018.pdf", key:"CCBDBECDCCCBCDEEECDCABECBADDABBCBDABBDDDAAADEDBAACADEBDDDBBCCDADEDBDCDEEBDDCDADB",
    pages:[[1,3],[7,4],[12,5],[17,6],[22,7],[27,8],[31,9],[35,10],[38,11],[41,12],[43,13],[47,14],[51,15],[55,16],[59,17],[63,18],[65,19],[67,20],[69,21],[71,22],[73,23],[75,24],[78,25]] },
  "2018-2": { name:"2018 Sonbahar", url:K+"2018/YDSSONBAHAR/CS/yds_sonbahar_ingilizce12112019.pdf", key:"DDABDBCEEBDCEBCCEADEBBDABEBDCADCDCCDDCCEDCDDADDADADBEBBEBDCBDEACDDECBEAABBCEACCD",
    pages:[[1,4],[7,5],[12,6],[17,7],[22,8],[27,9],[31,10],[35,11],[38,12],[40,13],[42,14],[43,15],[47,16],[51,17],[55,18],[59,19],[63,20],[65,21],[67,22],[69,23],[71,24],[73,25],[75,26],[78,27]] },
  "2018-3": { name:"2018 Aralık", url:K+"2018/YDS-3/yds3_ingilizce12112019.pdf", key:"BAEAEABBDBCCDBBEABDCDCACCBAAACDBDDECEEBDBCDBAEBDDCECEAEDCBBCEADBBDEBDEEDCABCCBED",
    pages:[[1,4],[7,5],[12,6],[17,7],[22,8],[27,9],[31,10],[35,11],[38,12],[40,13],[42,14],[43,15],[47,16],[51,17],[55,18],[57,19],[59,20],[63,21],[65,22],[67,23],[69,24],[71,25],[73,26],[75,27],[78,28]] }
};
// 7-26 arası soruların konusu (kelime sırasıyla); diğer bölümler numaradan belli.
const G = {
  "2017-1":"zaman modal fiilimsi edat edat baglac baglac baglac baglac baglac kelime edat modal baglac baglac baglac kelime edat modal baglac",
  "2017-2":"fiilimsi modal fiilimsi edat edat baglac baglac baglac baglac baglac baglac baglac fiilimsi edat kelime baglac kelime modal edat baglac",
  "2018-1":"zaman modal fiilimsi edat edat baglac baglac baglac baglac baglac baglac kelime baglac fiilimsi edat edat baglac kelime baglac modal",
  "2018-2":"zaman modal modal edat edat baglac baglac baglac baglac baglac kelime baglac edat baglac fiilimsi kelime baglac edat zaman baglac",
  "2018-3":"zaman zaman fiilimsi edat edat baglac baglac baglac baglac baglac kelime edat baglac modal baglac kelime fiilimsi baglac baglac edat"
};
const HINT = {
  "2018-1:7":"Genel bulgu Simple Present ile verilir; \"than previously\" sonrası edilgen anlamlı V3 gelir.",
  "2018-1:8":"\"in the recent past\" Present Perfect ister; ikinci boşluk tavsiye: should.",
  "2018-1:9":"began + V-ing; ikinci boşluk geçmişte yapabilme: could.",
  "2018-2:7":"\"For a long time\" hâlâ süren durum: Present Perfect. \"from 1700 onward\" bitmiş başlangıç: V2.",
  "2018-2:8":"İkinci boşluk şimdiki genel durum: Simple Present. İlki olasılık bildiriyor.",
  "2018-2:9":"Adalar yutulan taraf: edilgen Present Perfect. Virgülden sonra etken V-ing ek bilgi veriyor.",
  "2017-1:7":"Bugüne bağlı yeni bulgu: Present Perfect; genel davranış: Simple Present.",
  "2017-1:8":"Güvenlik nedeniyle olanaksızlık: cannot + be V3; sonra olası sonuç: could.",
  "2018-3:7":"\"In recent years\" süren uğraş: Present Perfect Continuous; ikinci olay da bugüne bağlı.",
  "2018-3:8":"Bugüne kadarki deneyim: Present Perfect. \"if ... disappeared\" Type 2 olduğu için sonuçta would.",
  "2018-3:17":"Kelimeyi anlamla seç: ucuzluk ve dayanıklılık neye yol açtı?",
  "2018-3:18":"Süre bildiren edat gerekiyor.",
  "2018-3:19":"Boşluktan sonra bir örnek geliyor.",
  "2018-3:20":"\"if ... were\" var: sonuçta would; edilgen olmalı.",
  "2018-3:21":"İlk kötü sonuçlar ile son başarı arasında zıtlık var.",
  "2017-2:8":"Buluşlar kullanılan taraf: edilgen geçmiş; ikinci boşluk geçmişte hayal edebilme.",
  "2017-1:22":"Önceki cümlede ikisi de araştırılmış, sonra biri öne çıkıyor: zıtlık.",
  "2017-1:23":"Sonraki neden bunu akla yatkın kılıyor: olumlu bir sıfat ara.",
  "2017-1:24":"Bir gezegenin yüzeyinde: hangi edat?",
  "2017-1:25":"\"at present\" şimdiki olasılık ister: modal + V1.",
  "2017-1:26":"Sert koşullar olumsuz sonucun nedeni."
};
const kind = n => n<7?"kelime":n<17?"gramer":n<27?"cloze":n<37?"cumle":n<43?"ceviri":n<63?"paragraf":n<68?"diyalog":n<72?"yakin":n<76?"ptamam":"anlam";
const topic = (b,n) => n<7?"kelime":n<27?G[b].split(" ")[n-7]:n<37?"cumle":n<43?"ceviri":n<63?"okuma":n<72?"diyalog":"okuma";
YDS.pastQ = (b,n) => ({ id:"c"+b.replace("-","_")+"_"+n, b, n, kind:kind(n), topic:topic(b,n), ans:YDS.booklets[b].key[n-1], page:YDS.booklets[b].pages.filter(p=>p[0]<=n).pop()[1], hint:HINT[b+":"+n] });
const r = (a,z) => Array.from({length:z-a+1},(_,i)=>a+i);
// Her gün tek kitapçık açılsın diye setler kitapçığa göre seçildi.
YDS.past = {
  h1g1:["2018-1",[37,38,39,27,28]], h1g2:["2018-1",[7,1,2,3,29]], h1g3:["2018-2",[7,25,1,2,3]], h1g4:["2017-1",[7,1,2,3,27]], h1g5:["2018-3",[7,8,1,2,3]],
  h1cmt:["2018-1",r(43,50)], h1paz:["2018-1",[4,5,6,30,40,63,64,68,72,76]],
  h2g1:["2018-1",[8,9,31,32,33]], h2g2:["2018-2",[8,4,5,6,27]], h2g3:["2018-3",r(17,21)], h2g4:["2018-2",[9,28,29,30,37]], h2g5:["2017-2",[8,1,2,3,27]],
  h2cmt:["2018-2",r(43,50)], h2paz:["2017-1",[8,...r(22,26),28,37,63,68]]
};
})();

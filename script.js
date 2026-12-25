const ORCID = "0000-0002-3608-2090";
// Profile links: an empty url hides the button
const PROFILES = [
  ["Google Scholar", "https://scholar.google.com/citations?user=927c7voAAAAJ"],
  ["Web of Science", "https://www.webofscience.com/wos/author/record/HHZ-5241-2022"],
  ["ORCID", "https://orcid.org/"+ORCID],
  ["LinkedIn", "https://www.linkedin.com/in/assoc-prof-do%C3%A7-dr-tolga-%C3%B6z-41842243"]
];
const LINKEDIN = PROFILES[3][1];
const NEWS_MAX = 7; // one featured + six
const T = {
en: {
 nav_about:"About",nav_research:"Research",nav_pubs:"Publications",nav_news:"Columns & News",nav_cv:"CV",nav_contact:"Contact",
 hero_eyebrow:"Vice Rector · Dean of Aviation Management · Colonel (Ret.)",
 hero_lead:"Academic and retired Turkish Army colonel at the University of Mediterranean Karpasia (Northern Cyprus), working on defense industry, logistics and supply chain management, artificial intelligence applications and sustainability.",
 hero_cta0:"Read Columns",hero_cta1:"View Research",news_latest:"Latest column",hero_cta2:"Get in Touch",
 st_cit:"Google Scholar citations",st_h:"Google Scholar h-index",st_yrs:"Years of NATO & military service",st_books:"Works on Google Scholar",
 about_h:"About",
 about_p:"Assoc. Prof. Dr. Tolga Öz completed his undergraduate studies in Systems Engineering at the Turkish Military Academy in 1996. He holds master's degrees from Ege University and Dokuz Eylül University, and a PhD in Business Administration from Niğde University (2013). He became an Assistant Professor in 2017 and an Associate Professor in 2021. Alongside his academic work, he serves as Vice Rector and Dean of the Faculty of Aviation Management at the University of Mediterranean Karpasia. His research covers the defense industry, logistics and supply chain management, artificial intelligence applications and sustainability, with articles in SCI/SSCI-indexed journals, book chapters and conference papers. He also supervises master's and doctoral theses.",
 f_pos:"Position",f_pos_v:"Vice Rector; Dean, Faculty of Aviation Management",f_inst:"Institution",f_inst_v:"University of Mediterranean Karpasia",f_loc:"Location",f_loc_v:"Northern Cyprus",f_lang:"Languages",f_lang_v:"Turkish (native), English (C1/C2)",
 research_h:"Research Interests",
 r0_t:"Aviation Management",r0_p:"Management of aviation organizations, air transport operations and the strategy of the aviation sector.",
 r1_t:"Defense Industry & Management",r1_p:"Defense industry dynamics, defense resource management and emerging defense technologies.",
 r2_t:"Logistics & Supply Chain",r2_p:"Military and NATO logistics, reverse logistics and supply chain sustainability and resilience.",
 r3_t:"Artificial Intelligence",r3_p:"AI applications in decision-making, logistics sustainment and defense.",
 r4_t:"Sustainability",r4_p:"Sustainable operations, green supply chains and long-term logistics models.",
 pubs_h:"Selected Publications",cites:"citations",pubs_src:"Most cited first, updated daily from",pubs_recent:"Indexed from WoS and ORCID",loading:"Loading…",
 pubs_note:"Updated automatically via OpenAlex:",pubs_fail:"Could not load recent works. Please see ORCID.",
 news_h:"Columns & News",news_view:"View on LinkedIn →",news_read:"Read more →",news_more:"Show more",news_empty:"Columns, news and announcements are shared on LinkedIn.",news_follow:"Follow on LinkedIn →",ty_column:"Column",ty_news:"News",ty_post:"LinkedIn",
 edu_h:"Education",cert_h:"Professional Training & Certificates",exp_h:"Experience",
 contact_h:"Contact",ct_mail:"Email",foot:"All rights reserved.",
 edu:[
  ["2013","PhD, Business Administration","Niğde University","Thesis: Logistics Sustainability in a NATO Peace-Support Operation: ISAF Case"],
  ["2007","MA, Business Administration (English)","Dokuz Eylül University","Thesis: Reverse Logistics and Applications in Defense Industry: NSPA Case"],
  ["2005","MA, Educational Administration, Supervision, Planning and Economics","Ege University",""],
  ["1996","BSc, Systems Engineering","Turkish Military Academy (Kara Harp Okulu)",""]],
 certs:[
  ["2005","Logistics Executive Development Course (LEDC)","U.S. Army Logistics Management College, Fort Lee, VA",""],
  ["2005","Logistics Principles, Concepts and Applications (45 h)","U.S. Department of the Army, Fort Lee, VA",""],
  ["2005","International Officer Logistics Preparatory Course (ALMC-IL)","U.S. Army Logistics Management College",""]],
 exp:[
  ["Mar 2022 –","Vice Rector","University of Mediterranean Karpasia, Northern Cyprus",""],
  ["Sep 2021 –","Dean, Faculty of Aviation Management","University of Mediterranean Karpasia, Northern Cyprus",""],
  ["2017 – 2021","Head of Defense Resource Management Dept.; Deputy Director of Institute","National Defense University, Atatürk Strategic Studies Institute, Istanbul",""],
  ["2016 – 2017","Branch Chief, Supply and Contracting","Turkish Land Forces Training and Doctrine Command, Manisa",""],
  ["2015 – 2016","Transportation Section Chief","9th Corps, Erzurum",""],
  ["2013 – 2015","Transportation Battalion Commander","3rd Army, Erzurum",""],
  ["2013 – 2014","Logistics Plans Chief (G-4)","NATO ISAF, Kabul",""],
  ["2011 – 2013","Part-time Lecturer","Eastern Mediterranean University",""],
  ["2010 – 2011","CIMIC Team Commander","NATO ISAF, Kabul",""],
  ["2003 – 2011","Course Director and NATO Logistics Board Instructor","Land Forces Logistics School, Turkey",""],
  ["2000 – 2001","VIP Protocol and Liaison Officer","NATO KFOR HQ, Pristina",""],
  ["1998 – 2001","Staff Officer","NATO Allied Forces Southern Europe, İzmir",""]],
 pubs:[
  ["2023","The Turkish Defense Industry in the Post-Cold War Era: Bound to Emerge (book chapter)","Military Innovation in Türkiye, Routledge, pp. 34–55","10.4324/9781003327127-3"],
  ["2022","The Use of Artificial Intelligence for Smart Decision-Making in Smart Cities","Mathematical Problems in Engineering","10.1155/2022/6707431"],
  ["2021","Reverse Logistics and Applications in Defense Industry: NAMSA / NSPA Case (book)","National Defense University Press"],
  ["2021","Defense Industry Artificial Intelligence Applications on Warrior's Logistics Sustainment","International Logistics and Supply Chain Congress"],
  ["2020","Defense Management Technology Applications: From Mercenaries to Private Military Companies","Journal of Security Strategies","10.17752/guvenlikstrtj.768613"],
  ["2019","The Present Role of Anti-Drone Technologies in Modern Warfare and Projected Developments","Journal of Security Strategies","10.17752/guvenlikstrtj.668216"],
  ["2018","Secure and Optimum Fuel Distribution of NATO in a PSO: ISAF Case","Journal of Applied Security Research","10.1080/19361610.2017.1354271"]]
},
tr: {
 nav_about:"Hakkında",nav_research:"Araştırma",nav_pubs:"Yayınlar",nav_news:"Köşe Yazıları & Haberler",nav_cv:"Özgeçmiş",nav_contact:"İletişim",
 hero_eyebrow:"Rektör Yardımcısı · Havacılık Yönetimi Fakültesi Dekanı · Emekli Albay",
 hero_lead:"University of Mediterranean Karpasia (Kuzey Kıbrıs) akademisyeni ve emekli Albay. Savunma sanayii, lojistik ve tedarik zinciri yönetimi, yapay zekâ uygulamaları ve sürdürülebilirlik üzerine çalışmaktadır.",
 hero_cta0:"Köşe Yazıları",hero_cta1:"Araştırmalar",news_latest:"Son köşe yazısı",hero_cta2:"İletişime Geç",
 st_cit:"Google Scholar atıf",st_h:"Google Scholar h-indeksi",st_yrs:"Yıllık NATO ve askerî hizmet",st_books:"Google Scholar'da çalışma",
 about_h:"Hakkında",
 about_p:"Doç. Dr. Tolga Öz, lisans eğitimini 1996 yılında Kara Harp Okulu Sistem Mühendisliği bölümünde tamamlamıştır. Ege Üniversitesi ve Dokuz Eylül Üniversitesi'nden yüksek lisans, 2013 yılında Niğde Üniversitesi'nden İşletme alanında doktora derecesi almıştır. 2017'de Dr. Öğretim Üyesi, 2021'de Doçent unvanını almıştır. Akademik çalışmalarının yanında University of Mediterranean Karpasia'da Rektör Yardımcısı ve Havacılık Yönetimi Fakültesi Dekanı olarak görev yapmaktadır. Araştırma alanları arasında savunma sanayii, lojistik ve tedarik zinciri yönetimi, yapay zekâ uygulamaları ve sürdürülebilirlik bulunmaktadır. Bu alanlarda SCI/SSCI gibi uluslararası indekslerde taranan makaleleri, kitap bölümleri ve konferans bildirileri vardır. Aynı zamanda yüksek lisans ve doktora tezlerine danışmanlık yapmaktadır.",
 f_pos:"Görev",f_pos_v:"Rektör Yardımcısı; Havacılık Yönetimi Fakültesi Dekanı",f_inst:"Kurum",f_inst_v:"University of Mediterranean Karpasia",f_loc:"Konum",f_loc_v:"Kuzey Kıbrıs",f_lang:"Diller",f_lang_v:"Türkçe (ana dil), İngilizce (C1/C2)",
 research_h:"Araştırma İlgi Alanları",
 r0_t:"Havacılık Yönetimi",r0_p:"Havacılık kuruluşlarının yönetimi, hava ulaştırma operasyonları ve havacılık sektörü stratejisi.",
 r1_t:"Savunma Sanayii ve Yönetimi",r1_p:"Savunma sanayii dinamikleri, savunma kaynak yönetimi ve yeni savunma teknolojileri.",
 r2_t:"Lojistik ve Tedarik Zinciri",r2_p:"Askerî ve NATO lojistiği, ters lojistik, tedarik zinciri sürdürülebilirliği ve dayanıklılığı.",
 r3_t:"Yapay Zekâ",r3_p:"Karar verme, lojistik idame ve savunmada yapay zekâ uygulamaları.",
 r4_t:"Sürdürülebilirlik",r4_p:"Sürdürülebilir operasyonlar, yeşil tedarik zinciri ve uzun vadeli lojistik modelleri.",
 pubs_h:"Seçilmiş Yayınlar",cites:"atıf",pubs_src:"En çok atıf alandan başlayarak, her gün güncellenir:",pubs_recent:"WoS ve ORCID'de İndekslenen Çalışmalar",loading:"Yükleniyor…",
 pubs_note:"OpenAlex üzerinden otomatik güncellenir:",pubs_fail:"Son çalışmalar yüklenemedi. Lütfen ORCID profiline bakınız.",
 news_h:"Köşe Yazıları & Haberler",news_view:"LinkedIn'de gör →",news_read:"Devamını oku →",news_more:"Daha fazla göster",news_empty:"Köşe yazıları, haberler ve duyurular LinkedIn üzerinden paylaşılıyor.",news_follow:"LinkedIn'de takip et →",ty_column:"Köşe Yazısı",ty_news:"Haber",ty_post:"LinkedIn",
 edu_h:"Eğitim",cert_h:"Mesleki Eğitim ve Sertifikalar",exp_h:"Deneyim",
 contact_h:"İletişim",ct_mail:"E-posta",foot:"Tüm hakları saklıdır.",
 edu:[
  ["2013","Doktora, İşletme","Niğde Üniversitesi","Tez: Logistics Sustainability in a NATO Peace-Support Operation: ISAF Case"],
  ["2007","Yüksek Lisans, İngilizce İşletme","Dokuz Eylül Üniversitesi","Tez: Reverse Logistics and Applications in Defense Industry: NSPA Case"],
  ["2005","Yüksek Lisans, Eğitim Yönetimi, Teftişi, Planlaması ve Ekonomisi","Ege Üniversitesi",""],
  ["1996","Lisans, Sistem Mühendisliği","Kara Harp Okulu",""]],
 certs:[
  ["2005","Logistics Executive Development Course (LEDC)","U.S. Army Logistics Management College, Fort Lee, VA",""],
  ["2005","Logistics Principles, Concepts and Applications (45 saat)","U.S. Department of the Army, Fort Lee, VA",""],
  ["2005","International Officer Logistics Preparatory Course (ALMC-IL)","U.S. Army Logistics Management College",""]],
 exp:[
  ["Mar 2022 –","Rektör Yardımcısı","University of Mediterranean Karpasia, KKTC",""],
  ["Eyl 2021 –","Havacılık Yönetimi Fakültesi Dekanı","University of Mediterranean Karpasia, KKTC",""],
  ["2017 – 2021","Savunma Kaynak Yönetimi Bölüm Başkanı; Enstitü Müdür Yardımcısı","Milli Savunma Üniversitesi, Atatürk Stratejik Araştırmalar Enstitüsü, İstanbul",""],
  ["2016 – 2017","İkmal ve Satın Alma Şefi","Kara Kuvvetleri Eğitim ve Doktrin Komutanlığı, Manisa",""],
  ["2015 – 2016","Ulaştırma Şube Müdürü","9. Kolordu, Erzurum",""],
  ["2013 – 2015","Ulaştırma Tabur Komutanı","3. Ordu, Erzurum",""],
  ["2013 – 2014","G-4 Lojistik Planlama Şefi","NATO ISAF, Kabil",""],
  ["2011 – 2013","Yarı zamanlı öğretim üyesi","Doğu Akdeniz Üniversitesi",""],
  ["2010 – 2011","CIMIC Takım Komutanı","NATO ISAF, Kabil",""],
  ["2003 – 2011","Kurs Müdürü ve NATO Lojistik Kurulu Eğitmeni","Kara Kuvvetleri Lojistik Okulu",""],
  ["2000 – 2001","VIP Protokol ve İrtibat Subayı","NATO KFOR Ana Karargâhı, Priştine",""],
  ["1998 – 2001","Karargâh Subayı","NATO Güneydoğu Müşterek Komutanlığı, İzmir",""]],
 pubs:null
}};
T.tr.pubs = T.en.pubs.map((p,i)=>p.slice()); // titles are English originals
T.tr.pubs[2][1]="Reverse Logistics and Applications in Defense Industry: NAMSA / NSPA Case (kitap)";
T.tr.pubs[2][2]="Milli Savunma Üniversitesi Yayınevi";
T.tr.pubs[0][1]="The Turkish Defense Industry in the Post-Cold War Era: Bound to Emerge (kitap bölümü)";
T.tr.pubs[0][2]="Military Innovation in Türkiye, Routledge, s. 34–55";

const heroName = {en:"Assoc. Prof. Dr.", tr:"Doç. Dr."};
let lang = "en", auto = null, posts = [];
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

function tl(rows){return rows.map(r=>`<div><span class="yr">${esc(r[0])}</span><p><b>${esc(r[1])}</b><small>${esc(r[2])}${r[3]?" · "+esc(r[3]):""}</small></p></div>`).join("")}
function pubList(rows){return rows.map(r=>{
  const link=/^https:/.test(r[3]||"")?r[3]:r[3]?"https://doi.org/"+r[3]:"", t=esc(r[1]), w=inWos(r[1],r[3]);
  return `<li><span class="yr">${esc(r[0])}</span><div><b>${link?`<a href="${esc(link)}" target="_blank" rel="noopener">${t}</a>`:t}</b><em>${esc(r[2])}${r[4]?` <span class="tag cites">${r[4]} ${T[lang].cites}</span>`:""}${w?` <a class="tag cites" href="${esc(w.url)}" target="_blank" rel="noopener">Web of Science</a>`:""}</em></div></li>`;
}).join("")}

// Selected publications: most cited on Google Scholar (scholar.json); T.pubs is only the fallback
let scholar=null, pubsAll=false;
let wos=[]; // Web of Science records (wos.json): second source, refreshed monthly
const norm=s=>String(s||"").toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}]/gu,"");
const sameWork=(a,b)=>{const [x,y]=[norm(a),norm(b)];return x===y||(Math.min(x.length,y.length)>=30&&(x.startsWith(y)||y.startsWith(x)))};
const inWos=(title,url)=>wos.find(w=>(w.doi&&String(url||"").toLowerCase().endsWith(w.doi))||sameWork(w.title,title));
const PUBS_MAX=8;
function renderSelected(){
  const rows=scholar?scholar.map(a=>[a.year||"–",a.title,a.venue,a.url,a.cites]):T[lang].pubs.slice();
  wos.filter(w=>!rows.some(r=>sameWork(w.title,r[1]))).forEach(w=>rows.push([w.year||"–",w.title,w.venue,w.doi||w.url,0]));
  $("#pubs-sel").innerHTML=pubList(pubsAll?rows:rows.slice(0,PUBS_MAX));
  $("#pubs-more").hidden=pubsAll||rows.length<=PUBS_MAX;
  $("#pubs-src").hidden=!scholar;
}
$("#pubs-more").onclick=()=>{pubsAll=true;renderSelected()};
function renderAuto(){
  const el=$("#pubs-auto");
  if(auto===null){el.innerHTML=`<li class="muted">${T[lang].loading}</li>`;return}
  el.innerHTML = auto.length ? pubList(auto) : `<li class="muted">${T[lang].pubs_fail}</li>`;
}
// A LinkedIn post link carries its id; the embed address and the date both come from it
function liPost(url){
  const m=/^https:\/\/([a-z]+\.)?linkedin\.com\/.*?(activity|share|ugcPost)[:-](\d{15,})/i.exec(decodeURIComponent(url));
  if(!m)return null;
  const kind=m[2].toLowerCase()==="ugcpost"?"ugcPost":m[2].toLowerCase();
  return {embed:`https://www.linkedin.com/embed/feed/update/urn:li:${kind}:${m[3]}`,
          date:new Date(Number(BigInt(m[3])>>22n)).toISOString().slice(0,10)};
}
let newsAll=false;
function renderPosts(){
  const t=T[lang], box=$("#news-list");
  const shown=posts.slice(0,newsAll?undefined:NEWS_MAX);
  const top=posts.find(p=>p.type==="column"); // newest column is featured first
  if(top)shown.splice(0,shown.length,top,...posts.filter(p=>p!==top).slice(0,newsAll?undefined:NEWS_MAX-1));
  box.innerHTML = shown.map(p=>{
    const type=["column","news"].includes(p.type)?p.type:"post", li=/linkedin\.com/.test(p.url);
    const title=p["title_"+lang]||p.title||"", text=p["text_"+lang]||p.text||"";
    const when=p.date?new Date(p.date+"T12:00:00").toLocaleDateString(lang==="tr"?"tr-TR":"en-GB",{day:"numeric",month:"long",year:"numeric"}):"";
    return `<article class="card${p===top?" featured":""}"><p class="meta"><span class="tag">${p===top?t.news_latest:t["ty_"+type]}</span>${esc([p.source,when].filter(Boolean).join(" · "))}</p>`+
      (title?`<h3>${esc(title)}</h3>`:"")+(text?`<p>${esc(text)}</p>`:"")+
      (p.embed?`<iframe src="${esc(p.embed)}" title="${esc(title||"LinkedIn")}" loading="lazy" allowfullscreen></iframe>`:"")+
      `<a class="src" href="${esc(p.url)}" target="_blank" rel="noopener">${li?t.news_view:t.news_read}</a>`+
      (p.linkedin?`<a class="src alt-src" href="${esc(p.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>`:"")+`</article>`;
  }).join("") || `<article class="card"><p>${t.news_empty}</p><a class="src" href="${LINKEDIN}" target="_blank" rel="noopener">${t.news_follow}</a></article>`;
  $("#news-more").hidden = newsAll || posts.length<=NEWS_MAX;
}
$("#news-more").onclick=()=>{newsAll=true;renderPosts()};
$("#profiles").innerHTML=PROFILES.filter(p=>p[1]).map(p=>`<a href="${esc(p[1])}" target="_blank" rel="noopener">${p[0]} ↗</a>`).join("");
function setLang(l){
  lang=l; const t=T[l];
  document.documentElement.lang=l;
  document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=t[e.dataset.i18n]);
  document.querySelector("h1").firstChild.textContent=heroName[l];
  document.title=heroName[l]+" Tolga Öz";
  $("#edu").innerHTML=tl(t.edu); $("#certs").innerHTML=tl(t.certs); $("#exp").innerHTML=tl(t.exp);
  renderSelected();
  renderAuto(); renderPosts();
  document.querySelectorAll(".lang button").forEach(b=>b.classList.toggle("active",b.dataset.lang===l));
  localStorage.setItem("lang",l);
}
document.querySelectorAll(".lang button").forEach(b=>b.onclick=()=>setLang(b.dataset.lang));
$("#burger").onclick=()=>$("#menu").classList.toggle("open");
document.querySelectorAll("#menu a").forEach(a=>a.onclick=()=>$("#menu").classList.remove("open"));
$("#yr").textContent=new Date().getFullYear();
setLang(localStorage.getItem("lang")||"en");

// Recent works: ORCID -> OpenAlex (free, no key)
fetch(`https://api.openalex.org/works?filter=author.orcid:${ORCID},type:article|book-chapter|book&sort=publication_date:desc&per-page=8&select=title,doi,publication_year,primary_location`)
  .then(r=>r.json()).then(d=>{
    auto=d.results.map(w=>[w.publication_year,w.title,(w.primary_location&&w.primary_location.source&&w.primary_location.source.display_name)||"",(w.doi||"").replace("https://doi.org/","")]);
    renderAuto();
  }).catch(()=>{auto=[];renderAuto()});

// Columns, news and LinkedIn posts: posts.json (a LinkedIn entry only needs "url")
fetch("posts.json").then(r=>r.json()).then(d=>{
  posts=d.filter(p=>/^https:\/\//.test(p.url||"")).map(p=>({...liPost(p.url),...p}))
    .sort((a,b)=>(b.date||"").localeCompare(a.date||""));
  renderPosts();
}).catch(()=>{});

fetch("wos.json").then(r=>r.json()).then(d=>{if(d.length){wos=d;renderSelected();renderAuto()}}).catch(()=>{});

// Google Scholar citations and h-index: scholar.json is refreshed by the GitHub Action
fetch("scholar.json").then(r=>r.json()).then(d=>{
  if(Array.isArray(d.articles)&&d.articles.length){scholar=d.articles;renderSelected()}
  if(!(d.citations>0))return;
  [["#st-cit",d.citations],["#st-h",d.h_index]].forEach(([s,n])=>{
    if(n>0){const b=$(s); b.dataset.count=n; b.dataset.suf=""; b.textContent=n}
  });
}).catch(()=>{});

/* ===== v2 effects ===== */
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

// typewriter roles
const ROLES = {
  en:["Vice Rector","Dean, Aviation Management","Defense & Logistics Scholar","Colonel (Ret.)"],
  tr:["Rektör Yardımcısı","Havacılık Yönetimi Dekanı","Savunma ve Lojistik Akademisyeni","Emekli Albay"]
};
(function(){
  const el=$("#typed"); let i=0,j=0,del=false;
  function tick(){
    const w=ROLES[lang][i%ROLES[lang].length];
    if(reduce){el.textContent=w;return}
    j+=del?-1:1; el.textContent=w.slice(0,Math.max(j,0));
    let d=del?35:70;
    if(!del&&j>=w.length){del=true;d=1400}
    else if(del&&j<=0){del=false;i++;d=300}
    setTimeout(tick,d);
  }
  tick();
})();

// progress bar + nav
const bar=$("#progress"), nav=$(".nav");
addEventListener("scroll",()=>{
  const m=document.documentElement.scrollHeight-innerHeight;
  bar.style.width=(scrollY/m*100)+"%";
  nav.classList.toggle("small",scrollY>20);
},{passive:true});

// reveal + count-up + active link
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px"});
document.querySelectorAll(".reveal").forEach(e=>io.observe(e));
document.querySelectorAll("[data-count]").forEach(b=>{
  const t0=performance.now()+700;
  (function step(t){
    const to=+b.dataset.count,suf=b.dataset.suf||"";
    const p=Math.min(Math.max((t-t0)/1600,0),1), e=1-Math.pow(1-p,3);
    b.textContent=Math.round(to*e)+(p>=1?suf:"");
    if(p<1&&!reduce)requestAnimationFrame(step); else b.textContent=to+suf;
  })(performance.now());
});
const links=[...document.querySelectorAll("#menu a")];
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+(e.target.id==="publications"?"works":e.target.id)))}}),{rootMargin:"-45% 0px -50% 0px"});
document.querySelectorAll("main section[id]").forEach(s=>so.observe(s));

// spotlight on cards
document.addEventListener("mousemove",e=>{
  const c=e.target.closest&&e.target.closest(".card");
  if(c){const r=c.getBoundingClientRect();c.style.setProperty("--mx",(e.clientX-r.left)+"px");c.style.setProperty("--my",(e.clientY-r.top)+"px")}
});

// network canvas: nodes = airports / depots, lines = routes, a few "aircraft" travel along them
(function(){
  const cv=$("#net"), cx=cv.getContext("2d"); let W,H,N=[],mouse={x:-999,y:-999},planes=[];
  function size(){const r=cv.parentElement.getBoundingClientRect();W=cv.width=r.width;H=cv.height=r.height;
    const n=Math.round(Math.min(70,W*H/16000));
    N=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25,r:1+Math.random()*1.8}))}
  size(); addEventListener("resize",size);
  cv.parentElement.addEventListener("mousemove",e=>{const r=cv.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top});
  cv.parentElement.addEventListener("mouseleave",()=>{mouse.x=mouse.y=-999});
  function spawn(){const a=N[Math.random()*N.length|0],b=N[Math.random()*N.length|0];
    if(a&&b&&a!==b&&Math.hypot(a.x-b.x,a.y-b.y)<190)planes.push({a,b,t:0})}
  function draw(){
    cx.clearRect(0,0,W,H);
    for(const p of N){
      if(!reduce){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1}
      const dm=Math.hypot(p.x-mouse.x,p.y-mouse.y);
      if(dm<140){p.x+=(p.x-mouse.x)/dm*.6;p.y+=(p.y-mouse.y)/dm*.6}
    }
    for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){
      const a=N[i],b=N[j],d=Math.hypot(a.x-b.x,a.y-b.y);
      if(d<150){cx.strokeStyle=`rgba(125,211,252,${.28*(1-d/150)})`;cx.lineWidth=1;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}
    }
    for(const p of N){cx.fillStyle="rgba(186,230,253,.85)";cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill()}
    for(let k=planes.length-1;k>=0;k--){
      const q=planes[k];q.t+=.012;if(q.t>=1){planes.splice(k,1);continue}
      const x=q.a.x+(q.b.x-q.a.x)*q.t,y=q.a.y+(q.b.y-q.a.y)*q.t;
      const g=cx.createRadialGradient(x,y,0,x,y,9);g.addColorStop(0,"rgba(240,171,252,1)");g.addColorStop(1,"rgba(240,171,252,0)");
      cx.fillStyle=g;cx.beginPath();cx.arc(x,y,9,0,7);cx.fill();
    }
    if(!reduce&&Math.random()<.04&&planes.length<6)spawn();
    if(!reduce)requestAnimationFrame(draw);
  }
  draw();
})();

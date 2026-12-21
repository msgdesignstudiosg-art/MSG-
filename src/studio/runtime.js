import existingCases from './curated-projects.json';
const ajiyaCase = {
 id:'ajiya', t:'AJIYA | 아지야 컵 떡볶이 패키지 디자인', en:'Ajiya Cup Tteokbokki', b:'AJIYA',
 field:'패키지 · 캐릭터', scope:'Packaging Design & Art Direction', y:'', category:'packaging',
 cat:'packaging', categories:['packaging'], img:'/studio-assets/ajiya/07-Cover-Spicy.jpg',
 intro:'', d:[], images:[], modules:[], behance:'https://www.behance.net/gallery/260257973/Ajiya-Topokki-Korean-Cup-Tteokbokki-Packaging'
};
const offoCase = {
 id:'offo', t:'OFFO | The Cleansing Collection', en:'OFFO', b:'OFFO',
 field:'패키지 · 아트 디렉션', scope:'Packaging Design & Art Direction', y:'', category:'packaging',
 cat:'packaging', categories:['packaging'], img:'/studio-assets/offo/01-Cover.jpg',
 intro:'', d:[], images:[], modules:[], behance:'https://www.behance.net/gallery/260258877/OFFO-The-Cleansing-Collection'
};
const offoStory = `<style>
.offo-story{background:#fff8e8;color:#780718}
.offo-story img,.offo-story video{display:block;width:100%;height:auto;margin:0}
.offo-story article{display:none}
@media(max-width:780px){
 .offo-story .offo-copy{display:none}
 .offo-story article{display:block;padding:32px 7%;font:16px/1.55 Arial,sans-serif;word-break:keep-all}
 .offo-story article h2{font:bold 19px/1.3 Arial,sans-serif;margin:0 0 8px;color:inherit}
 .offo-story article p{font:inherit;color:inherit;margin:0}
 .offo-story article p+h2{margin-top:24px}
}
</style><div class="offo-story"><video width="1728" height="1080" playsinline muted loop preload="metadata" src="/studio-assets/offo/01-Take-It-All-OFFO.mp4" tabindex="0" aria-label="Take-It-All-OFFO">
</video>
<div class="offo-copy">
<img loading="lazy" loading="lazy" width="2160" height="560" src="/studio-assets/offo/02-Idea.jpg" alt="Idea">
</div>
<article>
<h2>After the party.</h2>
<p lang="en">What if the beauty pages of a ’90s teen magazine landed on your bathroom shelf? For OFFO, we took the flash, colour and playfulness of a night out and brought them to the moment the makeup comes off.</p>
<p>90년대 하이틴 잡지의 뷰티 페이지를 욕실 선반에 옮겨 놓으면 어떨까요? 밤을 함께 보낸 친구들이 화장을 지우는 순간을 떠올렸습니다. 플래시가 터지는 사진과 선명한 색으로, 씻고 잠들기 직전의 들뜬 기분까지 담은 클렌징 컬렉션입니다.</p>
</article>
<img loading="lazy" loading="lazy" width="2160" height="1390" src="/studio-assets/offo/03-Collection.jpg" alt="Collection">
<video width="2160" height="900" playsinline muted loop preload="metadata" src="/studio-assets/offo/04-Foam-Oil-Balm.mp4" tabindex="0" aria-label="Foam-Oil-Balm">
</video>
<img loading="lazy" loading="lazy" width="2160" height="520" src="/studio-assets/offo/05-Colour.jpg" alt="Colour">
<video width="2160" height="900" playsinline muted loop preload="metadata" src="/studio-assets/offo/06-Scrub-Powder-Pads.mp4" tabindex="0" aria-label="Scrub-Powder-Pads">
</video>
<div class="offo-copy">
<img loading="lazy" loading="lazy" width="2160" height="560" src="/studio-assets/offo/07-Identity.jpg" alt="Identity">
</div>
<article>
<h2>Connect the dots.</h2>
<p lang="en">A pump, a tube and a low, round jar leave very different spaces for a label. We kept the name up front and wrapped the dots around the sides. Turn the pack and the pattern takes over.</p>
<p>길쭉한 펌프부터 납작한 원형 용기까지, 제품마다 이름을 담을 수 있는 면적이 다릅니다. 정면에는 이름을 또렷하게 남기고 양옆으로 도트를 둘렀어요. 용기를 돌릴수록 작은 점들이 모여 패키지의 주인공이 됩니다.</p>
</article>
<img loading="lazy" loading="lazy" width="2160" height="1350" src="/studio-assets/offo/08-The-Pairs.jpg" alt="The-Pairs">
<video width="2160" height="1040" playsinline muted loop preload="metadata" src="/studio-assets/offo/09-Wash-Up.mp4" tabindex="0" aria-label="Wash-Up">
</video>
<div class="offo-copy">
<img loading="lazy" loading="lazy" width="2160" height="560" src="/studio-assets/offo/10-Art-Direction.jpg" alt="Art-Direction">
</div>
<article>
<h2>Beauty sleep.</h2>
<p lang="en">Foam becomes a towering hairdo. A bubble of pink gum echoes a round cap. We paired each cleanser with a gesture or a prop, then gave the photographs the grain of a well-read magazine.</p>
<p>머리 위에 잔뜩 얹은 거품, 둥근 뚜껑을 닮은 분홍색 풍선껌. 클렌저마다 제형과 모양을 떠올리게 하는 몸짓과 소품을 골랐습니다. 몇 번이고 펼쳐 본 잡지처럼 사진 위에는 잔잔한 인쇄 입자를 더했어요.</p>
</article>
<video width="2160" height="900" playsinline muted loop preload="metadata" src="/studio-assets/offo/11-Pillow-Talk.mp4" tabindex="0" aria-label="Pillow-Talk">
</video>
<img loading="lazy" loading="lazy" width="2160" height="1350" src="/studio-assets/offo/12-Still-Up.jpg" alt="Still-Up">
<video width="2160" height="900" playsinline muted loop preload="metadata" src="/studio-assets/offo/13-Cleansing-Picks.mp4" tabindex="0" aria-label="Cleansing-Picks">
</video>
<div class="offo-copy">
<img loading="lazy" loading="lazy" width="2160" height="560" src="/studio-assets/offo/14-Motion.jpg" alt="Motion">
</div>
<article>
<h2>Flip through.</h2>
<p lang="en">Six issues, each with a cover of its own. At 0.4 seconds per photograph, a face gives way to a product, then a close-up of skin. The same pink keeps catching your eye as the pages turn.</p>
<p>표지가 서로 다른 여섯 권의 잡지처럼 캐러셀을 구성했습니다. 0.4초마다 인물에서 제품으로, 다시 피부의 질감으로 시선이 옮겨 갑니다. 페이지를 빠르게 넘겨도 곳곳에 되풀이되는 분홍색이 OFFO를 떠올리게 합니다.</p>
</article>
<img loading="lazy" loading="lazy" width="2160" height="1350" src="/studio-assets/offo/15-Credits.jpg" alt="Credits"></div>`;
const CURATED_PROJECTS = [offoCase, ajiyaCase, ...existingCases.filter(p=>p.id!=='ajiya')];
const ajiyaStory = `<style>
.ajiya-story{background:#fff5da;color:#780718}
.ajiya-story img,.ajiya-story video{display:block;width:100%;height:auto;margin:0}
.ajiya-story article{display:none}
@media(max-width:780px){
 .ajiya-story .ajiya-copy{display:none}
 .ajiya-story article{display:block;padding:32px 7%;font:16px/1.55 Arial,sans-serif;word-break:keep-all}
 .ajiya-story article h2{font:bold 19px/1.3 Arial,sans-serif;margin:0 0 8px;color:inherit}
 .ajiya-story article p{font:inherit;color:inherit;margin:0}
 .ajiya-story article p+h2{margin-top:24px}
 .ajiya-story article:last-of-type:before{content:"";display:block;aspect-ratio:2160/492;background:url("/studio-assets/ajiya/10-Reactions.jpg") top center/100% auto no-repeat;margin:0 -6% 24px}
}
</style><div class="ajiya-story"><video controls muted loop playsinline preload="metadata" aria-label="01-Ajiya" src="/studio-assets/ajiya/01-Ajiya.mp4" width="2160" height="900">
</video>
<div class="ajiya-copy">
<img loading="lazy" src="/studio-assets/ajiya/02-First-Bite.jpg" width="2160" height="566" alt="02-First-Bite">
</div>
<article>
<h2>The first bite</h2>
<p lang="en">How do you show what a sauce tastes like before anyone opens the cup? For Ajiya’s six flavors of cup tteokbokki, we gave the first bite to the rabbit on the label.</p>
<h2>첫 한입의 표정</h2>
<p>뚜껑을 열기 전에도 소스의 맛을 상상할 수 있을까요? 아지야 컵떡볶이 여섯 가지 맛을 디자인하며 패키지 속 토끼에게 첫 한 입을 양보했습니다. 토끼의 표정만 봐도 어떤 맛인지 짐작할 수 있도록요.</p>
</article>
<video controls muted loop playsinline preload="metadata" aria-label="03-Turn" src="/studio-assets/ajiya/03-Turn.mp4" width="1920" height="1200">
</video>
<video controls muted loop playsinline preload="metadata" aria-label="04-Ears" src="/studio-assets/ajiya/04-Ears.mp4" width="1920" height="960">
</video>
<div class="ajiya-copy">
<img loading="lazy" src="/studio-assets/ajiya/05-Packaging.jpg" width="2160" height="566" alt="05-Packaging">
</div>
<article>
<h2>Six faces, one family</h2>
<p lang="en">A wink for cheese, heart eyes for tomato cream. We kept the rounded Ajiya lettering and changed its color with each flavor. The same color and face appear on the lid so you can pick your cup from above.</p>
<h2>여섯 가지 맛을 구분하는 법</h2>
<p>치즈에는 윙크를, 로제에는 하트 눈을 그렸습니다. 아지야 로고의 둥근 글자꼴은 그대로 두고 맛에 따라 색을 바꿨습니다. 컵을 위에서 내려다볼 때도 원하는 맛을 고를 수 있도록 뚜껑에 같은 색과 표정을 담았습니다.</p>
</article>
<video controls muted loop playsinline preload="metadata" aria-label="06-Six-Flavors" src="/studio-assets/ajiya/06-Six-Flavors.mp4" width="2160" height="900">
</video>
<img loading="lazy" src="/studio-assets/ajiya/07-On-the-Scales.jpg" width="2160" height="1520" alt="07-On-the-Scales">
<div class="ajiya-copy">
<img loading="lazy" src="/studio-assets/ajiya/08-Still-Life.jpg" width="2160" height="566" alt="08-Still-Life">
</div>
<article>
<h2>Off the label</h2>
<p lang="en">We left the rabbit on the cup and let its shadow stretch across the set. A red kitchen scale ties two scenes together. Green onions give way to cheese as we move from sweet to carbonara.</p>
<h2>패키지 밖으로 나온 토끼</h2>
<p>컵에 그려진 토끼의 긴 귀가 촬영 배경까지 이어지도록 그림자를 연출했습니다. 달콤맛과 까르보나라맛은 같은 빨간 저울 위에 올렸습니다. 컵 옆에 놓인 대파와 치즈가 두 가지 맛의 차이를 보여줍니다.</p>
</article>
<video controls muted loop playsinline preload="metadata" aria-label="09-Kitchen" src="/studio-assets/ajiya/09-Kitchen.mp4" width="1728" height="1080">
</video>
<div class="ajiya-copy">
<img loading="lazy" src="/studio-assets/ajiya/10-Reactions.jpg" width="2160" height="1058" alt="10-Reactions">
</div>
<article>
<h2>In motion</h2>
<p lang="en">Every 0.4 seconds, one side of the frame changes while the other holds still. Across 30 photographs, a cup sits beside a close-up of the sauce just long enough for the eye to travel between the two.</p>
<h2>맛을 잇는 리듬</h2>
<p>0.4초마다 왼쪽과 오른쪽 사진을 번갈아 바꿨습니다. 한쪽에 시선이 머무는 사이 반대편에서 새로운 장면이 시작됩니다. 컵의 색에서 소스의 질감으로 자연스럽게 눈길이 이어지도록 사진 30장의 순서를 정했습니다.</p>
</article>
<video controls muted loop playsinline preload="metadata" aria-label="11-Contact" src="/studio-assets/ajiya/11-Contact.mp4" width="1728" height="1080">
</video>
<img loading="lazy" src="/studio-assets/ajiya/12-To-Go.jpg" width="2160" height="1416" alt="12-To-Go">
<video controls muted loop playsinline preload="metadata" aria-label="13-Slot" src="/studio-assets/ajiya/13-Slot.mp4" width="1920" height="1280">
</video>
<img loading="lazy" src="/studio-assets/ajiya/14-Ajiya.jpg" width="2160" height="1350" alt="14-Ajiya"></div>`;
/** Approved MSG exhibition, mounted and disposed by the React shell. */
export function initializeStudio(host) {
let disposed=false,refreshGallery=()=>{};
const events=new AbortController(),timers=[],frames=[],observers=[];
const listen=(target,type,handler,options={})=>target.addEventListener(type,handler,{...options,signal:events.signal});
const setTimeout=(callback,delay)=>{const id=window.setTimeout(()=>{if(!disposed)callback();},delay);timers.push(id);return id;};
const setInterval=(callback,delay)=>{const id=window.setInterval(()=>{if(!disposed)callback();},delay);timers.push(id);return id;};
const requestAnimationFrame=callback=>{const id=window.requestAnimationFrame(t=>{if(!disposed)callback(t);});frames.push(id);return id;};
const observeIntersections=(callback,options)=>{const instance=new window.IntersectionObserver(callback,options);observers.push(instance);return instance;};
var PROJECTS=[
 {id:"namhaeng",t:"남행열차 수제맥주 캔 5종",en:"Namhaeng Craft Beer",b:"남행열차",cat:"beverage",field:"패키지 · 일러스트",scope:"캔 라벨 5종",y:"",img:"/studio-assets/img/namhaeng.webp",intro:"한 세트로 보이면서, 한 캔만 놓여도 구분되는 다섯 종.",d:["수제맥주 라인업 다섯 종을 한 세트로 보이게 하면서, 맥주별로 색과 일러스트를 달리해 한 캔만 놓여도 구분되도록 설계했습니다.","야구·기차 모티프의 캐릭터가 라인업 전체를 묶습니다."]},
 {id:"soju",t:"소주 라벨",en:"Soju Label",b:"소주",cat:"beverage",field:"패키지",scope:"병 라벨",y:"",img:"/studio-assets/img/soju.webp",intro:"라벨 하나로 브랜드를 설명해야 하는 작업.",d:["타이포그래피 중심으로 정리하고, 병에 붙었을 때의 곡면을 고려해 여백을 잡았습니다."]},
 {id:"happybirth",t:"해피벌쓰데이 캔맥주",en:"Happy Birthday Beer",b:"해피벌쓰데이",cat:"beverage",field:"패키지 · 그래픽",scope:"캔 라벨",y:"",img:"/studio-assets/img/happybirth.webp",intro:"선물처럼 보이는 것이 목표였던 캔.",d:["패턴과 레터링을 화려하게 쓰고, 상품 정보는 최소로 줄였습니다."]},
 {id:"greek",t:"그릭요거트 패키지",en:"Greek Yogurt",b:"그릭요거트",cat:"food",field:"패키지",scope:"컵 라벨 · 라인업",y:"",img:"/studio-assets/img/greek.webp",intro:"냉장 진열대에서 밝게 보이는 라인업.",d:["맛별 라인업이 한눈에 구분되도록 색 체계를 잡고, 냉장 진열대에서 밝게 보이도록 대비를 조정했습니다."]},
 {id:"hansik",t:"한식바탕 양념장 패키지",en:"Hansik Batang Sauces",b:"한식바탕",cat:"food",field:"패키지",scope:"용기 라벨 · 라인업",y:"",img:"/studio-assets/img/hansik.webp",intro:"한글 워드마크를 중심에 둔 양념장 라인업.",d:["양념장 여러 종을 한 브랜드로 묶으면서 종류별로 색을 달리했습니다."]},
 {id:"sukchwi",t:"숙취해소제 패키지",en:"Hangover Relief",b:"숙취해소제",cat:"food",field:"패키지",scope:"파우치 · 박스",y:"",img:"/studio-assets/img/sukchwi.webp",intro:"손에 쥐었을 때 바로 읽히는 앞면.",d:["앞면을 단순하게 두고, 성분·표시사항은 뒷면에 규정대로 배치했습니다."]},
 {id:"vegan",t:"비건 육포 패키지",en:"Vegan Jerky",b:"비건 육포",cat:"food",field:"패키지 · 일러스트",scope:"파우치 라벨",y:"",img:"/studio-assets/img/vegan.webp",intro:"'비건'이 먼저 읽히는 캐릭터 라벨.",d:["캐릭터와 컬러로 맛을 구분했습니다. 나란히 놓였을 때 한 브랜드로 묶여 보이게 잡았습니다."]},
 {id:"ajiya",t:"아지야 컵 떡볶이",en:"Ajiya Cup Tteokbokki",b:"아지야",cat:"food",field:"패키지 · 캐릭터",scope:"컵 라벨 · 캐릭터",y:"",img:"/studio-assets/img/ajiya.webp",intro:"편의점 진열대에서 먼저 눈에 들어오는 캐릭터.",d:["캐릭터를 크게 쓰고, 맛 정보는 작게 정리했습니다."]},
 {id:"gamtan",t:"감탄푸줏간 브랜딩",en:"Gamtan Meat Shop",b:"감탄푸줏간",cat:"branding",field:"브랜딩 · 로고",scope:"로고 · 메뉴판 · 매장 그래픽",y:"",img:"/studio-assets/img/gamtan.webp",intro:"오래된 푸줏간의 인상을 하나의 시스템으로.",d:["로고와 메뉴판, 매장 그래픽을 하나의 시스템으로 정리했습니다.","손그림 일러스트와 한자·한글 조합으로 오래된 푸줏간의 인상을 살렸습니다."]},
 {id:"hana",t:"하나카드 쇠테크 플레이트",en:"Hana Card Plate",b:"하나카드",cat:"graphic",field:"그래픽",scope:"카드 플레이트",y:"",img:"/studio-assets/img/hana.webp",intro:"작은 면적에서 금속 질감과 그래픽을 함께.",d:["작은 면적 안에서 금속 질감과 그래픽이 함께 보이도록 밀도를 조정했습니다."]}
];
const LEGACY_PROJECTS=PROJECTS.slice();
const ajiya=LEGACY_PROJECTS.find(p=>p.id==='ajiya');
ajiya.img='/studio-assets/originals/ajiya-2.webp';
ajiya.images=Array.from({length:9},(_,i)=>'/studio-assets/originals/ajiya-'+(i+1)+'.webp');
PROJECTS=CURATED_PROJECTS.map(p=>({...p}));
const SEED_PROJECTS=[...PROJECTS,...LEGACY_PROJECTS.filter(p=>!PROJECTS.some(c=>c.id===p.id))];
var CATS=[{id:"beverage",n:"Beverage"},{id:"food",n:"Food"},{id:"branding",n:"Branding"},{id:"graphic",n:"Graphic"}];
var FAQ=[["견적은 어떻게 정해지나요?","작업 범위(로고만인지, 패키지 몇 종인지), 형태, 수정 횟수, 일정에 따라 정해집니다. 상담 후 항목별 금액이 적힌 견적서를 보내드리고, 확인하신 뒤에 진행합니다."],["작업 기간은 얼마나 걸리나요?","분야와 분량에 따라 다릅니다. 인쇄 일정이 있으면 그에 맞춰 잡습니다. 출시·발주 예정일을 알려주시면 역산해서 일정을 드립니다."],["수정은 몇 번까지 되나요?","기본 구성은 시안 2종과 선택한 시안의 수정 2회입니다. 작업 범위와 추가 수정 비용은 착수 전 견적서에서 안내드립니다."],["레퍼런스가 없어도 되나요?","됩니다. 제품 사진과 \"이런 느낌이면 좋겠다\" 정도만 있어도 상담에서 레퍼런스를 같이 찾고 방향을 잡습니다."],["인쇄까지 해주시나요?","인쇄를 직접 하지는 않지만, 인쇄소에 바로 넘길 수 있는 파일로 드리고 인쇄소와의 소통·감리를 함께합니다."],["원본 파일은 주시나요?","최종 인쇄·사용 파일을 전달드립니다. 편집 가능한 작업 원본 파일은 별도 비용이며, 필요한 파일 형식과 제공 범위는 견적서에서 안내드립니다."],["해외 판매용 패키지도 가능한가요?","가능합니다. 영문 커뮤니케이션, 해외 유통용 표기와 라벨 규정, 다국어 패키지 작업 경험이 있습니다."],["크몽으로 해야 하나요, 직접 해야 하나요?","둘 다 됩니다. 크몽 결제가 편하시면 크몽으로, 세금계산서가 필요하시면 직접 진행으로 안내드립니다."]];
var TAPE=['/studio-assets/tex/tape1.png','/studio-assets/tex/tape2.png','/studio-assets/tex/tape3.png'];


const FOLDER_CONTENT = {"about": "<div class=\"grid2\">\n      <div><h3>공장에서 찍어내듯<br><span>만들지 않습니다</span></h3><p class=\"lead\">좋은 디자인은 브랜드를 이해하는 데서 시작합니다. 브랜드가 전하고 싶은 이야기와 제품의 매력, 고객이 만나는 순간을 함께 살피며 가장 잘 어울리는 표현을 찾습니다.</p><p class=\"txt\">MSG Design Studio는 서울을 기반으로 국내외 브랜드와 함께하는 패키지·브랜딩 디자인 스튜디오입니다. 싱가포르에서 쌓은 디자인 경험을 바탕으로, 2024년부터 식음료와 리테일 분야의 다양한 프로젝트를 이어오고 있습니다. 브랜드의 개성이 자연스럽게 드러나고, 고객의 기억에 오래 남는 디자인을 만듭니다.</p>\n        \n        <ul class=\"rows\" style=\"margin-top:22px\"><li><span class=\"k\">.01</span><span class=\"t\">정해진 스타일이 없습니다<span>No house style</span></span><span class=\"d\">브랜드마다 톤이 다르게 나오는 것이 저희 방식입니다.</span></li><li><span class=\"k\">.02</span><span class=\"t\">인쇄 조건 위에서 설계합니다<span>Print-first</span></span><span class=\"d\">전개도, 인쇄 방식, 후가공, 단가, 표시사항을 먼저 확인하고 그 안에서 디자인합니다.</span></li><li><span class=\"k\">.03</span><span class=\"t\">바로 발주할 수 있게 드립니다<span>Print-ready</span></span><span class=\"d\">최종 파일은 인쇄소에 그대로 넘길 수 있는 상태로 정리해 드립니다.</span></li><li><span class=\"k\">.04</span><span class=\"t\">해외 유통도 함께 챙깁니다<span>Global-ready</span></span><span class=\"d\">영문 커뮤니케이션, 해외 유통용 표기와 라벨 규정까지.</span></li></ul></div>\n      \n    </div>", "work": "\n      <h3>패키지부터 브랜딩까지, <span>지금까지의 작업</span></h3>\n      <p class=\"lead\">브랜드마다 다른 표정. 하나씩 펼쳐보세요.</p>\n      <div class=\"filt\" id=\"filt\"><button data-f=\"all\" class=\"on\">All</button></div>\n      <div class=\"wgrid\" id=\"wgrid\"></div>\n    ", "services": "<div class=\"grid2\">\n      <div><h3>맡기실 수 있는<br><span>네 가지</span></h3><p class=\"lead\">브랜딩 전체가 아니어도 괜찮습니다. 필요한 것만 단건으로도 진행합니다. 항목마다 무엇을 받으시는지 적었습니다.</p>\n        </div>\n      <ul class=\"rows\"><li><span class=\"k\">.01</span><span class=\"t\">로고 디자인<span>Logo</span></span><span class=\"d\">브랜드를 한눈에 알아보게 하는 심볼과 워드마크. 시안을 여러 방향으로 보여드리고, 확정 후 응용 규정까지 정리합니다.</span><span class=\"dl\"><span>최종 PDF · PNG / 작업 원본 별도</span><span>컬러 · 서체 규정</span><span>사용 가이드</span></span></li><li><span class=\"k\">.02</span><span class=\"t\">브랜딩<span>Branding</span></span><span class=\"d\">명함·간판·메뉴판·SNS까지 어디에 놓여도 같은 브랜드로 읽히도록 정리합니다.</span><span class=\"dl\"><span>아이덴티티 시스템</span><span>응용물</span><span>브랜드 가이드</span></span></li><li><span class=\"k\">.03</span><span class=\"t\">패키지 디자인<span>Packaging</span></span><span class=\"d\">전개도 위에서 설계합니다. 파우치·캔·박스·라벨 어떤 형태든 실제 인쇄 조건에 맞춰 마무리하고, 표시사항과 바코드 자리까지 잡아드립니다.</span><span class=\"dl\"><span>인쇄용 AI · PDF</span><span>목업</span><span>표시사항 반영</span><span>인쇄소 소통 · 감리</span></span></li><li><span class=\"k\">.04</span><span class=\"t\">그래픽 · 일러스트<span>Graphic</span></span><span class=\"d\">캐릭터, 패턴, 상세페이지, 카드 플레이트, 굿즈까지. 필요한 그래픽만 단건으로.</span><span class=\"dl\"><span>최종 PNG / 작업 원본 별도</span><span>용도별 사이즈</span></span></li></ul>\n    </div>", "process": "<div class=\"grid2\">\n      <div><h3>문의부터 완성까지<br><span>다섯 단계</span></h3><p class=\"lead\">단계마다 준비물과 결과물이 있습니다. 보통 하루 안에 답장드립니다.</p>\n        </div>\n      <ul class=\"rows\"><li><span class=\"k\">Step 1</span><span class=\"t\">디자인 상담<span>Consult</span></span><span class=\"d\">원하시는 방향을 듣고 레퍼런스를 함께 모아 작업 방향을 정합니다. 레퍼런스가 없으셔도 같이 찾아드립니다.</span><span class=\"dl\"><span>준비: 제품 사진</span></span></li><li><span class=\"k\">Step 2</span><span class=\"t\">견적 안내 · 결제<span>Quote</span></span><span class=\"d\">작업 범위에 맞춰 견적을 안내드리고, 결제가 확인되면 착수합니다. 항목별 금액과 수정 횟수를 명시합니다.</span><span class=\"dl\"><span>결과: 견적서 · 일정</span></span></li><li><span class=\"k\">Step 3</span><span class=\"t\">1차 시안<span>First draft</span></span><span class=\"d\">작업 기간을 안내드린 뒤 첫 시안을 실제 형태에 적용한 목업으로 보여드립니다.</span><span class=\"dl\"><span>결과: 시안 + 목업</span></span></li><li><span class=\"k\">Step 4</span><span class=\"t\">피드백 · 수정<span>Revise</span></span><span class=\"d\">선택한 시안을 기준으로 기본 수정 2회를 진행합니다. 범위를 넘는 변경은 추가 비용과 일정을 먼저 안내드립니다.</span><span class=\"dl\"><span>결과: 수정 시안</span></span></li><li><span class=\"k\">Step 5</span><span class=\"t\">최종 파일 전달<span>Deliver</span></span><span class=\"d\">최종 확정 후 인쇄·사용 파일을 전달드립니다. 편집 가능한 작업 원본은 별도 비용이며, 제공 범위는 견적서에서 안내드립니다.</span><span class=\"dl\"><span>결과: 최종 파일 · 인쇄 사양</span></span></li></ul>\n    </div>", "faq": "<div class=\"grid2\">\n      <div><h3>문의 전에<br><span>자주 묻는 것</span></h3><p class=\"lead\">여기 없는 질문은 편하게 보내주세요.</p></div>\n      <div class=\"faq\" id=\"faqList\"></div>\n    </div>", "contact": "<div class=\"grid2\">\n      <div><h3>준비 중인 제품이<br><span>있으신가요?</span></h3><p class=\"lead\">제품 사진이나 대략적인 방향만 있어도 괜찮습니다. 문의 주시면 보통 하루 안에 답장드립니다.</p><div class=\"contact-actions contact-in-content\"><a class=\"contact-action contact-kakao\" href=\"https://pf.kakao.com/_CybjX/chat\" target=\"_blank\" rel=\"noopener\"><span aria-hidden=\"true\">●</span> 카카오톡 문의하기 <span aria-hidden=\"true\">↗</span></a><a class=\"contact-action contact-email\" href=\"mailto:hello@msgdesignstudio.com\"><span aria-hidden=\"true\">✉</span> 메일로 문의하기 <span aria-hidden=\"true\">↗</span></a></div><a class=\"contact-address\" href=\"mailto:hello@msgdesignstudio.com\">hello@msgdesignstudio.com</a><div class=\"chips\"><a href=\"https://www.behance.net/msgdesignstudio\" target=\"_blank\" rel=\"noopener\">Behance</a><a href=\"https://www.instagram.com/msg.design.studio/\" target=\"_blank\" rel=\"noopener\">Instagram</a></div>\n        </div>\n      <form class=\"form\" id=\"qform\"><div class=\"g2\"><label>이름 · 브랜드<input name=\"name\" required placeholder=\"홍길동 · 브랜드명\"></label><label>이메일<input name=\"email\" type=\"email\" required placeholder=\"you@example.com\"></label></div><div class=\"g2\"><label>필요한 작업<select name=\"type\"><option>패키지 디자인</option><option>로고 디자인</option><option>브랜딩</option><option>그래픽 · 일러스트</option><option>잘 모르겠어요</option></select></label><label>희망 일정<input name=\"when\" placeholder=\"예: 11월 출시 전\"></label></div><label>내용<textarea name=\"msg\" placeholder=\"어떤 제품인지, 어디서 팔리는지, 원하는 느낌이 있다면 적어주세요.\"></textarea></label><div><button class=\"cta2\" type=\"submit\">메일 작성하기 →</button><p class=\"form-hint\">이메일 앱에 작성 내용을 전달합니다. 앱에서 내용을 확인한 뒤 발송해 주세요.</p></div></form>\n    </div>"};
'use strict';
const $=(q,root=document)=>root.querySelector(q), $$=(q,root=document)=>Array.from(root.querySelectorAll(q));
const FOLDERS=[
{id:'work',name:'Selected Work',ko:'작업 파일',color:'#ffacd3',label:'01 / PROJECT ARCHIVE',title:'PORT<em>FOLIO.</em>',desc:'브랜드마다 다른 표정. 패키지부터 브랜딩까지, MSG의 작업 파일을 펼쳐보세요.',images:['namhaeng','gamtan','ajiya']},
{id:'about',name:'About the Studio',ko:'스튜디오 소개',color:'#eefb75',label:'02 / MEET MSG',title:'HELLO,<br><em>we’re MSG.</em>',desc:'브랜드의 이야기를 듣고, 그 브랜드만의 성격을 디자인합니다. MSG를 조금 더 가까이 만나보세요.',images:['happybirth','namhaeng','hana']},
{id:'services',name:'What We Do',ko:'서비스',color:'#ffa06c',label:'03 / OUR TOOLKIT',title:'GOOD<br><em>ingredients.</em>',desc:'로고, 브랜딩, 패키지, 그래픽. 지금 필요한 디자인부터 함께 만들어갑니다.',images:['gamtan','greek','hana']},
{id:'process',name:'How We Make It',ko:'진행 과정',color:'#88a6ff',label:'04 / WORK IN PROGRESS',title:'FROM<br><em>thought to thing.</em>',desc:'첫 대화부터 마지막 인쇄 파일까지. 프로젝트가 완성되는 다섯 단계를 열어보세요.',images:['hansik','vegan','soju']},
{id:'faq',name:'Before You Ask',ko:'자주 묻는 질문',color:'#c9b8ff',label:'05 / LITTLE ANSWERS',title:'CURIOUS?<br><em>Good.</em>',desc:'일정, 견적, 준비할 것들. 시작하기 전에 궁금한 이야기를 모았습니다.',images:['sukchwi','greek','happybirth']},
{id:'contact',name:'Your Next Project',ko:'문의하기',color:'#82ddbc',label:'06 / LET’S TALK',title:'YOUR<br><em>next good thing.</em>',desc:'아직 머릿속에만 있는 아이디어여도 괜찮아요. 다음 프로젝트의 첫 파일을 함께 열어요.',images:['ajiya','gamtan','vegan']}
];
const project=id=>(PROJECTS.find(p=>p.id===id)||SEED_PROJECTS.find(p=>p.id===id)), folder=id=>FOLDERS.find(f=>f.id===id);
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
let paused=reduced, toastTimer;
function toast(message){$('#toast').textContent=message;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2400);}
function updateClock(){$('#clock').textContent=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Seoul',hour:'2-digit',minute:'2-digit'}).format(new Date());}updateClock();setInterval(updateClock,60000);
function applyMotion(){document.body.classList.toggle('motion-off',paused);$('#motionToggle').setAttribute('aria-pressed',String(paused));$('#motionToggle').setAttribute('aria-label',paused?'파일 움직임 재생':'파일 움직임 멈추기');$('.motion-icon').textContent=paused?'▷':'Ⅱ';document.dispatchEvent(new Event('msg:motion'));}applyMotion();$('#motionToggle').onclick=()=>{paused=!paused;applyMotion();};
$('#folderStack').innerHTML=FOLDERS.filter(f=>f.id!=='work').map((f,i)=>`<details class="archive-folder studio-file" id="${f.id}" style="--folder:${f.color}" data-label="STUDIO FILE / 0${i+1}" ${i===0?'open':''}><summary class="folder-heading"><span class="folder-num">0${i+1}</span><h3>${f.name}</h3><span class="ko">${f.ko}</span><span class="folder-plus" aria-hidden="true">+</span></summary><div class="paper-content studio-content">${FOLDER_CONTENT[f.id]}</div></details>`).join('');
$('#faqList').innerHTML=FAQ.map((x,i)=>`<details><summary><span class="k">Q.${String(i+1).padStart(2,'0')}</span>${x[0]}<span class="pm">+</span></summary><div class="a">${x[1]}</div></details>`).join('');
listen($('#qform'),'submit',e=>{e.preventDefault();const f=e.currentTarget,get=n=>f.elements.namedItem(n).value;const en=document.documentElement.lang==='en';const body=en?`Name / brand: ${get('name')}\nEmail: ${get('email')}\nService: ${get('type')}\nTimeline: ${get('when')}\n\n${get('msg')}`:`이름/브랜드: ${get('name')}\n이메일: ${get('email')}\n필요한 작업: ${get('type')}\n희망 일정: ${get('when')}\n\n${get('msg')}`;location.href='mailto:hello@msgdesignstudio.com?subject='+encodeURIComponent((en?'[Project enquiry] ':'[문의] ')+get('type')+' · '+get('name'))+'&body='+encodeURIComponent(body);});

const win=$('#fileWindow'),scroll=$('#windowScroll');let active=null,history=[],observer=null,minimized=false,opener=null;
function scrapCover(f){return `<section class="paper-cover" id="paperCover" style="--accent:${f.color}"><img class="clip" src="/studio-assets/tex/clip_w.png" alt=""><div class="paper-meta"><span>MSG DESIGN STUDIO / ${f.ko}</span><span>OPEN FILE · 2026</span></div><div class="scrapboard">${f.images.map((id,i)=>`<button class="scrap" data-case="${id}" style="--r:${i%2?6:-4}deg" aria-label="${project(id).t} 상세 파일 열기">${i===1?'<img class="tape" src="/studio-assets/tex/tape2.png" alt="">':''}<img src="${project(id).img}" alt="${project(id).t}"><span>${id}.jpg ↗</span></button>`).join('')}</div><h2>${f.title}</h2><div class="cover-caption"><p>${f.desc}</p><button data-scroll="paperContent">파일 펼치기 ↓</button></div></section>`;}
function workContent(){return `<h3>Different brands.<br>Different <span>flavours.</span></h3><p class="lead">파일을 눌러 작업에 담긴 이야기를 읽어보세요.</p><div class="project-filters" aria-label="프로젝트 분류"><button data-filter="all" aria-pressed="true">All / ${PROJECTS.length}</button>${CATS.map(c=>`<button data-filter="${c.id}" aria-pressed="false">${c.n}</button>`).join('')}</div><div class="project-grid">${PROJECTS.map(p=>`<button class="project-tile reveal" data-case="${p.id}" data-category="${p.cat}"><img src="${p.img}" alt="${p.t}" loading="lazy"><b>${p.t}</b><small>${p.field} ↗</small></button>`).join('')}</div>`;}
function renderFolder(f){scroll.innerHTML=(f.id==='contact'?"<div class=\"contact-window-banner\"><b>편한 방법으로 바로 이야기해요.</b><div class=\"contact-actions\"><a class=\"contact-action contact-kakao\" href=\"https://pf.kakao.com/_CybjX/chat\" target=\"_blank\" rel=\"noopener\"><span aria-hidden=\"true\">●</span> 카카오톡 문의하기 <span aria-hidden=\"true\">↗</span></a><a class=\"contact-action contact-email\" href=\"mailto:hello@msgdesignstudio.com\"><span aria-hidden=\"true\">✉</span> 메일로 문의하기 <span aria-hidden=\"true\">↗</span></a></div></div>":'')+scrapCover(f)+`<section class="paper-content" id="paperContent"><div class="chapter-title">${f.label} / ${f.ko}</div>${f.id==='work'?workContent():FOLDER_CONTENT[f.id]}</section>`;
if(f.id==='faq')$('#faqList',scroll).innerHTML=FAQ.map((x,i)=>`<details class="reveal"><summary><span class="k">Q.${String(i+1).padStart(2,'0')}</span>${x[0]}<span class="pm">+</span></summary><div class="a">${x[1]}</div></details>`).join('');
if(f.id==='process'){$$('.rows li',scroll).forEach((li,i)=>{const det=document.createElement('details');det.className='process-step reveal';det.innerHTML=`<summary>0${i+1} · ${$('.t',li).childNodes[0].textContent}</summary><p>${$('.d',li).innerHTML}</p><div class="dl">${$('.dl',li)?.innerHTML||''}</div>`;li.replaceWith(det);});const list=$('.rows',scroll);const group=document.createElement('div');group.className='process-list';while(list.firstChild)group.appendChild(list.firstChild);list.replaceWith(group);}
if(f.id==='contact'){listen($('#qform',scroll),'submit',e=>{e.preventDefault();const f=e.currentTarget,get=n=>f.elements.namedItem(n).value;const en=document.documentElement.lang==='en';const body=en?`Name / brand: ${get('name')}\nEmail: ${get('email')}\nService: ${get('type')}\nTimeline: ${get('when')}\n\n${get('msg')}`:`이름/브랜드: ${get('name')}\n이메일: ${get('email')}\n필요한 작업: ${get('type')}\n희망 일정: ${get('when')}\n\n${get('msg')}`;location.href='mailto:hello@msgdesignstudio.com?subject='+encodeURIComponent((en?'[Project enquiry] ':'[문의] ')+get('type')+' · '+get('name'))+'&body='+encodeURIComponent(body);});}
$$('.paper-content .rows li, .paper-content .grid2 > div, .paper-content form',scroll).forEach(el=>el.classList.add('reveal'));}
// Project routes use the normal document scroll, not the desktop dialog.
const projectPage=document.createElement('section');
projectPage.id='projectPage';projectPage.hidden=true;
win.before(projectPage);
let returnTop=0,projectOpener=null;
const originalTitle=document.title;
const escapeMarkup=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let ajiyaObserver;
function stopAjiya(){
 ajiyaObserver?.disconnect();
 projectPage.querySelectorAll('.ajiya-story video,.offo-story video').forEach(v=>v.pause());
}
function renderSource(p){
 if(p.id==='ajiya')return `<header class="source-title"><p>${p.field}</p><h1 tabindex="-1">${p.t}</h1></header>${ajiyaStory}`;
 if(p.id==='offo')return `<header class="source-title"><p>${p.field}</p><h1 tabindex="-1">${p.t}</h1></header>${offoStory}`;
 let imageIndex=0;
 const modules=p.modules.map(m=>{
  const ratio=m.height/m.width;
  if(m.images.length)return `<div class="behance-media" style="aspect-ratio:${m.width}/${m.height};background:${m.background}">${m.images.map(im=>`<img src="${escapeMarkup(im.src)}" alt="${escapeMarkup(im.alt||p.t)}" loading="${imageIndex++<2?'eager':'lazy'}" decoding="async" style="left:${im.x*100}%;top:${im.y/ratio*100}%;width:${im.w*100}%;height:${im.h/ratio*100}%">`).join('')}</div>`;
  if(m.text){const t=m.textStyle;return `<div class="behance-text" style="color:${t.color};font-family:${escapeMarkup(t.fontFamily)};font-size:${t.fontSize};line-height:${parseFloat(t.lineHeight)/parseFloat(t.fontSize)};width:${t.w*100}%;margin-left:${t.x*100}%">${m.text}</div>`;}
  if(m.embeds.length)return `<div class="behance-embeds">${m.embeds.map(e=>`<iframe src="${escapeMarkup(e.src)}" title="${escapeMarkup(p.b)} 원본 영상" loading="lazy" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe><a href="${escapeMarkup(e.src.replace('/embed','/'))}" target="_blank" rel="noopener">원본 영상 보기 ↗</a>`).join('')}</div>`;
  return `<div aria-hidden="true" style="padding-top:${ratio*100}%"></div>`;
 }).join('');
 return `<header class="source-title"><p>${escapeMarkup(p.field)}</p><h1 tabindex="-1">${escapeMarkup(p.t)}</h1></header><div class="behance-canvas" style="background:${p.sourceBackground}">${modules}</div>`;
}
function showProject(id,push=true){
 const p=project(id);if(!p)return;
 if(!document.body.classList.contains('project-open')){returnTop=window.scrollY;projectOpener=document.activeElement;}
 if(win.open)win.close();
 const index=PROJECTS.findIndex(x=>x.id===id),next=PROJECTS[(Math.max(0,index)+1)%PROJECTS.length];
 if(push){const url=new URL(location.href);url.searchParams.set('case',id);url.hash='';window.history.pushState({msgProject:true},'',url);}
 document.body.classList.add('project-open');document.body.style.overflow='';
 projectPage.hidden=false;
 stopAjiya();
 projectPage.innerHTML=`<nav class="case-navigation"><button data-project-return>← 작업 목록으로</button><span>SELECTED WORK / ${String(Math.max(0,index)+1).padStart(2,'0')}</span><a href="mailto:hello@msgdesignstudio.com">프로젝트 문의 ↗</a></nav><article class="project-story">${p.modules?renderSource(p):`<header class="project-intro"><div class="project-eyebrow">${p.field}</div><h1 tabindex="-1">${p.t}</h1><p class="project-english">${p.en}</p><div class="project-summary"><p>${p.intro}</p><dl><div><dt>BRAND</dt><dd>${p.b}</dd></div><div><dt>SCOPE</dt><dd>${p.scope}</dd></div></dl></div></header><img class="project-full-image" src="${p.img}" alt="${p.t}" fetchpriority="high"><section class="project-description"><span>BEHIND THE DESIGN</span><div>${p.d.map(x=>`<p>${x}</p>`).join('')}</div></section><div class="project-gallery">${(p.images||[]).filter(img=>img!==p.img).map((img,i)=>`<img class="project-full-image" src="${img}" alt="${p.t} 상세 이미지 ${i+1}" loading="lazy">`).join('')}</div>`}<footer class="project-end">${p.behance?`<a href="${p.behance}" target="_blank" rel="noopener">Behance에서 보기 ↗</a>`:''}<button data-next="${next.id}"><small>NEXT PROJECT</small><strong>${next.b} ↗</strong></button><button data-project-return>← 작업 목록으로</button></footer></article>`;
 if(p.id==='ajiya'||p.id==='offo'){
  ajiyaObserver=new IntersectionObserver(entries=>entries.forEach(({target:v,isIntersecting})=>{
   if(!isIntersecting)v.pause();
   else if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)v.play().catch(()=>{});
  }));
  projectPage.querySelectorAll('video').forEach(v=>{v.muted=true;ajiyaObserver.observe(v);});
 }
 document.title=p.t+' — MSG Design Studio';
 window.scrollTo({top:0,behavior:'instant'});
 projectPage.querySelector('h1').focus({preventScroll:true});
 document.dispatchEvent(new Event('msg:view'));
}
function leaveProject(){
 stopAjiya();
 projectPage.hidden=true;document.body.classList.remove('project-open');document.title=originalTitle;
 window.scrollTo({top:returnTop,behavior:'instant'});projectOpener?.focus({preventScroll:true});
}
listen($('.menu-brand'),'click',e=>{if(projectPage.hidden)return;e.preventDefault();const url=new URL(location.href);url.searchParams.delete('case');url.hash='desktop';window.history.pushState(null,'',url);leaveProject();window.scrollTo({top:0,behavior:'instant'});});
listen(window,'popstate',()=>{const id=new URLSearchParams(location.search).get('case');if(id&&project(id))showProject(id,false);else leaveProject();});
listen(projectPage,'click',e=>{if(!e.target.closest('[data-project-return]'))return;const url=new URL(location.href);url.searchParams.delete('case');url.hash='portfolio';window.history.pushState(null,'',url);leaveProject();$('#portfolio').scrollIntoView({behavior:'instant'});});
function renderCase(p){const i=Math.max(0,PROJECTS.indexOf(p)),next=PROJECTS[(i+1)%PROJECTS.length]||SEED_PROJECTS[0];scroll.innerHTML=`<section class="paper-cover" id="paperCover"><img class="clip" src="/studio-assets/tex/clip_w.png" alt=""><div class="paper-meta"><span>CASE FILE / ${String(i+1).padStart(2,'0')}</span><span>${p.field}</span></div><h2 style="font-family:Pre,Arial;font-size:clamp(32px,5vw,62px);letter-spacing:-.065em;line-height:1.15">${p.t}</h2><p>${p.en}</p><img class="case-photo" src="${p.img}" alt="${p.t}"><div class="cover-caption"><p>${p.intro}</p><button data-scroll="paperContent">디자인 이야기 ↓</button></div></section><section class="paper-content" id="paperContent"><div class="chapter-title">BEHIND THE DESIGN</div><div class="case-meta reveal"><div><span>BRAND</span><b>${p.b}</b></div><div><span>SCOPE</span><b>${p.scope}</b></div></div><p class="case-intro reveal">${p.intro}</p><div class="case-text reveal">${p.d.map(x=>`<p>${x}</p>`).join('')}</div>${(p.images||[]).filter(img=>img!==p.img).map(img=>`<img class="case-photo" src="${img}" alt="${p.t} 상세 이미지" loading="lazy">`).join('')}${p.behance?`<a class="case-source" href="${p.behance}" target="_blank" rel="noopener">Behance에서 원본 보기 ↗</a>`:''}<button class="next-case" data-next="${next.id}"><span>다음 파일 / ${next.b}</span><span>↗</span></button></section>`;}
function observe(){if(observer)observer.disconnect();if(!('IntersectionObserver' in window)||reduced){$$('.reveal',scroll).forEach(el=>el.classList.add('visible'));return;}observer=observeIntersections(entries=>entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add('visible');observer.unobserve(en.target);}}),{root:scroll,threshold:.08});$$('.reveal',scroll).forEach(el=>observer.observe(el));}
function updateProgress(){const max=scroll.scrollHeight-scroll.clientHeight,p=max>0?Math.round(scroll.scrollTop/max*100):100;$('#readProgress').textContent=p+'%';$('#progressLine').style.width=p+'%';}listen(scroll,'scroll',updateProgress,{passive:true});
function showView(type,id,push=true){if(type==='case'){showProject(id,push);return;}if(!project(id)&&type==='case'||!folder(id)&&type==='folder')return;if(push&&active&&win.open)history.push({...active,top:scroll.scrollTop});if(!win.open&&!minimized)opener=document.activeElement;active={type,id};const item=type==='folder'?folder(id):project(id);$('#windowTitle').textContent=type==='folder'?item.name+' — MSG Files':item.b+' — Case File';$('#windowPath').textContent='MSG / '+(type==='folder'?item.ko:'Selected Work / '+item.b);$('#windowStatus').textContent=type==='folder'?'6 FOLDERS / '+item.ko.toUpperCase():'CASE FILE / '+item.en.toUpperCase();if(type==='folder')renderFolder(item);else renderCase(item);$('#backWindow').hidden=history.length===0;scroll.scrollTop=0;if(!win.open){win.showModal();document.body.style.overflow='hidden';}minimized=false;$('#restoreWindow').hidden=true;observe();requestAnimationFrame(updateProgress);$('#closeWindow').focus({preventScroll:true});document.dispatchEvent(new Event('msg:view'));}
function openFolder(id){if(!projectPage.hidden){const url=new URL(location.href);url.searchParams.delete('case');url.hash=id==='work'?'portfolio':id;window.history.pushState(null,'',url);leaveProject();}if(win.open){win.close();minimized=false;active=null;history=[];$('#restoreWindow').hidden=true;}const target=id==='work'?$('#portfolio'):$('#'+id);if(!target)return;if(target.tagName==='DETAILS')target.open=true;target.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});target.querySelector('summary')?.focus({preventScroll:true});}
function closeWindow(){finishWindow(()=>{minimized=false;active=null;history=[];$('#restoreWindow').hidden=true;win.close();},false);}
$('#closeWindow').onclick=closeWindow;listen(win,'cancel',e=>{e.preventDefault();closeWindow();});listen(win,'close',()=>{document.body.style.overflow='';if(opener?.isConnected)opener.focus({preventScroll:true});});
$('#minimizeWindow').onclick=()=>finishWindow(()=>{minimized=true;win.close();$('#restoreWindow').hidden=false;$('#restoreWindow').focus();toast('창을 Dock에 접어뒀어요. ▤ 버튼으로 다시 여세요.');},true);
$('#restoreWindow').onclick=()=>{if(active){win.showModal();document.body.style.overflow='hidden';minimized=false;$('#restoreWindow').hidden=true;$('#closeWindow').focus();}};
$('#maximizeWindow').onclick=()=>{const expanded=win.classList.toggle('maximized');$('#maximizeWindow').setAttribute('aria-pressed',String(expanded));$('#maximizeWindow').setAttribute('aria-label',expanded?'창 원래 크기로':'창 최대화');requestAnimationFrame(updateProgress);};
$('#backWindow').onclick=()=>{const previous=history.pop();if(!previous)return;showView(previous.type,previous.id,false);scroll.scrollTop=previous.top||0;updateProgress();};
let windowDrag=null;listen($('#windowbar'),'pointerdown',e=>{if(e.target.closest('button')||e.pointerType==='touch'||innerWidth<=600||win.classList.contains('maximized')||e.button!==0)return;windowDrag={x:e.clientX,y:e.clientY,bx:parseFloat(win.style.getPropertyValue('--wx'))||0,by:parseFloat(win.style.getPropertyValue('--wy'))||0};e.currentTarget.setPointerCapture(e.pointerId);});listen($('#windowbar'),'pointermove',e=>{if(!windowDrag)return;let mx=Math.max(0,(innerWidth-win.offsetWidth)/2-8),my=Math.max(0,(innerHeight-win.offsetHeight)/2-8);win.style.setProperty('--wx',Math.max(-mx,Math.min(mx,windowDrag.bx+e.clientX-windowDrag.x))+'px');win.style.setProperty('--wy',Math.max(-my,Math.min(my,windowDrag.by+e.clientY-windowDrag.y))+'px');});['pointerup','pointercancel','lostpointercapture'].forEach(name=>listen($('#windowbar'),name,()=>windowDrag=null));
listen(window,'resize',()=>{win.style.setProperty('--wx','0px');win.style.setProperty('--wy','0px');});
listen(document,'click',e=>{let b=e.target.closest('[data-folder],[data-case],[data-accordion],[data-scroll],[data-filter],[data-next]');if(!b)return;
if(b.dataset.accordion){const id=b.dataset.accordion,isOpen=b.getAttribute('aria-expanded')==='true';$$('[data-accordion]').forEach(x=>{x.setAttribute('aria-expanded','false');$('.folder-plus',x).textContent='+';$('#preview-'+x.dataset.accordion).hidden=true;});if(!isOpen){b.setAttribute('aria-expanded','true');$('.folder-plus',b).textContent='−';$('#preview-'+id).hidden=false;openFolder(id);}return;}
if(b.dataset.folder){e.preventDefault();openFolder(b.dataset.folder);return;}
if(b.dataset.case){if(!win.open){history=[];active=null;minimized=false;}showView('case',b.dataset.case);return;}
if(b.dataset.next){showView('case',b.dataset.next);return;}
if(b.dataset.scroll){const el=$('#'+b.dataset.scroll,scroll);if(el)scroll.scrollTo({top:scroll.scrollTop+el.getBoundingClientRect().top-scroll.getBoundingClientRect().top-20,behavior:reduced?'auto':'smooth'});return;}
if(b.dataset.filter){const cat=b.dataset.filter;$$('[data-filter]',scroll).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$$('[data-category]',scroll).forEach(x=>x.hidden=cat!=='all'&&x.dataset.category!==cat);observe();requestAnimationFrame(updateProgress);}
});
const initialCase=new URLSearchParams(location.search).get('case');if(initialCase&&project(initialCase))showView('case',initialCase,false);

let dismissing=false;
function finishWindow(action,minimize){if(dismissing)return;const panel=$('.os-window');if(reduced||paused||!panel.animate){action();return;}dismissing=true;panel.style.pointerEvents='none';const animation=panel.animate([{opacity:1,transform:'translateY(0) scale(1)'},{opacity:0,transform:minimize?'translateY(30vh) scale(.22)':'translateY(24px) scale(.96)'}],{duration:minimize?330:190,easing:'cubic-bezier(.4,0,.2,1)'});animation.finished.catch(()=>{}).then(()=>{if(disposed)return;dismissing=false;panel.style.pointerEvents='';action();});}

(()=>{
'use strict';
const grid=document.getElementById('portfolioGrid');
function renderGallery(){
const kind=document.getElementById('portfolio').dataset.filter||'all';
grid.innerHTML=PROJECTS.map(p=>`<button class="portfolio-card" data-case="${p.id}" data-kind="${p.categories?.join(' ')||(p.category||(p.cat==='branding'?'branding':p.field.includes('패키지')?'packaging':'others'))}" aria-label="${p.t} 프로젝트 열기"><span class="portfolio-card-photo"><img src="${p.img}" alt="${p.t}" loading="lazy" width="800" height="600"></span><span class="portfolio-card-meta"><span><b>${p.t}</b><small>${p.field}</small></span><span aria-hidden="true">↗</span></span></button>`).join('');
const all=document.querySelector('[data-gallery-filter="all"] span');if(all)all.textContent=PROJECTS.length;
applyFilter(kind);
}
function applyFilter(kind){
let count=0;
grid.querySelectorAll('.portfolio-card').forEach(card=>{card.hidden=kind!=='all'&&!card.dataset.kind.split(' ').includes(kind);if(!card.hidden)count++;});
document.getElementById('portfolioCount').textContent=count+' PROJECTS';
}
refreshGallery=renderGallery;
renderGallery();
const filters=Array.from(document.querySelectorAll('[data-gallery-filter]'));
filters.forEach(button=>listen(button,'click',()=>{const kind=button.dataset.galleryFilter;filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));document.getElementById('portfolio').dataset.filter=kind;applyFilter(kind);}));
const stage=document.querySelector('.exhibition-stage');
listen(stage,'pointermove',e=>{if(reduced||paused||e.pointerType==='touch')return;const r=stage.getBoundingClientRect();stage.style.setProperty('--stage-x',((e.clientX-r.left)/r.width-.5)*26+'px');stage.style.setProperty('--stage-y',((e.clientY-r.top)/r.height-.5)*20+'px');},{passive:true});
listen(stage,'pointerleave',()=>{stage.style.setProperty('--stage-x','0px');stage.style.setProperty('--stage-y','0px');});
const panels=Array.from(document.querySelectorAll('.exhibit'));
panels.forEach(panel=>{listen(panel,'pointermove',e=>{if(reduced||paused||e.pointerType==='touch')return;const r=panel.getBoundingClientRect();panel.style.setProperty('--turn',((e.clientX-r.left)/r.width-.5)*5+'deg');},{passive:true});listen(panel,'pointerleave',()=>panel.style.removeProperty('--turn'));});
})();

/* MSG motion layer. Cursor is separately mounted in the native dialog's top layer. */
(()=>{
 const fine=matchMedia('(pointer:fine)').matches;
 const canAnimate=()=>!reduced&&!paused;
 const activeAnimations=[];
 const play=(node,frames,options)=>{if(canAnimate()&&node?.animate){const a=node.animate(frames,options);activeAnimations.push(a);return a;}};
 listen(document,'msg:motion',()=>{if(paused)activeAnimations.forEach(a=>{if(a.playState==='running'||a.playState==='pending')a.cancel();});});
 [$('.small-tag'),$('#heroTitle'),$('.hero-copy p'),$('.enter'),$('.hero-footnote'),$('.desktop-note'),$('.desktop-folder')].forEach((el,i)=>play(el,[{opacity:0,translate:'0 25px'},{opacity:1,translate:'0 0'}],{duration:850,delay:100+i*90,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}));
 $$('.canvas-file:not([hidden])').forEach((el,i)=>play(el,[{opacity:0,translate:'0 50px',scale:'.8'},{opacity:1,translate:'0 0',scale:'1'}],{duration:1100,delay:200+i*85,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}));
 if('IntersectionObserver' in window){const revealObserver=observeIntersections(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;play(entry.target,[{opacity:.15,translate:'0 35px'},{opacity:1,translate:'0 0'}],{duration:750,easing:'cubic-bezier(.16,1,.3,1)'});revealObserver.unobserve(entry.target);}),{threshold:.12});$$('.archive-heading,.archive-folder,.footer-hello').forEach(el=>revealObserver.observe(el));}
 const desktop=$('#desktop'),files=$$('.file-visual'),dock=$('.dock'),items=$$('.dock-item');
 if(fine){listen(desktop,'pointermove',e=>{if(desktop.classList.contains('project-stage')||!canAnimate()||e.pointerType==='touch')return;const r=desktop.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;files.forEach((el,i)=>{el.style.setProperty('--px',x*(14+i*4)+'px');el.style.setProperty('--py',y*(12+i*3)+'px');el.style.setProperty('--tiltx',(-y*7)+'deg');el.style.setProperty('--tilty',(x*8)+'deg');});},{passive:true});listen(desktop,'pointerleave',()=>files.forEach(el=>['--px','--py','--tiltx','--tilty'].forEach(p=>el.style.removeProperty(p))));
 listen(dock,'pointermove',e=>{if(!canAnimate())return;items.forEach(el=>{const r=el.getBoundingClientRect(),d=Math.abs(e.clientX-r.left-r.width/2),n=Math.max(0,1-d/110);el.style.setProperty('--dock-scale',String(1+n*.32));el.style.setProperty('--dock-y',(-n*12)+'px');});},{passive:true});listen(dock,'pointerleave',()=>items.forEach(el=>{el.style.removeProperty('--dock-scale');el.style.removeProperty('--dock-y');}));}
 // Native text entry retains its normal I-beam cursor. Touch and reduced-motion use native cursors.
 if(!fine||reduced)return;
 const make=parent=>{const el=document.createElement('div');el.className='msg-cursor';el.setAttribute('aria-hidden','true');el.innerHTML='<i class="cursor-dot"></i><div class="cursor-mark"><b>✳</b></div><div class="cursor-tag"><span>MSG</span></div>';parent.appendChild(el);return el;};
 const bodyCursor=make(document.body),dialogCursor=make(win);let pointer={x:0,y:0},inside=false,pressed=false,spin=0;
 const hide=()=>{inside=false;bodyCursor.classList.remove('visible');dialogCursor.classList.remove('visible');document.documentElement.classList.remove('custom-cursor');win.classList.remove('custom-cursor');};
 const paint=target=>{if(!inside)return;const inDialog=win.open,el=inDialog?dialogCursor:bodyCursor,other=inDialog?bodyCursor:dialogCursor;other.classList.remove('visible');if(target?.closest('input,textarea,select,[contenteditable=true]')){el.classList.remove('visible');return;}const r=inDialog?win.getBoundingClientRect():{left:0,top:0};el.style.transform=`translate3d(${pointer.x-r.left}px,${pointer.y-r.top}px,0)`;el.classList.add('visible');el.classList.toggle('pressed',pressed);const drag=!!target?.closest('.dragging')||(pressed&&!!target?.closest('#windowbar'));const open=!!target?.closest('[data-case],[data-folder],[data-accordion],[data-next]');const action=!!target?.closest('button,a,summary');el.dataset.state=drag?'drag':open?'open':action?'action':'idle';$('.cursor-tag span',el).textContent=drag?'DRAG':open?'OPEN':action?'CLICK':'MSG';$('.cursor-mark',el).style.setProperty('--spin',spin+'deg');};
 listen(document,'pointermove',e=>{if(e.pointerType==='touch')return;inside=true;pointer={x:e.clientX,y:e.clientY};spin=(spin+2)%360;document.documentElement.classList.add('custom-cursor');win.classList.toggle('custom-cursor',win.open);paint(e.target);},{passive:true});
 listen(document,'pointerdown',e=>{if(e.pointerType==='touch')return;pressed=true;paint(e.target);});listen(document,'pointerup',e=>{pressed=false;paint(e.target);});listen(document,'pointercancel',()=>{pressed=false;hide();});listen(document.documentElement,'pointerleave',hide);listen(window,'blur',hide);listen(document,'keydown',e=>{if(e.key==='Tab')hide();});
 listen(document,'msg:view',hide);listen(win,'close',hide);

})();

return {
 updateProjects(records){
  if(disposed||!records.length)return;
  // The public selection preserves the approved Behance order and excludes hidden projects.
  // Existing admin descriptions can update selected cases without adding older work.
  PROJECTS=CURATED_PROJECTS.map(seed=>{const remote=records.find(p=>p.id===seed.id);return seed.modules?{...seed}:{...seed,d:remote?.d?.length?remote.d:seed.d};});
  refreshGallery();
  if(active?.type==='folder'&&active.id==='work'){renderFolder(folder('work'));observe();updateProgress();}
 },
 destroy(){
  stopAjiya();
  disposed=true;events.abort();timers.forEach(id=>{window.clearTimeout(id);window.clearInterval(id);});frames.forEach(id=>window.cancelAnimationFrame(id));observers.forEach(o=>o.disconnect());
  host.querySelectorAll('*').forEach(el=>el.getAnimations().forEach(a=>a.cancel()));
  document.querySelectorAll('.msg-cursor').forEach(el=>el.remove());
  if(win.open)win.close();
  document.documentElement.classList.remove('custom-cursor');
  projectPage.remove();document.body.classList.remove('motion-off','project-open');document.body.style.overflow='';
 }
};
}

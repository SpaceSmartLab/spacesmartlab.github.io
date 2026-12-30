(function(){
var TYPES={j:"국외 학술지",d:"국내 학술지",ci:"국제학회",cd:"국내학회",pt:"특허",sw:"SW·상표",aw:"수상"};
var TOPICS={care:"1인 가구 안전",occ:"재실·행동 인지",ctrl:"AI 자율운전",iaq:"실내환경·쾌적",etc:"에너지·기타"};
var FIELDS=[
 ["ctrl","AI Autonomous Control","강화학습으로 냉난방과 환기 설비를 제어해 에너지 사용, 열쾌적, 실내공기질을 함께 최적화합니다. 사무실, 기숙사, 대형 판매시설에서 실증합니다."],
 ["occ","Occupancy & Behavior Sensing","CO₂, 차압, 환경 센서, 영상, 비전-언어 모델로 재실 인원과 재실자 행동을 추정합니다."],
 ["iaq","Indoor Environment & Comfort","환기 제어로 CO₂와 PM2.5를 관리하고, 수면 쾌적성을 포함한 실내 환경 인식을 다룹니다."],
 ["care","Non-intrusive Care","비접촉 센서로 1인 가구의 재실과 수면 패턴, 이상 행태, 낙상을 감지해 고독사를 예방합니다."],
 ["etc","Energy Analytics & Retrofit","건물 에너지 사용 분석, 비침습 부하 모니터링, 그린리모델링 대안 도출, 옥상온실 공기 교환 제어를 다룹니다."]];
function topicOf(t){
 if(/solitary|lonely|fall detection|bathroom|고독사|낙상|1인 가구|독거|single-person|안부|일상생활 이상/i.test(t))return"care";
 if(/occupan|재실|activity|활동|behavio|행동|thermal image|열화상|CNN|yolo|vision/i.test(t))return"occ";
 if(/reinforcement|강화학습|Q-learning|자율운전|autonomous|control|제어|MPC|PID|HVAC|공조/i.test(t))return"ctrl";
 if(/indoor|IAQ|comfort|쾌적|공기|CO2|ventilation|환기|sleep|수면|noise|mould|mold|곰팡이|VOC|humid|습/i.test(t))return"iaq";
 return"etc";}
function mkP(r,i){
 var ym=r[1].split(".");var o={t:r[0],y:+ym[0],m:+ym[1],ti:r[2],au:r[3],ve:r[4],no:r[5],i:i};
 o.k=topicOf(o.ti);
 var doi=(window.DOI||{})[o.ti];
 if(doi)o.u="https://doi.org/"+doi,o.ul="DOI";
 else if(o.t==="pt"){var n=(o.ve.match(/(10-\d{4}-\d+|10-\d{7}|PCT\/KR\d+\/\d+)/)||[])[1];o.u="https://www.google.com/search?q="+encodeURIComponent((n||o.ti)+" 특허");o.ul="검색"}
 else if(o.t==="j"||o.t==="d"||o.t==="ci"||o.t==="cd"){o.u="https://scholar.google.com/scholar?q="+encodeURIComponent(o.ti);o.ul="Scholar"}
 return o;}
var P=(window.PUBS||[]).map(mkP);
function sortP(a,b){return b.y-a.y||b.m-a.m||a.i-b.i}
P.sort(sortP);
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function hl(a){return esc(a).replace(/(Hyeun[ -]Jun Moon|문현준)/g,"<b>$1</b>")}
function ds(p){return p.y+(p.m?"."+(p.m<10?"0":"")+p.m:"")}
function $(id){return document.getElementById(id)}
const page=document.body.dataset.page;
function asset(file){ return new URL(file,location.origin+'/').href; }
function legacy(){
 const hash=location.hash.slice(1);
 const pages=['professor','members','projects','publications','news'];
 let dest=pages.includes(hash)?'/'+hash+'/':hash==='home'?'/':'';
 if(hash==='awards' && page!=='publications')dest='/publications/';
 if(hash.startsWith('member/') && page!=='members')dest='/members/';
 if(hash.startsWith('project/') && page!=='projects')dest='/projects/';
 if(!dest)return false;
 const keep=hash==='awards'||hash.includes('/');
 location.replace(dest+location.search+(keep?location.hash:''));
 return true;
}
if(legacy())return;
window.addEventListener('hashchange',legacy);

// Only one page heading is in the document, including on detail views.
function details(kind,find,render){
 const list=$('v-'+page);
 const detail=document.createElement('section');
 detail.className='view';
 detail.innerHTML='<div class="w" id="'+kind[0]+'detail"></div>';
 function update(){
   const prefix='#'+kind+'/';
   const value=location.hash.startsWith(prefix)?find(location.hash.slice(prefix.length)):null;
   if(value!=null){
     if(list.isConnected)list.replaceWith(detail);
     render(value);
   }else if(detail.isConnected)detail.replaceWith(list);
   window.scrollTo(0,0);
 }
 window.addEventListener('hashchange',update);
 update();
}
if(window.PROF&&PROF.contact)$("foot-contact").textContent=PROF.contact;

if(page==="home"){
$("recent-awards").innerHTML=P.filter(function(p){return p.t==="aw"}).slice(0,2).map(function(p){
 return '<div class="row"><span class="mono">'+ds(p)+'</span><div><div class="t">'+esc(p.ti)+'</div><p>'+esc(p.ve)+' · '+esc(p.au)+'</p></div></div>'
}).join("");
var SHORT={ctrl:"강화학습으로 냉난방·환기를 제어해\n에너지와 실내 쾌적성을 최적화합니다.",occ:"CO₂, 차압, 센서, 영상, 비전-언어 모델로 재실 인원과 행동을 추정합니다.",iaq:"CO₂와 PM2.5 환기 제어, 수면 쾌적성 등 실내 환경 인식을 다룹니다.",care:"비접촉 센서로 1인 가구의 재실, 수면, 이상 행태, 낙상을 감지합니다.",etc:"에너지 사용 분석, 비침습 부하 모니터링, 그린리모델링, 옥상온실 제어를 다룹니다."};
$("scope").innerHTML=FIELDS.slice(0,4).map(function(f){var k=f[0];
 var L=P.filter(function(p){return p.k===k&&!p.no&&(p.t==="j")}).slice(0,3);
 return'<div><h3>'+esc(TOPICS[k])+'</h3><p>'+esc(SHORT[k])+'</p><ul>'+L.map(function(p){return'<li><a href="'+esc(p.u)+'" target="_blank" rel="noopener">'+esc(p.ti)+'</a></li>'}).join("")+'</ul></div>'}).join("");
function pj(p){return'<li><a href="/projects/'+(p.id?'#project/'+esc(p.id):'')+'"><b style="font-weight:600">'+esc(p.ti)+'</b><span class="mono" style="white-space:nowrap">'+esc(p.period||"")+'</span></a></li>'}
$("home-proj").innerHTML=(window.PROJECTS||[]).slice(0,5).map(pj).join("")||'<li class="empty">준비 중</li>';
function ncat(n){var t=n[2];if(n[6])return n[6];return/표창|수상|상\b/.test(t)?"수상":/심포지엄|학회|학술/.test(t)?"학술대회":/워크숍|인터뷰/.test(t)?"활동":"기사"}
$("track").innerHTML=(window.NEWS||[]).map(function(n){return'<a class="ncard" href="'+esc(n[3])+'" target="_blank" rel="noopener"><div class="nimg">'+(n[5]?'<img src="'+esc(asset(n[5]))+'" alt="" referrerpolicy="no-referrer" onerror="this.remove()">'+esc(n[1]):esc(n[1]))+'</div><div class="ncat">'+ncat(n)+(n[0]?' · '+esc(n[0]):'')+'</div><div class="nti">'+esc(n[2])+'</div></a>'}).join("");
function newsStep(){var track=$("track"),card=track.firstElementChild;return card?card.getBoundingClientRect().width+parseFloat(getComputedStyle(track).columnGap):0}
$("prev").onclick=function(){$("track").scrollBy({left:-newsStep(),behavior:"smooth"})};
$("next").onclick=function(){$("track").scrollBy({left:newsStep(),behavior:"smooth"})};
}

if(page==="projects"){
var ppage=1,PER=5;
function stOf(p){return endYM(p)>=NOWYM?"진행중":"종료"}
function drawDetail(p){var d=p.detail||{},h='<a href="/projects/" style="display:inline-block;margin-top:36px;font-size:14px;color:var(--muted)">← 과제 목록</a>'+
 '<div class="mono" style="margin-top:14px">'+esc([p.kind,p.role,stOf(p)].filter(Boolean).join(" · "))+'</div><h1 class="pg" style="margin:2px 0 20px;font-size:30px;line-height:1.35">'+esc(p.ti)+'</h1>';
 function mr(k,v){return v?'<div class="dmeta"><span>'+k+'</span><span>'+v+'</span></div>':""}
 h+=mr("기간",esc(p.period||""))+mr("사업",esc([p.org,p.agency].filter(Boolean).join(" · ")))+mr("웹사이트",p.link?'<a href="'+esc(p.link)+'" target="_blank" rel="noopener">'+esc(p.link.replace(/^https?:\/\//,"").replace(/\/$/,""))+' ↗</a>':"");
 if(d.lead||d.desc)h+='<h2 class="dsec">개요</h2><p style="margin:0;max-width:44em">'+esc([d.lead,d.desc].filter(Boolean).join(" "))+'</p>';
 if(d.nums)h+='<div class="dnum">'+d.nums.map(function(n){return'<div><b>'+esc(n[0])+'</b><span>'+esc(n[1])+'</span></div>'}).join("")+'</div>';
 if(d.steps)h+='<h2 class="dsec">진행 흐름</h2><div class="dflow">'+d.steps.map(function(t,i){return'<div><small>'+(i+1)+'</small>'+esc(t)+'</div>'}).join("")+'</div>';
 if(d.feats)h+='<h2 class="dsec">핵심 기능</h2><div class="dfeat">'+d.feats.map(function(f){return'<div><b>'+esc(f[0])+'</b><span>'+esc(f[1])+'</span></div>'}).join("")+'</div>';
 if(d.results)h+='<h2 class="dsec">실증 결과</h2>'+d.results.map(function(r){return'<div class="dres"><b>'+esc(r[0])+'</b><span>'+esc(r[1])+'</span><em>'+esc(r[2])+'</em></div>'}).join("");
 if(d.note)h+='<p style="margin:12px 0 0;font-size:13px;color:var(--muted)">'+esc(d.note)+'</p>';
 $("pdetail").innerHTML=h}
function endYM(p){var m=String(p.period||"").match(/(\d{4})\.(\d{2})\s*$/);return m?(+m[1])*12+(+m[2]):1e9}
var NOW=new Date(),NOWYM=NOW.getFullYear()*12+NOW.getMonth()+1;
function drawProj(){
 var all=window.PROJECTS||[];var n=Math.max(1,Math.ceil(all.length/PER));if(ppage>n)ppage=n;
 var L=all.slice((ppage-1)*PER,ppage*PER);
 $("projlist").innerHTML=L.map(function(p){
  var st=endYM(p)>=NOWYM?"진행중":"종료";
  var meta=[p.period,p.org,p.agency,p.site].filter(Boolean).join(" · ");
  var who=p.role==="참여"&&p.host?"총괄 기관: "+p.host:"";
  return'<div class="proj"><div class="mono">'+esc([p.kind,p.role,st].filter(Boolean).join(" · "))+'</div><h3>'+(p.id?'<a href="/projects/#project/'+esc(p.id)+'" style="text-decoration:none">'+esc(p.ti)+'</a>':esc(p.ti))+'</h3><div class="meta">'+esc(meta)+'</div>'+(who?'<div class="meta">'+esc(who)+'</div>':'')+
  (p.sum?'<p>'+esc(p.sum)+'</p>':'')+
  (p.results&&p.results.length?'<ul>'+p.results.map(function(r){return'<li>'+esc(r)+'</li>'}).join("")+'</ul>':'')+
  (p.img?'<div class="pi"><img src="'+esc(asset(p.img))+'" alt=""></div>':'')+
  (p.id?'<p><a href="/projects/#project/'+esc(p.id)+'">상세 보기 →</a></p>':'')+(p.link?'<p><a href="'+esc(p.link)+'" target="_blank" rel="noopener">'+esc(p.link.replace(/^https?:\/\//,"").replace(/\/$/,""))+' ↗</a></p>':'')+'</div>'}).join("")||'<div class="empty">등록된 과제가 없습니다.</div>';
 var h='';if(n>1){h+='<button data-p="'+(ppage-1)+'"'+(ppage===1?' disabled':'')+' aria-label="이전">‹</button>';
  for(var i=1;i<=n;i++)h+='<button data-p="'+i+'" class="'+(i===ppage?"on":"")+'">'+i+'</button>';
  h+='<button data-p="'+(ppage+1)+'"'+(ppage===n?' disabled':'')+' aria-label="다음">›</button>'}
 $("projtabs").innerHTML=h;
 var F=all.filter(function(p){return p.id&&p.detail});
 $("projfeat").innerHTML=(ppage===1&&F.length)?'<h2 class="dsec" style="margin-top:8px">대표 과제</h2><div class="feat">'+F.map(function(p){var d=p.detail,field=p.id==="ibeems"&&d.results&&d.results.length;var nums=field?d.results.slice(0,2).map(function(r){return [r[2].replace(/\s*절감$/,""),r[1].replace("(AHU) ","(AHU)")+" 절감",{"단국대 진리관":"주거용 건물","HDC 아이파크타워":"오피스 건물"}[r[0]]||""]}):d.nums;return'<div><div class="mono">'+esc([p.period,p.agency].filter(Boolean).join(" · "))+'</div><h3><a href="/projects/#project/'+esc(p.id)+'">'+esc(p.ti)+'</a></h3><p>'+esc(d.lead||"")+'</p>'+(nums?'<div class="fnum">'+nums.slice(0,3).map(function(n){return field?'<div><small>'+esc(n[2])+'</small><b>'+esc(n[0])+'</b><span>'+esc(n[1])+'</span></div>':'<div><b>'+esc(n[0])+'</b><span>'+esc(n[1])+'</span></div>'}).join("")+'</div>':'')+'<a href="/projects/#project/'+esc(p.id)+'" style="font-size:14px">상세 보기 →</a></div>'}).join("")+'</div><h2 class="dsec">전체 과제</h2>':""}
$("projtabs").addEventListener("click",function(e){var b=e.target.closest("button");if(!b||b.disabled)return;ppage=+b.dataset.p;drawProj();window.scrollTo(0,0)});
drawProj();
details('project',id=>(window.PROJECTS||[]).find(p=>p.id===id),drawDetail);

}

if(page==="professor"){
if(window.PROF&&PROF.photo)$("photo").innerHTML='<img src="'+esc(asset(PROF.photo))+'" alt="문현준 교수">';
function cvrows(id,L){$(id).innerHTML=(L||[]).map(function(r){return'<div class="row"><span class="mono">'+esc(r[0])+'</span><span>'+esc(r[1])+'</span></div>'}).join("")}
if(window.PROF){cvrows("p-edu",PROF.edu.concat(PROF.cert));cvrows("p-exp",PROF.exp);cvrows("p-key",PROF.keynote);cvrows("p-awards",PROF.awards);$("p-books").innerHTML=PROF.books.map(function(r){return'<div class="row"><span class="mono">'+esc(r[0])+'</span><span>'+esc(r[1])+(r[2]?' <a class="bk" href="'+esc(r[2])+'" target="_blank" rel="noopener">링크 ↗</a>':'')+'</span></div>'}).join("");
 $("p-cred").textContent=PROF.cred;$("p-title").textContent=PROF.title;
 $("p-contact").innerHTML='<a href="mailto:'+esc(PROF.email)+'">'+esc(PROF.email)+'</a> · '+esc(PROF.tel);
 $("p-areas").innerHTML=PROF.areas.map(esc).join("<br>");
 var lk=[];if(PROF.cv)lk.push('<a href="'+esc(asset(PROF.cv))+'" download>CV (PDF) ↓</a>');if(PROF.linkedin)lk.push('<a href="'+esc(PROF.linkedin)+'" target="_blank" rel="noopener">LinkedIn ↗</a>');
 $("p-links").innerHTML=lk.join(" · ")||'<span class="empty" style="margin:0">준비 중</span>'}
}

if(page==="members"){
function mine(m){if(m.works)return m.works.map(mkP).sort(sortP);return P.filter(function(p){if(p.t==="aw"||p.t==="pt"&&false)return false;return m.alias.some(function(a){return p.au.indexOf(a)>=0})})}
function mphoto(m,cls){return'<div class="'+cls+'">'+esc(m.n.charAt(0))+(m.photo?'<img src="'+esc(asset(m.photo))+'" alt="'+esc(m.n)+'" onerror="if(!this.dataset.t){this.dataset.t=1;this.src=this.src.replace(/members./,String())}else this.remove()">':'')+'</div>'}
function mcard(m,idx){
 return'<a class="mc" href="/members/#member/'+idx+'">'+mphoto(m,"mp")+'<div class="mn">'+esc(m.n)+'</div>'+(m.en?'<div class="me">'+esc(m.en)+'</div>':'')+(m.role?'<div class="mr">'+esc(m.role)+'</div>':'')+'</a>'}
$("members").innerHTML=(window.MEMBERS||[]).map(mcard).join("");
var MTAG={j:"국외 학술지",d:"국내 학술지",ci:"국제 학술대회",cd:"국내 학술대회",pt:"특허",sw:"SW·상표",aw:"수상"};
function drawMember(i){var m=MEMBERS[i],L=mine(m),h;
 var ml=[];if(m.cv)ml.push('<a href="'+esc(asset(m.cv))+'" target="_blank" rel="noopener">CV (PDF)</a>');if(m.linkedin)ml.push('<a href="'+esc(m.linkedin)+'" target="_blank" rel="noopener">LinkedIn</a>');
 h='<a href="/members/" style="display:inline-block;margin-top:36px;font-size:14px;color:var(--muted)">← Members</a><div class="md"><div class="side">'+mphoto(m,"big")+(ml.length?'<div class="mlinks">'+ml.join("")+'</div>':'')+'</div><div class="main">';
 if(m.role)h+='<div class="mono">'+esc(m.role)+'</div>';
 h+='<h1>'+esc(m.n)+(m.en?' <span>'+esc(m.en)+'</span>':'')+'</h1><p class="mono" style="margin:12px 0 0;font-size:15px">단국대학교 건축공학과 Space Smart Lab</p>';
 if(m.hist)h+='<p style="margin:14px 0 0">'+esc(m.hist)+'</p>';
 h+='<h2>경력</h2>';
 h+=(m.career&&m.career.length)?'<div class="crow">'+m.career.map(function(c){return'<span class="mono" style="font-size:14px">'+esc(c[0])+'</span><span>'+esc(c[1])+'</span>'}).join("")+'</div>':'<p class="empty">경력 정보를 준비 중입니다.</p>';
 h+='<h2>연구 실적</h2>';
 h+=L.length?L.map(function(p){return'<div class="wrow"><span class="mono">'+ds(p)+'</span><div><div class="t">'+(p.u?'<a href="'+esc(p.u)+'" target="_blank" rel="noopener">'+esc(p.ti)+'</a>':esc(p.ti))+'</div><div class="s">'+esc((p.au?p.au:"")+(p.au&&p.ve?" · ":"")+(p.ve||""))+'</div></div><span class="tg">'+esc(MTAG[p.t]||"")+'</span></div>'}).join(""):'<p class="empty">등록된 실적이 없습니다.</p>';
 $("mdetail").innerHTML=h+'</div></div>'}
$("alumni").innerHTML=(function(){var A=(window.ALUMNI||[]).slice().sort(function(a,b){return b.year-a.year||(a.degree==="박사"?-1:1)-(b.degree==="박사"?-1:1)}),Y=[],G={};
 A.forEach(function(m){if(!G[m.year]){G[m.year]=[];Y.push(m.year)}G[m.year].push(m)});
 return Y.length?Y.map(function(y){return'<div class="arow"><span class="mono">'+esc(y)+'</span><span>'+G[y].map(function(m){return'<span class="an"><strong>'+esc(m.n)+'</strong> <span class="mono">'+esc(m.degree)+'</span></span>'}).join("")+'</span></div>'}).join(""):'<div class="empty">졸업생 명단을 받으면 이곳에 추가합니다.</div>'})();
details('member',id=>/^\d+$/.test(id) && MEMBERS[Number(id)] ? Number(id) : null,drawMember);

}

if(page==="publications"){
var st={t:"all",k:"all",q:""};
$("ptype").innerHTML=['<button data-t="all" class="on">전체</button>'].concat(Object.keys(TYPES).map(function(k){return'<button data-t="'+k+'">'+TYPES[k]+'</button>'})).join("");
$("ptopic").innerHTML='<option value="all">전체 주제</option>'+Object.keys(TOPICS).map(function(k){return'<option value="'+k+'">'+TOPICS[k]+'</option>'}).join("");
function drawP(){
 var q=st.q.toLowerCase();
 var L=P.filter(function(p){return(st.t==="all"||p.t===st.t)&&(st.k==="all"||p.k===st.k)&&(!q||(p.ti+p.au+p.ve).toLowerCase().indexOf(q)>=0)});
 $("pcount").textContent="최신순 · 링크는 제목으로 Scholar를 검색합니다";
 var out="",y=null;
 L.forEach(function(p){
  if(p.y!==y){y=p.y;out+='<div class="yr">'+y+'</div>'}
  out+='<div class="pub"><span class="mono">'+(p.m?(p.m<10?"0":"")+p.m:"")+'</span><span><span class="ti">'+esc(p.ti)+'</span>'+(p.u?'<a class="lk" href="'+esc(p.u)+'" target="_blank" rel="noopener">'+p.ul+' ↗</a>':'')+(p.au?'<div class="au">'+hl(p.au)+'</div>':'')+'<div class="ve">'+(TYPES[p.t]?esc(TYPES[p.t])+" · ":"")+esc(p.ve)+'</div>'+(p.no?'<div class="nt">※ '+esc(p.no)+'</div>':'')+'</span></div>'});
 $("plist").innerHTML=out||'<div class="empty">조건에 맞는 실적이 없습니다.</div>'}
$("ptype").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;st.t=b.dataset.t;Array.prototype.forEach.call($("ptype").children,function(c){c.classList.toggle("on",c===b)});drawP()});
$("ptopic").addEventListener("change",function(){st.k=this.value;drawP()});
$("pq").addEventListener("input",function(){st.q=this.value;drawP()});
drawP();
function awards(){
 if(location.hash==='#awards'){
   st.k='all'; st.q=''; $('pq').value=''; $('ptopic').value='all';
   $('ptype').querySelector('[data-t="aw"]').click();
 }
}
window.addEventListener('hashchange',awards);
awards();

}

if(page==="news"){
function nrow(n){return'<a class="row" href="'+esc(n[3])+'" target="_blank" rel="noopener"><span class="mono">'+esc(n[0]||"")+'<br>'+esc(n[1])+'</span><span><span class="t">'+esc(n[2])+'</span><p>'+esc(n[4])+'</p></span></a>'}
$("nmeta").textContent="연구실·교수님 관련 기사 · 월 1회 갱신 · 마지막 갱신 "+(window.NEWS_UPDATED||"");
$("nlist").innerHTML=(window.NEWS||[]).map(nrow).join("");
}

})();

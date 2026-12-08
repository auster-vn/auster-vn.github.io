"use strict";
const {projects,domains,skills}=PORTFOLIO;
const byId=id=>document.getElementById(id);
const copy={
  skip:["Skip to report","Đến báo cáo"],overview:["Overview","Tổng quan"],explorer:["Project explorer","Danh mục dự án"],background:["Background","Hồ sơ"],
  discipline:["Data engineering & applied AI","Kỹ thuật dữ liệu & AI ứng dụng"],
  intro:["I build data products in Vietnam, from salary benchmarks and local weather maps to search systems that explain their answers.","Tôi xây dựng sản phẩm dữ liệu tại Việt Nam, từ công cụ so sánh lương và bản đồ thời tiết đến hệ thống tìm kiếm có dẫn nguồn."],
  myBackground:["My background","Kinh nghiệm của tôi"],domain:["Domain","Lĩnh vực"],capability:["Capability","Năng lực"],technology:["Technology","Công nghệ"],demosOnly:["With demo","Có demo"],reset:["Reset","Đặt lại"],
  allDomains:["All domains","Mọi lĩnh vực"],allSkills:["All capabilities","Mọi năng lực"],allTech:["All technologies","Mọi công nghệ"],
  coverage:["Engineering capabilities","Năng lực kỹ thuật"],coverageNote:["Projects using each capability. Select a bar to filter.","Số dự án áp dụng từng năng lực. Chọn thanh để lọc."],
  mix:["Project mix","Cơ cấu dự án"],mixNote:["Share of the selection by application domain.","Tỷ trọng dự án đang chọn theo lĩnh vực ứng dụng."],
  repos:["Portfolio projects","Dự án trong portfolio"],stack:["Indexed technologies","Công nghệ trong danh mục"],demos:["Linked demos","Demo được liên kết"],
  projects:["projects","dự án"],project:["project","dự án"],viewAll:["View all","Xem tất cả"],search:["Search projects","Tìm dự án"],placeholder:["Name or technology…","Tên hoặc công nghệ…"],
  empty:["No projects match these filters.","Không có dự án khớp các bộ lọc."],clear:["Clear filters","Xóa bộ lọc"],featured:["Project index","Danh mục dự án"],
  experience:["Experience","Kinh nghiệm"],experienceNote:["Applied work in data engineering and machine learning.","Kinh nghiệm thực tế trong kỹ thuật dữ liệu và học máy."],
  ssDate:["Jun – Nov 2026","06 – 11/2026"],ssRole:["AI Intern","Thực tập sinh AI"],ssText:["Worked on computer vision for structural drawings, retrieval for engineering questions and containerized ML services.","Ứng dụng thị giác máy tính cho bản vẽ kết cấu, truy xuất thông tin kỹ thuật và đóng gói dịch vụ học máy."],
  dizDate:["Mar – Jun 2025","03 – 06/2025"],dizRole:["Data Engineer & AI Engineer Intern","Thực tập sinh kỹ thuật dữ liệu và AI"],dizText:["Prepared media datasets, automated ELT workflows and packaged model-serving APIs with FastAPI and Docker.","Chuẩn bị dữ liệu đa phương tiện, tự động hóa ELT và đóng gói API phục vụ mô hình với FastAPI và Docker."],
  education:["Education","Học vấn"],degree:["Mathematics & Computer Science","Toán & Khoa học máy tính"],school:["University of Science, Vietnam National University Ho Chi Minh City. Data science specialization with coursework in probability, statistics and machine learning.","Trường Đại học Khoa học Tự nhiên, ĐHQG TP.HCM. Chuyên ngành Khoa học dữ liệu, với các học phần xác suất, thống kê và học máy."],fullPortfolio:["Full portfolio ↗","Portfolio đầy đủ ↗"],
  footer:["Counts are calculated from the projects indexed in this portfolio.","Các số liệu được tính từ những dự án trong danh mục này."],allRepos:["All repositories ↗","Tất cả kho mã ↗"],
  projectDetail:["Project detail","Chi tiết dự án"],source:["Source code ↗","Mã nguồn ↗"],live:["Open demo ↗","Mở demo ↗"],close:["Close","Đóng"],
  pages:["Report pages","Các trang báo cáo"],metrics:["Portfolio metrics","Chỉ số danh mục"]
};
const allTech=[...new Set(projects.flatMap(p=>p.tech))].sort();
const pick=(value,valid,fallback="")=>valid.includes(value)?value:fallback;
const pages=["overview","projects","background"];
function readState(){
  const p=new URLSearchParams(location.search);
  let preferred=navigator.language.toLowerCase().startsWith("vi")?"vi":"en";
  try{preferred=pick(localStorage.getItem("cpt-dash-lang"),["vi","en"],preferred)}catch{}
  const view=pick(p.get("view"),pages,"overview");
  return {view,lang:pick(p.get("lang"),["en","vi"],preferred),domain:pick(p.get("domain"),Object.keys(domains)),skill:pick(p.get("skill"),Object.keys(skills)),tech:pick(p.get("tech"),allTech),demo:p.get("demo")==="1",q:view==="projects"?(p.get("q")||"").trimStart().slice(0,120):""};
}
let state=readState();
let opener=null;
const tr=pair=>pair[state.lang==="vi"?1:0];
const t=key=>tr(copy[key]);
function syncedURL(view=state.view){
  const u=new URL(location.href);u.search="";u.hash="";
  if(view!=="overview")u.searchParams.set("view",view);
  u.searchParams.set("lang",state.lang);
  for(const key of ["domain","skill","tech"])if(state[key])u.searchParams.set(key,state[key]);
  if(state.demo)u.searchParams.set("demo","1");
  if(state.q&&view==="projects")u.searchParams.set("q",state.q);
  return u;
}
function selectRows(s){
  const query=s.q.toLowerCase().trim();
  return projects.filter(p=>(!s.domain||p.domain===s.domain)&&(!s.skill||p.skills.includes(s.skill))&&(!s.tech||p.tech.includes(s.tech))&&(!s.demo||p.demo)&&(!query||[p.name,p.repo,...p.tech].join(" ").toLowerCase().includes(query)));
}
function el(tag,cls,value){
  const item=document.createElement(tag);if(cls)item.className=cls;if(value!==undefined)item.textContent=value;return item;
}
function refreshURL(push=false){
  const u=syncedURL();if(u.href!==location.href)history[push?"pushState":"replaceState"](null,"",u);
}
function adjust(change,push=false){
  const prev=state.view;Object.assign(state,change);
  if(state.view!=="projects")state.q="";
  refreshURL(push);render();
  if(prev!==state.view)window.scrollTo(0,0);
}
function reset(){adjust({domain:"",skill:"",tech:"",q:"",demo:false})}
function options(id,choices,first,value){
  const select=byId(id);select.replaceChildren(new Option(t(first),""));
  for(const [k,label] of choices)select.add(new Option(label,k));
  select.value=value;
}
function setLanguage(){
  document.documentElement.lang=state.lang;
  document.title=(state.lang==="vi"?"Hồ sơ dữ liệu":"Portfolio dashboard")+" | Chau Phu Tran";
  for(const node of document.querySelectorAll("[data-t]"))node.textContent=t(node.dataset.t);
  byId("close").setAttribute("aria-label",t("close"));byId("metrics").setAttribute("aria-label",t("metrics"));document.querySelector(".nav").setAttribute("aria-label",t("pages"));
  byId("search").placeholder=t("placeholder");
  for(const b of document.querySelectorAll("[data-lang]"))b.setAttribute("aria-pressed",String(b.dataset.lang===state.lang));
  options("domain",Object.entries(domains).map(([id,d])=>[id,d[state.lang]]),"allDomains",state.domain);
  options("capability",Object.entries(skills).map(([id,s])=>[id,tr(s)]),"allSkills",state.skill);
  options("technology",allTech.map(n=>[n,n]),"allTech",state.tech);
}
const svgNS="http://www.w3.org/2000/svg";
function svgPart(tag,attrs,parent){
  const n=document.createElementNS(svgNS,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));parent.appendChild(n);return n;
}
const iconPaths={
  repos:"M3 7h7l2-3h9v15H3z",
  stack:"m12 3 9 5-9 5-9-5z M3 12l9 5 9-5 M3 16l9 5 9-5",
  demos:"M14 4h6v6 M20 4l-9 9 M10 6H4v14h14v-6"
};
function metric(key,value){
  const node=el("article","metric");node.append(el("span","metric-name",t(key)),el("strong","",value));
  const box=el("span","icon");box.setAttribute("aria-hidden","true");const svg=svgPart("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":1.6,"stroke-linejoin":"round","stroke-linecap":"round"},box);svgPart("path",{d:iconPaths[key]},svg);node.append(box);return node;
}
function drawCharts(rows){
  byId("metrics").replaceChildren(metric("repos",rows.length),metric("stack",new Set(rows.flatMap(p=>p.tech)).size),metric("demos",rows.filter(p=>p.demo).length));
  const counts=Object.keys(skills).map(k=>[k,rows.filter(p=>p.skills.includes(k)).length]).sort((a,b)=>b[1]-a[1]);
  const barRoot=byId("capChart");barRoot.replaceChildren();
  for(const [k,n] of counts){
    const b=el("button","bar-row");b.type="button";b.disabled=n===0&&state.skill!==k;b.setAttribute("aria-pressed",String(state.skill===k));
    const track=el("span","track");track.setAttribute("aria-hidden","true");const bar=el("i");bar.style.setProperty("--w",(rows.length?n/rows.length*100:0)+"%");track.append(bar);
    b.append(el("span","",tr(skills[k])),track,el("b","",n));b.onclick=()=>{adjust({skill:state.skill===k?"":k});restoreChartFocus("capChart","skill",k)};b.dataset.skill=k;barRoot.append(b);
  }
  const donut=byId("donut");donut.replaceChildren();const legend=byId("legend");legend.replaceChildren();
  const svg=svgPart("svg",{viewBox:"0 0 120 120","aria-hidden":"true"},donut);
  const stroke={cx:60,cy:60,r:48,fill:"none","stroke-width":16,pathLength:100};svgPart("circle",{...stroke,stroke:"#eaf0e9"},svg);
  let offset=0;const used=Object.keys(domains).filter(k=>rows.some(p=>p.domain===k)).length;
  for(const [k,d] of Object.entries(domains)){
    const n=rows.filter(p=>p.domain===k).length;const pct=rows.length?n/rows.length*100:0;
    if(pct){const length=used===1?100:Math.max(0,pct-1.3);svgPart("circle",{...stroke,stroke:d.color,"stroke-dasharray":length+" "+(100-length),"stroke-dashoffset":-offset},svg);offset+=pct}
    const b=el("button");b.type="button";b.dataset.domain=k;b.disabled=n===0&&state.domain!==k;b.setAttribute("aria-pressed",String(state.domain===k));
    const dot=el("i","dot");dot.style.setProperty("--color",d.color);b.append(dot,el("span","",d[state.lang]),el("b","",n));b.title=d[state.lang]+" · "+Math.round(pct)+"%";
    b.onclick=()=>{adjust({domain:state.domain===k?"":k});restoreChartFocus("legend","domain",k)};legend.append(b);
  }
  const label=el("div","donut-label");label.append(el("strong","",rows.length),el("span","",t(rows.length===1?"project":"projects")));donut.append(label);
}
function restoreChartFocus(id,key,value){byId(id).querySelector('[data-'+key+'="'+value+'"]')?.focus({preventScroll:true})}
function showProject(p,button){
  const dlg=byId("projectDialog");opener=button;byId("detailName").textContent=p.name;byId("detailSummary").textContent=tr(p.summary);byId("detailBody").textContent=tr(p.detail);
  byId("detailSkills").replaceChildren(...p.tech.map(s=>el("span","",s)));
  const href=p.repo ? "https://github.com/auster-vn/"+p.repo : null;
  const links=[];
  if(href) links.push([t("source"),href]);
  if(p.demo) links.push([t("live"),p.demo]);
  if(href && p.source) links.push([tr(p.sourceLabel)+" ↗",href+"/"+p.source]);
  byId("detailLinks").replaceChildren(...links.map(([name,url])=>{const a=el("a","",name);a.href=url;return a}));
  if(!dlg.open)dlg.showModal();byId("close").focus();
}
function renderRows(rows){
  const full=state.view==="projects";const shown=full?rows:rows.slice(0,3);
  byId("directoryHeading").textContent=t(full?"explorer":"featured");
  byId("directoryCount").textContent=state.lang==="vi"?"Hiển thị "+shown.length+" trong "+rows.length+" dự án phù hợp.":"Showing "+shown.length+" of "+rows.length+" matching "+(rows.length===1?"project.":"projects.");
  byId("viewAll").hidden=full;byId("searchWrap").hidden=!full;
  if(byId("search").value!==state.q)byId("search").value=state.q;
  const list=byId("projectList");list.replaceChildren();
  if(!shown.length){
    const empty=el("div","empty");const b=el("button","pill-link",t("clear"));b.onclick=reset;empty.append(el("p","",t("empty")),b);list.append(empty);return;
  }
  for(const p of shown){
    const b=el("button","project-row");b.type="button";b.dataset.project=p.id;b.setAttribute("aria-haspopup","dialog");
    const domain=el("span","project-domain");const dot=el("i","dot");dot.style.setProperty("--color",domains[p.domain].color);domain.append(dot,el("span","",domains[p.domain][state.lang]));
    const arrow=el("span","arrow","→");arrow.setAttribute("aria-hidden","true");b.append(el("strong","",p.name),domain,el("span","project-tech",p.tech.slice(0,3).join(" · ")),arrow);b.onclick=()=>showProject(p,b);list.append(b);
  }
}
let lastLanguage="";
function render(){
  if(lastLanguage!==state.lang){setLanguage();lastLanguage=state.lang}
  byId("domain").value=state.domain;byId("capability").value=state.skill;byId("technology").value=state.tech;byId("demo").checked=state.demo;
  byId("reset").disabled=!(state.domain||state.skill||state.tech||state.demo||state.q);
  document.body.dataset.page=state.view;byId("report").hidden=state.view==="background";byId("backgroundPage").hidden=state.view!=="background";byId("overviewPage").hidden=state.view!=="overview";
  for(const a of document.querySelectorAll("[data-view]")){a.href=syncedURL(a.dataset.view);if(a.closest("nav")&&a.dataset.view===state.view)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")}
  if(state.view!=="background"){const rows=selectRows(state);if(state.view==="overview")drawCharts(rows);renderRows(rows)}
}
for(const a of document.querySelectorAll("[data-view]"))a.addEventListener("click",e=>{if(e.button||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;e.preventDefault();adjust({view:a.dataset.view},true)});
for(const b of document.querySelectorAll("[data-lang]"))b.onclick=()=>{try{localStorage.setItem("cpt-dash-lang",b.dataset.lang)}catch{}adjust({lang:b.dataset.lang})};
for(const [id,key] of [["domain","domain"],["capability","skill"],["technology","tech"]])byId(id).onchange=e=>adjust({[key]:e.target.value});
byId("demo").onchange=e=>adjust({demo:e.target.checked});byId("reset").onclick=reset;byId("search").oninput=e=>adjust({q:e.target.value.slice(0,120)});
const dialog=byId("projectDialog");
byId("close").onclick=()=>dialog.close();
dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
dialog.addEventListener("close",()=>{if(opener?.isConnected)opener.focus({preventScroll:true});opener=null});
window.addEventListener("popstate",()=>{if(dialog.open)dialog.close();state=readState();render()});
render();

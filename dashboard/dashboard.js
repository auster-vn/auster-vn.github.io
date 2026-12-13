"use strict";
const {projects,domains,skills}=PORTFOLIO;
/** @template {string} K @param {K} id */
const byId=id=>document.getElementById(id);
const copy={
  skip:["Skip to report","Đến báo cáo"],overview:["Overview","Tổng quan"],explorer:["Project explorer","Danh mục dự án"],background:["Background","Hồ sơ"],
  discipline:["Data engineering & applied AI","Kỹ thuật dữ liệu & AI ứng dụng"],
  intro:["I built the salary model for JobRadar VN and the weather map for GeoWeather.","Tôi xây dựng mô hình ước tính lương cho JobRadar VN và bản đồ thời tiết cho GeoWeather."],
  filters:["Filters","Bộ lọc"],  domain:["Domain","Lĩnh vực"],capability:["Capability","Năng lực"],technology:["Technology","Công nghệ"],demosOnly:["With demo","Có demo"],reset:["Reset","Đặt lại"],
  allDomains:["All domains","Mọi lĩnh vực"],allSkills:["All capabilities","Mọi năng lực"],allTech:["All technologies","Mọi công nghệ"],
  coverage:["Projects by capability","Năng lực theo dự án"],
  coverageNote:["Select a column to filter by skill. Counts show projects using each skill.","Chọn kỹ năng để lọc. Mỗi số cho biết có bao nhiêu dự án dùng kỹ năng đó."],
  compare:["Compare projects","So sánh dự án"],firstProject:["First project","Dự án thứ nhất"],secondProject:["Second project","Dự án thứ hai"],
  sharedTools:["Shared technologies","Công nghệ dùng chung"],differentTools:["Unique to each project","Công nghệ riêng"],
  noTools:["None","Không có"],
  mix:["Projects by domain","Dự án theo lĩnh vực"],stack:["technologies","công nghệ"],demos:["demos","demo"],demo:["demo","demo"],
  projects:["projects","dự án"],project:["project","dự án"],column:["Project","Dự án"],details:["Details","Chi tiết"],
  search:["Search projects","Tìm dự án"],placeholder:["Name or technology…","Tên hoặc công nghệ…"],
  empty:["No projects match these filters.","Không có dự án khớp các bộ lọc."],clear:["Clear filters","Xóa bộ lọc"],
  experience:["Experience","Kinh nghiệm"],experienceNote:["Applied work in data engineering and machine learning.","Kinh nghiệm thực tế trong kỹ thuật dữ liệu và học máy."],
  ssDate:["Jun – Nov 2026","06 – 11/2026"],ssRole:["AI Intern","Thực tập sinh AI"],ssText:["Worked on computer vision for structural drawings, retrieval for engineering questions and containerized ML services.","Ứng dụng thị giác máy tính cho bản vẽ kết cấu, truy xuất thông tin kỹ thuật và đóng gói dịch vụ học máy."],
  dizDate:["Mar – Jun 2025","03 – 06/2025"],dizRole:["Data Engineer & AI Engineer Intern","Thực tập sinh kỹ thuật dữ liệu và AI"],dizText:["Prepared media datasets, automated ELT workflows and packaged model-serving APIs with FastAPI and Docker.","Chuẩn bị dữ liệu đa phương tiện, tự động hóa ELT và đóng gói API phục vụ mô hình với FastAPI và Docker."],
  education:["Education","Học vấn"],degree:["Mathematics & Computer Science","Toán & Khoa học máy tính"],school:["University of Science, Vietnam National University Ho Chi Minh City. Data science specialization with coursework in probability, statistics and machine learning.","Trường Đại học Khoa học Tự nhiên, ĐHQG TP.HCM. Chuyên ngành Khoa học dữ liệu, với các học phần xác suất, thống kê và học máy."],fullPortfolio:["Full portfolio","Portfolio đầy đủ"],
  footer:["Counts reflect the current selection.","Số liệu được tính theo bộ lọc hiện tại."],allRepos:["All repositories","Tất cả kho mã"],
  projectDetail:["Project detail","Chi tiết dự án"],source:["Source code","Mã nguồn"],live:["Open demo","Mở demo"],close:["Close","Đóng"],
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
  return {view,project:pick(p.get("project"),projects.map(p=>p.id)),lang:pick(p.get("lang"),["en","vi"],preferred),domain:pick(p.get("domain"),Object.keys(domains)),skill:pick(p.get("skill"),Object.keys(skills)),tech:pick(p.get("tech"),allTech),demo:p.get("demo")==="1",q:view==="projects"?(p.get("q")||"").trimStart().slice(0,120):""};
}
let state=readState();
let dialogOpener=null;
const tr=pair=>pair[state.lang==="vi"?1:0];
const t=key=>tr(copy[key]);
function syncedURL(view=state.view){
  const u=new URL(location.href);u.search="";u.hash="";
  if(view!=="overview")u.searchParams.set("view",view);
  u.searchParams.set("lang",state.lang);
  for(const key of ["domain","skill","tech"])if(state[key])u.searchParams.set(key,state[key]);
  if(state.demo)u.searchParams.set("demo","1");
  if(view==="overview" && state.project) u.searchParams.set("project",state.project);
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
  if (state.project && !selectRows(state).some(p => p.id === state.project)) state.project = "";
  refreshURL(push);render();
  if(prev!==state.view)window.scrollTo(0,0);
}
function reset(){adjust({domain:"",skill:"",tech:"",q:"",demo:false})}
function options(id,choices,first,value){
  const select=byId(id);
  if(!(select instanceof HTMLSelectElement))return;
  select.replaceChildren(new Option(t(first),""));
  for(const [k,label] of choices)select.add(new Option(label,k));
  select.value=value;
}
function setLanguage(){
  document.documentElement.lang=state.lang;
  document.title=(state.lang==="vi"?"Hồ sơ dữ liệu":"Portfolio dashboard")+" | Chau Phu Tran";
  for(const node of document.querySelectorAll("[data-t]"))node.textContent=t(node.dataset.t);
  byId("close").setAttribute("aria-label",t("close"));byId("metrics").setAttribute("aria-label",t("metrics"));document.querySelector(".nav").setAttribute("aria-label",t("pages"));
  byId("search").placeholder=t("placeholder");
  byId("exitPair").setAttribute("aria-label",t("close"));
  document.querySelector(".side").setAttribute("aria-label", t("projectDetail"));
  document.querySelector(".brand").setAttribute("aria-label", "Chau Phu Tran, " + t("overview"));
  byId("report").setAttribute("aria-label", t("metrics"));
  document.querySelector(".language").setAttribute("aria-label", tr(["Language","Ngôn ngữ"]));
  for(const b of document.querySelectorAll("[data-lang]"))b.setAttribute("aria-pressed",String(b.dataset.lang===state.lang));
  options("domain",Object.entries(domains).map(([id,d])=>[id,d[state.lang]]),"allDomains",state.domain);
  options("capability",Object.entries(skills).map(([id,s])=>[id,tr(s)]),"allSkills",state.skill);
  options("technology",allTech.map(n=>[n,n]),"allTech",state.tech);
}
const columns = [
  ["pipelines", "Pipelines", "Pipeline", "P"],
  ["analytics", "Analytics", "Phân tích", "A"],
  ["ml", "ML & search", "ML & tìm kiếm", "M"],
  ["serving", "Delivery", "Triển khai", "D"],
  ["streaming", "Streaming", "Sự kiện", "S"],
  ["spatial", "Spatial", "Không gian", "G"]
];
const narrow = matchMedia("(max-width: 980px)");

function metric(key, value) {
  const item = el("div", "metric");
  item.append(el("strong", "", value), el("span", "", t(key)));
  return item;
}

function renderMetrics(rows) {
  const demos = rows.filter(p => p.demo).length;
  byId("metrics").replaceChildren(
    metric(rows.length === 1 ? "project" : "projects", rows.length),
    metric("stack", new Set(rows.flatMap(p => p.tech)).size),
    metric(demos === 1 ? "demo" : "demos", demos)
  );
}
function filterButton(field, key, count, container) {
  const button = el("button");
  const active = state[field] === key;
  button.dataset[field] = key;
  button.setAttribute("aria-pressed", String(active));
  button.disabled = !count && !active;
  button.onclick = () => {
    adjust({[field]: active ? "" : key});
    container.querySelector('[data-' + field + '="' + key + '"]').focus({preventScroll:true});
  };
  return button;
}
function drawMix(rows) {
  const legend = byId("legend");
  legend.replaceChildren();
  const counts = Object.fromEntries(Object.keys(domains).map(key => [key, 0]));
  for (const p of rows) counts[p.domain]++;
  const maximum = Math.max(1, ...Object.values(counts));
  for (const [key, d] of Object.entries(domains)) {
    const count = counts[key];
    const button = filterButton("domain", key, count, legend);
    const track = el("span", "mini-track");
    track.setAttribute("aria-hidden", "true");
    const fill = el("i");
    const share = rows.length ? count / rows.length : 0;
    fill.style.width = (100 * count / maximum) + "%";
    track.append(fill);
    button.append(el("span", "", d[state.lang]), track, el("b", "", count));
    button.title = d[state.lang] + " (" + Math.round(share * 100) + "%)";
    legend.append(button);
  }
}

function evidence(result) {
  const chart = el("figure", "evidence");
  const scale = result.denominator || Math.max(...result.comparisons.map(item => item.value));
  chart.append(el("figcaption", "", tr(result.label)));
  for (const item of result.comparisons) {
    const line = el("div", "comparison");
    const bar = el("i");
    bar.style.width = (100 * item.value / scale) + "%";
    bar.setAttribute("aria-hidden", "true");
    const value = result.unit === "percent"
      ? item.value.toLocaleString(state.lang, {minimumFractionDigits: 2}) + "%"
      : item.value + " / " + result.denominator;
    line.append(el("span", "", tr(item.label)), el("b", "", value), bar);
    chart.append(line);
  }
  if(result.note) chart.append(el("p","evidence-note",tr(result.note)));
  return chart;
}

function projectLinks(project) {
  const links = el("div", "detail-links");
  function addLink(label, url) {
    const a = el("a", "", label);
    a.href = url;
    links.append(a);
  }
  if (project.demo) addLink(t("live"), project.demo);
  if (project.study) addLink(project.id==="zonecast"?tr(["Model evaluation","Đánh giá mô hình"]):tr(["Chicago study","Thí nghiệm Chicago"]),new URL(project.study,project.demo).href);
  if (project.paper) addLink(tr(["Paper (PDF)","Bài báo (PDF)"]),new URL(project.paper,project.demo).href);
  if (project.repo) {
    const repo = "https://github.com/auster-vn/" + project.repo;
    addLink(t("source"), repo);
    if (project.source) addLink(tr(project.sourceLabel), repo + "/" + project.source);
  }
  return links;
}
function tags(project) {
  return [el("span","tech-text",project.tech.join(", "))];
}
function describe(project) {
  const panel = byId("selection");
  panel.hidden = !project;
  if (!project) {
    panel.replaceChildren();
    return;
  }
  const stack = el("div", "tags");
  stack.append(...tags(project));
  panel.replaceChildren(
    el("p", "domain-label", domains[project.domain][state.lang]),
    el("h2", "", project.name),
    el("p", "summary", tr(project.summary)),
    ...(project.result ? [evidence(project.result)] : []),
    el("p", "detail", tr(project.detail)),
    stack, projectLinks(project)
  );
}
function emptyResults() {
  const empty = el("div", "empty");
  const clear = el("button", "pill-link", t("clear"));
  clear.onclick = () => {
    reset();
    (mobileFilters.matches && !filtersExpanded() ? byId("filterToggle") : byId("domain")).focus();
  };
  empty.append(el("p", "", t("empty")), clear);
  return empty;
}
function selectProject(project, button) {
  state.project = project.id;
  refreshURL();
  updateNavigation();
  for (const row of byId("matrixRows").querySelectorAll("button[data-project]")) {
    row.setAttribute("aria-pressed", String(row === button));
  }
  describe(project);
  if (narrow.matches) showProject(project, button);
}
function drawMatrix(rows) {
  const head = byId("capChart");
  const list = byId("matrixRows");
  head.replaceChildren(el("div", "column-title", t("column")));
  list.replaceChildren();
  const selected = rows.find(p => p.id === state.project) || rows[0];
  byId("compare").disabled = rows.length < 2;
  byId("compare").onclick = () => openPair(rows, selected);
  byId("selectionCount").textContent = rows.length + " / " + projects.length + " " + t("projects");
  describe(selected);
  for (const [key, en, vi, code] of columns) {
    const count = rows.filter(p => p.skills.includes(key)).length;
    const button = filterButton("skill", key, count, head);

    button.title = tr(skills[key]);
    button.setAttribute("aria-description", tr(skills[key]));
    const mark = el("i");

    mark.dataset.code = code;
    mark.setAttribute("aria-hidden", "true");
    button.append(mark, el("span", "", tr([en, vi])), el("b", "", count));
    head.append(button);
  }
  if (!rows.length) list.append(emptyResults());
  for (const p of rows) {
    const row = el("button", "matrix-row");
    row.dataset.project = p.id;
    row.setAttribute("aria-pressed", String(p === selected));
    if (narrow.matches) row.setAttribute("aria-haspopup", "dialog");
    row.setAttribute("aria-description", p.skills.map(k => tr(skills[k])).join(", "));
    row.append(el("span", "row-name", p.name));
    for (const [key, , , code] of columns) {
      const cell = el("i", p.skills.includes(key) ? "used" : "unused");

      cell.dataset.code = code;
      cell.setAttribute("aria-hidden", "true");
      cell.title = p.skills.includes(key) ? tr(skills[key]) : "";
      row.append(cell);
    }
    if (rows.length <= 4) {
      const summary = el("span", "row-summary", tr(p.summary));
      row.append(summary);
    }
    row.onclick = () => selectProject(p, row);
    row.onkeydown = event => {
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      event.preventDefault();
      const next = event.key === "ArrowDown" ? row.nextElementSibling : row.previousElementSibling;
      if (next) {
        next.focus();
        if (!narrow.matches) next.click();
      }
    };
    list.append(row);
  }
  drawMix(rows);
}
function openPair(rows, first) {
  const fields = [byId("leftProject"), byId("rightProject")];
  for (const field of fields) {
    field.replaceChildren(...rows.map(p => new Option(p.name, p.id)));
    field.onchange = updatePair;
  }
  fields[0].value = first.id;
  fields[1].value = rows.find(p => p !== first).id;
  updatePair();
  byId("pair").showModal();
}
function updatePair() {
  const fields = [byId("leftProject"), byId("rightProject")];
  const pair = fields.map(field => projects.find(p => p.id === field.value));
  fields.forEach((field,i) => {
    for (const option of field.options) option.disabled = option.value === pair[1-i].id;
  });
  const report = byId("pairReport");
  const overview = el("div","pair-fields");
  for (const p of pair) overview.append(el("p","",tr(p.summary)));
  const table = el("table","pair-table");
  const header = table.createTHead().insertRow();
  for (const label of [t("capability"),...pair.map(p=>p.name)]) {
    const th=el("th","",label);
    th.scope="col";
    header.append(th);
  }
  const body=table.createTBody();
  for (const [key] of columns) {
    if (!pair.some(p=>p.skills.includes(key))) continue;
    const row=body.insertRow();
    const heading=el("th","",tr(skills[key]));
    heading.scope="row";
    row.append(heading);
    for (const p of pair) {
      const cell=row.insertCell();
      const used=p.skills.includes(key);
      const marker=el("span",used?"used":"unused");

      cell.append(marker,el("span","sr-count",used?tr(["Yes","Có"]):tr(["No","Không"])));
    }
  }
  const shared=pair[0].tech.filter(tool=>pair[1].tech.includes(tool));
  const different=el("div","pair-fields");
  const links=el("div","pair-fields");
  for (const p of pair) {
    different.append(el("p","",p.tech.filter(x=>!shared.includes(x)).join(", ")||t("noTools")));
    const actions=projectLinks(p);
    actions.setAttribute("role","group");
    actions.setAttribute("aria-label",p.name);
    links.append(actions);
  }
  report.replaceChildren(overview,table,el("h3","",t("sharedTools")),el("p","",shared.join(", ")||t("noTools")),
    el("h3","",t("differentTools")),different,links);
}
byId("exitPair").onclick=()=>byId("pair").close();
function showProject(p, button) {
  const dlg = byId("projectDialog");
  dialogOpener = button;
  byId("detailName").textContent = p.name;
  byId("detailSummary").textContent = tr(p.summary);
  byId("detailBody").textContent = tr(p.detail);
  byId("detailResult").replaceChildren(...(p.result ? [evidence(p.result)] : []));
  byId("detailCapabilities").textContent = p.skills.map(key => tr(skills[key])).join(", ");
  byId("detailSkills").replaceChildren(...tags(p));
  byId("detailLinks").replaceChildren(...projectLinks(p).children);
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
  byId("close").focus({preventScroll:true});
}
function renderRows(rows) {
  const count = rows.length;
  byId("directoryCount").textContent = count + " " + t(count === 1 ? "project" : "projects");
  if (byId("search").value !== state.q) byId("search").value = state.q;
  const list = byId("projectList");
  list.replaceChildren();
  if (!rows.length) list.append(emptyResults());
  for (const p of rows) {
    const b = el("button", "project-row");
    b.dataset.project = p.id;
    b.setAttribute("aria-haspopup", "dialog");
    const desc = el("span", "project-copy");
    desc.append(el("strong", "", p.name), el("span", "", tr(p.summary)));
    const domain = el("span", "project-domain");
    domain.textContent=domains[p.domain][state.lang];
    b.append(desc, domain, el("span", "project-tech", p.tech.slice(0,3).join(", ")), el("span", "open-detail", t("details")));
    b.onclick = () => showProject(p, b);
    list.append(b);
  }
}
function updateNavigation() {
  for (const a of document.querySelectorAll("[data-view]")) {
    a.href = syncedURL(a.dataset.view).href;
    if (a.closest("nav") && a.dataset.view === state.view) a.setAttribute("aria-current","page");
    else a.removeAttribute("aria-current");
  }
}
const mobileFilters = matchMedia("(max-width: 760px)");
const filtersExpanded = () => byId("filterToggle").getAttribute("aria-expanded") === "true";
function expandFilters(open) {
  byId("filterToggle").setAttribute("aria-expanded",String(open));
  byId("filterFields").hidden = mobileFilters.matches && !open;
}
byId("filterToggle").onclick = () => expandFilters(!filtersExpanded());
mobileFilters.addEventListener("change", () => expandFilters(false));
expandFilters(false);
let lastLanguage="";
function render(){
  if(lastLanguage!==state.lang){setLanguage();lastLanguage=state.lang}
  byId("domain").value=state.domain;byId("capability").value=state.skill;byId("technology").value=state.tech;byId("demo").checked=state.demo;
  byId("reset").disabled=!(state.domain||state.skill||state.tech||state.demo||state.q);
  document.body.dataset.page=state.view;byId("report").hidden=state.view==="background";byId("backgroundPage").hidden=state.view!=="background";byId("overviewPage").hidden=state.view!=="overview";
  updateNavigation();
  const count = [state.skill, state.tech, state.domain].filter(Boolean).length;
  byId("filterCount").textContent = count ? String(count) : "";
  byId("filterCount").hidden = !count;
  byId("directory").hidden = state.view !== "projects";
  byId("metrics").hidden = state.view === "background";
  if (state.view !== "background") {
    const rows = selectRows(state);
    renderMetrics(rows);
    if (state.view === "overview") drawMatrix(rows);
    else renderRows(rows);
  }
}
for(const a of document.querySelectorAll("[data-view]"))a.addEventListener("click",e=>{if(e.button||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;e.preventDefault();adjust({view:a.dataset.view},true)});
for(const b of document.querySelectorAll("[data-lang]"))b.onclick=()=>{try{localStorage.setItem("cpt-dash-lang",b.dataset.lang)}catch{}adjust({lang:b.dataset.lang})};
for(const [id,key] of [["domain","domain"],["capability","skill"],["technology","tech"]]){
  const select=byId(id);
  if(select instanceof HTMLSelectElement)select.onchange=()=>adjust({[key]:select.value});
}
byId("demo").onchange=()=>adjust({demo:byId("demo").checked});
byId("reset").onclick=reset;
byId("search").oninput=()=>adjust({q:byId("search").value.slice(0,120)});
const dialog=byId("projectDialog");
byId("close").onclick=()=>dialog.close();
dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
dialog.addEventListener("close",()=>{if(dialogOpener?.isConnected)dialogOpener.focus({preventScroll:true});dialogOpener=null});
narrow.addEventListener("change", () => {
  if (state.view === "overview") drawMatrix(selectRows(state));
});
window.addEventListener("popstate",()=>{if(dialog.open)dialog.close();if(byId("pair").open)byId("pair").close();state=readState();render()});
render();
if (state.project && narrow.matches && state.view === "overview") {
  const target=byId("matrixRows").querySelector('[data-project="' + state.project + '"]');
  if(target instanceof HTMLButtonElement)target.click();
}

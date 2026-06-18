#!/usr/bin/env python3
"""Assemble les JSON de _data/ en une page HTML autonome (données inline, localStorage)."""
import json, glob, os, html

HERE = os.path.dirname(os.path.abspath(__file__))
items = []
for f in sorted(glob.glob(os.path.join(HERE, "_data", "*.json"))):
    items += json.load(open(f, encoding="utf-8"))["items"]

# id stable = chemin de fichier cible
for it in items:
    it["id"] = it["file"]

data_json = json.dumps(items, ensure_ascii=False)

TEMPLATE = r"""<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Epicube Gestion — Prompts d'assets (images &amp; audio)</title>
<style>
:root{
  --canvas:#0a0d3a; --surface:#1e2353; --surface2:#161a44; --primary:#5865f2;
  --amber:#f0c040; --green:#35ed7e; --muted:#9aa0d4; --hair:#2a2f63; --ink:#fff;
  --red:#ff6b6b;
}
*{box-sizing:border-box}
body{margin:0;font-family:Inter,system-ui,Segoe UI,Roboto,sans-serif;
  background:radial-gradient(1200px 700px at 15% -10%,rgba(88,101,242,.30),transparent 60%),
             radial-gradient(900px 600px at 95% 5%,rgba(240,192,64,.12),transparent 55%),var(--canvas);
  color:var(--ink);min-height:100vh}
header{position:sticky;top:0;z-index:20;backdrop-filter:blur(10px);
  background:rgba(10,13,58,.82);border-bottom:1px solid var(--hair);padding:14px 20px}
h1{margin:0;font-size:20px;font-weight:800;letter-spacing:.3px}
h1 .amber{color:var(--amber)} h1 .p{color:var(--primary)}
.sub{color:var(--muted);font-size:12.5px;margin-top:3px}
.bars{display:flex;gap:18px;align-items:center;margin-top:10px;flex-wrap:wrap}
.progwrap{flex:1;min-width:220px}
.progbar{height:10px;border-radius:6px;background:#0c1030;border:1px solid var(--hair);overflow:hidden}
.progfill{height:100%;width:0;background:linear-gradient(90deg,var(--green),var(--amber));transition:width .3s}
.progtxt{font-size:12px;color:var(--muted);margin-top:4px}
.controls{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:12px}
.tab{cursor:pointer;border:1px solid var(--hair);background:var(--surface2);color:var(--ink);
  padding:8px 16px;border-radius:11px;font-weight:700;font-size:13.5px;display:inline-flex;gap:7px;align-items:center}
.tab.active{background:var(--primary);border-color:var(--primary)}
.tab .n{background:rgba(255,255,255,.18);border-radius:8px;padding:1px 7px;font-size:11.5px}
input.search{flex:1;min-width:200px;background:var(--surface2);border:1px solid var(--hair);
  color:var(--ink);border-radius:11px;padding:9px 13px;font-size:13.5px}
select{background:var(--surface2);border:1px solid var(--hair);color:var(--ink);border-radius:11px;padding:9px 11px;font-size:13px}
.btn-ghost{cursor:pointer;background:transparent;border:1px solid var(--hair);color:var(--muted);
  border-radius:10px;padding:8px 12px;font-size:12.5px;font-weight:600}
.btn-ghost:hover{color:var(--ink);border-color:var(--primary)}
main{max-width:1080px;margin:0 auto;padding:20px}
.group{margin:26px 0 10px;font-size:13px;font-weight:800;letter-spacing:.6px;text-transform:uppercase;
  color:var(--amber);display:flex;align-items:center;gap:10px}
.group .gn{color:var(--muted);font-weight:600;font-size:12px;text-transform:none;letter-spacing:0}
.card{background:var(--surface);border:1px solid var(--hair);border-radius:16px;padding:14px 16px;margin:10px 0;
  display:grid;grid-template-columns:30px 1fr;gap:12px;align-items:start;transition:opacity .2s,border-color .2s}
.card.done{opacity:.5;border-color:var(--green)}
.card.done .name{text-decoration:line-through;text-decoration-color:var(--green)}
.chk{appearance:none;width:24px;height:24px;border-radius:7px;border:2px solid var(--hair);
  background:var(--surface2);cursor:pointer;position:relative;margin-top:2px}
.chk:checked{background:var(--green);border-color:var(--green)}
.chk:checked::after{content:"";position:absolute;left:7px;top:3px;width:6px;height:11px;
  border:solid #06210f;border-width:0 3px 3px 0;transform:rotate(45deg)}
.body{min-width:0}
.top{display:flex;justify-content:space-between;gap:10px;align-items:baseline;flex-wrap:wrap}
.name{font-weight:700;font-size:15px}
.badge{font-size:10.5px;color:var(--muted);border:1px solid var(--hair);border-radius:7px;padding:1px 7px}
.badge.tool{color:var(--amber);border-color:rgba(240,192,64,.4)}
.fileline{display:flex;align-items:center;gap:8px;margin:8px 0 6px;flex-wrap:wrap}
.file{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;color:var(--green);
  background:#0c1030;border:1px solid var(--hair);border-radius:8px;padding:4px 9px;word-break:break-all}
.fmt{font-size:11.5px;color:var(--muted)}
.prompt{position:relative;margin-top:4px}
.prompt pre{white-space:pre-wrap;word-break:break-word;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;
  font-size:12px;line-height:1.5;color:#dfe3ff;background:#0c1030;border:1px solid var(--hair);
  border-radius:11px;padding:12px 12px;margin:0;max-height:230px;overflow:auto}
.copy{cursor:pointer;border:1px solid var(--hair);background:var(--surface2);color:var(--ink);
  border-radius:9px;padding:5px 11px;font-size:12px;font-weight:700;display:inline-flex;gap:6px;align-items:center}
.copy:hover{border-color:var(--primary)}
.copy.ok{background:var(--green);border-color:var(--green);color:#06210f}
.copy-file{cursor:pointer;border:1px solid var(--hair);background:transparent;color:var(--muted);
  border-radius:8px;padding:4px 9px;font-size:11.5px;font-weight:600}
.copy-file:hover{color:var(--ink);border-color:var(--primary)}
.copy-file.ok{color:var(--green);border-color:var(--green)}
.prompt .copy{position:absolute;top:8px;right:8px}
.voxtag{margin-top:8px;font-size:11.5px;font-weight:700;display:inline-flex;gap:6px;align-items:center;
  border-radius:8px;padding:4px 10px;border:1px solid var(--hair)}
.voxtag.novox{color:var(--amber);border-color:rgba(240,192,64,.45);background:rgba(240,192,64,.08)}
.voxtag.wvox{color:#9fd4ff;border-color:#2a3f63;background:rgba(0,176,244,.08)}
.empty{color:var(--muted);text-align:center;padding:50px;font-size:14px}
.hidden{display:none}
footer{color:var(--muted);font-size:11.5px;text-align:center;padding:30px}
</style>
</head>
<body>
<header>
  <h1>⛏ <span class="amber">EPICUBE</span> <span class="p">GESTION</span> — Prompts d'assets</h1>
  <div class="sub">Images (ChatGPT / GPT-image) &amp; Audio (Suno). Coche au fur et à mesure — sauvegardé localement (localStorage), persiste après fermeture/refresh.</div>
  <div class="bars">
    <div class="progwrap">
      <div class="progbar"><div class="progfill" id="progfill"></div></div>
      <div class="progtxt" id="progtxt"></div>
    </div>
    <button class="btn-ghost" id="exportBtn">⬇ Exporter l'avancement</button>
    <button class="btn-ghost" id="importBtn">⬆ Importer</button>
    <input type="file" id="importFile" accept="application/json" class="hidden">
    <button class="btn-ghost" id="resetBtn">↺ Tout décocher</button>
  </div>
  <div class="controls">
    <div class="tab active" data-cat="image" id="tabImg">🖼 Images <span class="n" id="cntImg"></span></div>
    <div class="tab" data-cat="audio" id="tabAud">🎵 Audio <span class="n" id="cntAud"></span></div>
    <input class="search" id="search" placeholder="Rechercher (nom, fichier, prompt)…">
    <select id="groupSel"><option value="">Tous les groupes</option></select>
    <label style="font-size:12.5px;color:var(--muted);display:flex;gap:6px;align-items:center">
      <input type="checkbox" id="hideDone"> masquer les faits</label>
  </div>
</header>
<main id="main"></main>
<footer>Epicube Gestion · bible de direction artistique · page locale autonome — aucune donnée envoyée, tout reste sur ce PC.</footer>

<script>
const DATA = __DATA__;
const LS_KEY = "mt_prompts_done_v1";
let done = {};
try{ done = JSON.parse(localStorage.getItem(LS_KEY) || "{}"); }catch(e){ done = {}; }
function save(){ localStorage.setItem(LS_KEY, JSON.stringify(done)); }

let cat = "image";
const main = document.getElementById("main");
const search = document.getElementById("search");
const groupSel = document.getElementById("groupSel");
const hideDone = document.getElementById("hideDone");

document.getElementById("cntImg").textContent = DATA.filter(d=>d.category==="image").length;
document.getElementById("cntAud").textContent = DATA.filter(d=>d.category==="audio").length;

function fillGroups(){
  const groups = [...new Set(DATA.filter(d=>d.category===cat).map(d=>d.group))];
  groupSel.innerHTML = '<option value="">Tous les groupes</option>' +
    groups.map(g=>`<option value="${esc(g)}">${esc(g)}</option>`).join("");
}
function esc(s){ return (s||"").replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

function voiceTag(d){
  if((d.tool||"").toLowerCase()!=="suno") return "";   // SFX/WebAudio : pas de notion de voix
  const p=(d.prompt||"").toLowerCase();
  const noVox = p.includes("no vocals") || p.includes("instrumental");
  return noVox
    ? '<div class="voxtag novox">🎹 Sans voix — instrumental (Suno : toggle « Instrumental » sur ON)</div>'
    : '<div class="voxtag wvox">🎤 Avec voix (chant)</div>';
}

function copyText(text, btn, okLabel){
  const fall = ()=>{ const ta=document.createElement("textarea"); ta.value=text;
    ta.style.position="fixed"; ta.style.opacity="0"; document.body.appendChild(ta); ta.select();
    try{ document.execCommand("copy"); }catch(e){} document.body.removeChild(ta); };
  const ok = ()=>{ const old=btn.textContent; btn.textContent=okLabel||"✓ Copié"; btn.classList.add("ok");
    setTimeout(()=>{ btn.textContent=old; btn.classList.remove("ok"); },1100); };
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(ok,()=>{ fall(); ok(); });
  } else { fall(); ok(); }
}

function progress(){
  const list = DATA.filter(d=>d.category===cat);
  const n = list.filter(d=>done[d.id]).length;
  const pct = list.length? Math.round(n/list.length*100):0;
  document.getElementById("progfill").style.width = pct+"%";
  document.getElementById("progtxt").textContent =
    `${cat==="image"?"Images":"Audio"} : ${n} / ${list.length} faits (${pct}%)  ·  Total global : `+
    `${DATA.filter(d=>done[d.id]).length} / ${DATA.length}`;
}

function render(){
  fillGroups();
  const q = search.value.trim().toLowerCase();
  const g = groupSel.value;
  let list = DATA.filter(d=>d.category===cat);
  if(g) list = list.filter(d=>d.group===g);
  if(q) list = list.filter(d=> (d.name+" "+d.file+" "+d.prompt+" "+d.group).toLowerCase().includes(q));
  if(hideDone.checked) list = list.filter(d=>!done[d.id]);

  main.innerHTML = "";
  if(!list.length){ main.innerHTML = '<div class="empty">Aucun prompt ne correspond.</div>'; progress(); return; }

  let curGroup = null;
  for(const d of list){
    if(d.group !== curGroup){
      curGroup = d.group;
      const cnt = DATA.filter(x=>x.category===cat && x.group===curGroup);
      const dn = cnt.filter(x=>done[x.id]).length;
      const h = document.createElement("div");
      h.className="group";
      h.innerHTML = `${esc(curGroup)} <span class="gn">${dn}/${cnt.length}</span>`;
      main.appendChild(h);
    }
    main.appendChild(card(d));
  }
  progress();
}

function card(d){
  const el = document.createElement("div");
  el.className = "card" + (done[d.id]?" done":"");
  const chk = document.createElement("input");
  chk.type="checkbox"; chk.className="chk"; chk.checked=!!done[d.id];
  chk.addEventListener("change", ()=>{
    if(chk.checked) done[d.id]=1; else delete done[d.id];
    save(); el.classList.toggle("done",chk.checked);
    render();
  });
  const body = document.createElement("div");
  body.className="body";
  body.innerHTML =
    `<div class="top"><span class="name">${esc(d.name)}</span>`+
    `<span><span class="badge tool">${esc(d.tool||"")}</span> <span class="badge">${esc(d.group)}</span></span></div>`+
    `<div class="fileline"><span class="file">${esc(d.file)}</span>`+
    `<button class="copy-file">⧉ copier le nom</button>`+
    (d.format?`<span class="fmt">${esc(d.format)}</span>`:"")+`</div>`+
    `<div class="prompt"><button class="copy">⧉ copier le prompt</button><pre>${esc(d.prompt)}</pre></div>`+
    voiceTag(d);
  body.querySelector(".copy-file").addEventListener("click",e=>copyText(d.file,e.target,"✓ nom copié"));
  body.querySelector(".copy").addEventListener("click",e=>copyText(d.prompt,e.target,"✓ Copié"));
  el.appendChild(chk); el.appendChild(body);
  return el;
}

document.querySelectorAll(".tab").forEach(t=>t.addEventListener("click",()=>{
  document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));
  t.classList.add("active"); cat=t.dataset.cat; groupSel.value=""; render();
}));
search.addEventListener("input", render);
groupSel.addEventListener("change", render);
hideDone.addEventListener("change", render);
document.getElementById("resetBtn").addEventListener("click",()=>{
  if(confirm("Tout décocher ? (les prompts restent, seules les cases sont remises à zéro)")){ done={}; save(); render(); }
});
document.getElementById("exportBtn").addEventListener("click",()=>{
  const blob = new Blob([JSON.stringify({done,exported:new Date().toISOString()},null,2)],{type:"application/json"});
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob);
  a.download="mine-tycoon-avancement-prompts.json"; a.click();
});
document.getElementById("importBtn").addEventListener("click",()=>document.getElementById("importFile").click());
document.getElementById("importFile").addEventListener("change",e=>{
  const f=e.target.files[0]; if(!f) return;
  const r=new FileReader();
  r.onload=()=>{ try{ const j=JSON.parse(r.result); const d=j.done||j; let k=0;
    for(const id in d){ if(d[id]){ done[id]=1; k++; } } save(); render();
    alert(k+" prompts importés comme « faits »."); }
    catch(err){ alert("Fichier d'avancement invalide."); } };
  r.readAsText(f); e.target.value="";
});
render();
</script>
</body>
</html>"""

out = TEMPLATE.replace("__DATA__", data_json)
dest = os.path.join(HERE, "prompts.html")
open(dest, "w", encoding="utf-8").write(out)
print("écrit:", dest, "| items:", len(items), "| taille:", round(len(out)/1024), "Ko")

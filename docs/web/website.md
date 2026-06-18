# Public Website — `web/site`

The public marketing/info site for the Epicube Minecraft server. It is a
**single self-contained HTML file** with inline CSS and JS, served by a tiny Node
static server. Lives at `epicube.ch` / `www.epicube.ch`.

| File | Role |
|------|------|
| `web/site/index.html` (~95 KB) | The whole SPA: HTML + inline `<style>` + inline `<script>` (router, i18n, builders, auth) |
| `web/site/server.mjs` | Node `http` static server (port `8101`) |
| `web/site/tex/*.png` | Block/item textures shown in the Wiki page |

There is **no build step** — the file is shipped as-is.

---

## Single-file architecture

```
index.html
├── <head>: <style> ... </style>          (inline CSS, Discord-ish dark theme)
├── <header>: brand + nav (#links) + lang <select> + #authArea
├── <section class="page" data-page="home">       (hero, IP box, stats)
├── <section ... data-page="serveur">              (#featGrid, built from TR)
├── <section ... data-page="mods">                 (#modsGrid, built from TR)
├── <section ... data-page="wiki">                 (#wikiGrid, built from TR)
├── <section ... data-page="connexion">            (modpack + Modrinth steps)
├── <section ... data-page="mod">                  (#modDetail, dynamic mod page)
├── <footer> + <div class="overlay" id="overlay">  (login/register modal)
└── <script>
    ├── ICONS{}            inline Lucide-style SVG paths + svg()/fillIcons()
    ├── *_META structures  language-independent page structure
    ├── TR{}               translations (fr/en/de/es/it)
    ├── i18n engine        t(), applyI18n(), setLang()
    ├── builders           buildFeatures/buildMods/buildWiki + craft tooltips
    ├── router             hash router (render/renderModPage)
    └── auth               apicall() → gestion.epicube.ch/api, boot/logout
```

The presentation HTML uses **`data-i18n`** / **`data-i18n-ph`** attributes and
**builders** that re-render dynamic grids; both are re-run whenever the language
changes. Page sections are static `<section class="page" data-page="...">` blocks
toggled `.active` by the router.

---

## Pages & the hash router

Pages: `home`, `serveur`, `mods`, `wiki`, `connexion`, plus dynamic
`mod/<slug>` download pages (`index.html:223`–`:311`). The router is hash-based
(`render`, `:850`):

```js
const PAGES=["home","serveur","mods","wiki","connexion"];      // :831
function go(p){location.hash="#/"+p;}                          // :832
window.addEventListener('hashchange',render);                  // :861
```

`render()` parses `location.hash`, toggles the matching `.page` `.active`, syncs
the active nav link (mapping `mod` → the `mods` nav), and scrolls to top. When
the first segment is `mod`, it calls `renderModPage(seg[1])` (`:833`).

### Page content

* **home** — hero with the server badge, the IP box (`mc.epicube.ch` with a
  copy button, `copyIp`, `:892`), a "how to connect" CTA, a link to the
  **management app** (`https://gestion.epicube.ch`, `:231`), and a stats strip
  (version 26.1.2, Fabric, mod count, proximity voice).
* **serveur** — kicker/title/sub + a `#featGrid` of feature cards built from
  `TR[L].features` × `FEAT_META` (`buildFeatures`, `:790`).
* **mods** — the full mod list as a `#modsGrid` built from `TR[L].mods` ×
  `MOD_META` (`buildMods`, `:793`). Each card is tagged **server / both /
  client** (`SIDEICON`/`SIDELBL`, `:788`); external mods link to Modrinth
  (`MR = "https://modrinth.com/mod/"`), Epicube-made mods link to an internal
  `#/mod/<slug>` download page.
* **wiki** — a `#wikiGrid` of custom-block cards built from `TR[L].blocks` ×
  `BLOCK_META` (`buildWiki`, `:799`). Each card shows the block's **real
  texture** (from `/tex/`), description, function, and a **3×3 crafting grid**
  rendered from the recipe's item ids, with hover **tooltips** describing each
  ingredient (`showTip`/`moveTip`, `:811`; `ITEM_META`/`VANLABEL` mark vanilla
  vs mod items).
* **connexion** — the official **`Epicube.mrpack`** modpack download
  (1-click Modrinth import) plus an explainer of the Modrinth app and a 4-step
  join guide; the vanilla path is `mc.epicube.ch` (`:272`–`:307`).
* **mod/&lt;slug&gt;** (dynamic) — `renderModPage(slug)` (`:833`) looks the slug
  up in `MOD_DL` (`:392`: `aegis`, `cargo`, `echoes`, `revenant`), renders the
  mod's name/desc/badges/version/dependencies and a **direct `.jar` download**
  (`/mods/<file>`), or a `404` card for unknown slugs.

---

## The `TR` i18n object (5 languages)

`TR` (`index.html:410`) holds the entire site copy keyed by language:
`fr`, `en`, `de`, `es`, `it` (blocks at `:411`, `:491`, `:562`, `:633`, `:704`).
Each language block contains `meta`, `nav`, `auth`, `btn`, `hero`, `stats`,
`server`, `modsPage`, `modPage`, `wiki`, `connect`, `footer`, and the dynamic
arrays/maps `features[]`, `mods[]`, `blocks[]`, `items{}`. Many values contain
inline HTML (rendered via `innerHTML`).

The engine (`:768`):

```js
let L = localStorage.getItem('epi_lang') || <navigator.language 2-letter or 'fr'>;
function t(path){ /* dotted lookup in TR[L], fall back to TR.fr, else the key */ }   // :771
function applyI18n(){ /* fill [data-i18n] innerHTML + [data-i18n-ph] placeholders,
                         set <title>, meta description, <html lang> */ }              // :774
function setLang(l){ L=l; localStorage.setItem('epi_lang',l);
                     applyI18n(); buildFeatures(); buildMods(); buildWiki();
                     setMode(mode); renderAuth(); render(); }                          // :781
```

The language `<select id="langSel">` (`:215`) calls `setLang`. Language is
resolved as **localStorage `epi_lang` > `navigator.language` (2-letter) > `fr`**.

### Icons

Icons are inline Lucide-style SVG path strings in `ICONS{}` (`:338`). `svg(name)`
wraps a path in an `<svg class="ic">`; `fillIcons(root)` replaces every
`[data-ic]` element with the rendered SVG at init (`:364`–`:365`). Dynamic
builders embed `svg(...)` directly.

---

## `server.mjs` — the static server

A ~50-line Node `http` server on port `8101` (`server.mjs`). It serves only a
few things and routes everything else to the SPA:

| Request | Response |
|---------|----------|
| `GET /Epicube.mrpack` | the Modrinth modpack as a **forced download** (`application/x-modrinth-modpack+zip`, `Content-Disposition: attachment`) (`server.mjs:12`) |
| `GET /mods/*.jar` | an Epicube mod `.jar` as a forced download (`application/java-archive`), path-traversal guarded (`:24`) |
| `GET /tex/*` | texture assets (`image/png` etc.), cached 1 day, path-traversal guarded (`:36`) |
| anything else | `index.html` with `Cache-Control: no-cache` (SPA routing) (`:46`) |

`PORT` is configurable via env (default `8101`); it binds `0.0.0.0` behind the
Nginx proxy that terminates TLS for `epicube.ch`.

---

## Cross-subdomain auth to `gestion.epicube.ch`

The site has its **own login/register modal** but **no auth backend of its
own** — it talks to the management game's API:

```js
const API = "https://gestion.epicube.ch/api";                         // :334
async function apicall(path, body){
  const r = await fetch(API+path, { ...,
    credentials: 'include' });   // send/receive the .epicube.ch cookie     // :881
  ...
}
```

Flow:

* **boot()** (`:891`) calls `GET /api/state`; if a session exists the server
  returns the player and the navbar shows the logged-in state.
* **doAuth()** (`:883`) POSTs `/login` or `/register`; on success the server
  sets the shared `sid` cookie on `.epicube.ch` (see
  [README cross-subdomain auth](README.md#cross-subdomain-auth)), so the user is
  now also logged into the game.
* **renderAuth()** (`:864`) shows either the sign-in/register buttons or the
  user menu with **"Launch the management app"** (`launchApp`, `:873`, opens
  `https://gestion.epicube.ch`) and logout.
* **logout()** (`:890`) POSTs `/logout` (clears the shared cookie) and resets the
  UI.

Because the cookie is scoped to `.epicube.ch`, a login on the public site is
immediately valid on `gestion.epicube.ch` and vice-versa. The game server
explicitly allow-lists `epicube.ch`/`www.epicube.ch`/`gestion.epicube.ch` for
CORS-with-credentials (`server.js:383`).

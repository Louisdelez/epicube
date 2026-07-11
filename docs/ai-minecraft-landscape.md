# AI × Minecraft — état de l'art (build & agents)

Tour d'horizon de ce qui existe pour faire de l'IA + Minecraft (construction, agents, MCP, CLI,
schematics), et **comment notre approche se situe** par rapport à tout ça.

---

## 1. Agents IA "incarnés" (un bot joueur piloté par un LLM)

Le paradigme le plus répandu : un **bot Mineflayer** (un faux joueur en JS) que le LLM contrôle (il génère
du code/des actions). Le bot joue *dans* le monde (survie, déplacements, pose de blocs un par un).

| Projet | Quoi | Lien |
| --- | --- | --- |
| **Voyager** (NVIDIA, 2023) | GPT-4 écrit du JS Mineflayer, joue en autonomie, s'auto-débugge, apprend des "skills". La référence. | [blogs.nvidia.com](https://blogs.nvidia.com/blog/2023/10/04/ai-jim-fan/) |
| **Mindcraft** | Framework open-source d'agents LLM (BYO API key, prompts custom) — le plus "bidouillable". | github.com/kolbytn/mindcraft |
| **mc-agents** (jblemee) | Agents autonomes Claude/Gemini via Mineflayer. | [github](https://github.com/jblemee/mc-agents) |
| **Project Sid** (Altera, 2024) | **1000+ agents** autonomes → société émergente (économie, religion, "constitution"). Spectaculaire. | [vive.com](https://blog.vive.com/us/ai-world-building-in-minecraft-a-step-closer-to-westworld/) |
| Recherche : **MineDojo, MineRL, VPT/STEVE-1** (OpenAI), **Project Malmo** (Microsoft) | benchmarks/RL/pixels — la base académique. | minedojo.org |

➡️ Forces : présence en jeu, autonomie, "vie". Faiblesses pour **construire** : lent (un bloc à la fois),
contraint par la survie/inventaire, pas fait pour des grosses structures propres.

## 2. Serveurs MCP (un LLM comme Claude ⇄ Minecraft en langage naturel)

Le plus proche de *"Claude pilote Minecraft en conversation"*. Ils enveloppent Mineflayer dans le
**Model Context Protocol** → l'assistant appelle des outils (move, place, build, look…).

| Projet | Quoi | Lien |
| --- | --- | --- |
| **yuniko-software/minecraft-mcp-server** | Le plus adopté. Mineflayer + MCP : bouger, inventaire, poser, détecter entités, chat, état du jeu. | [github](https://github.com/yuniko-software/minecraft-mcp-server) |
| **MoLing-Minecraft** (gojue) | MCP "AI agent" orienté **construction + redstone + contrôle**. | [github](https://github.com/gojue/moling-minecraft) |
| **hibukki/minecraft-mcp-server** | autre implémentation MCP. | [glama](https://glama.ai/mcp/servers/hibukki/minecraft-mcp-server) |

➡️ Ça permettrait à un Claude de **contrôler un bot** sur ton serveur en parlant. Même paradigme "bot" que §1
(donc construction lente), mais **intégrable à un assistant**.

## 3. Générateurs de build par IA (texte → structure / schematic / datapack)

**Le plus proche de ce que NOUS faisons** : l'IA *génère la structure* (pas un bot), exportée en fichier à coller.

| Outil | Quoi | Format |
| --- | --- | --- |
| **BuilderGPT** (CyniaAI, open-source) | décris un bâtiment → le LLM sort un **.schem** ou un **.mcfunction**. | [github](https://github.com/CyniaAI/BuilderGPT) |
| **BlockGPT** (blockgpt.ai) | texte → build réel (block data), export **.schem / .litematic**. Outil web. | [blockgpt.ai](https://blockgpt.ai/) |
| **Kodari AI** | texte → **datapack** complet (recettes, loot, worldgen). Vanilla/Realms. | [kodari.ai](https://kodari.ai/blogs/minecraft-datapack-generator-ai) |
| **mk-pmb/minecraft-buildergpt** | générateur de structures open-source. | github |
| **GDMC** (Generative Design in Minecraft) | **compétition académique** de génération de villages/settlements — algorithmique/procédural (souvent sans LLM). | [wikipedia](https://en.wikipedia.org/wiki/Generative_Design_in_Minecraft) |

➡️ Forces : structures propres, instantanées, pas de contrainte survie. C'est notre famille — sauf qu'on
génère du **datapack `function` + commandes live** au lieu d'un .schem à importer.

## 4. La "boîte à outils" de build (pas de l'IA, mais les rails)

| Outil | Rôle |
| --- | --- |
| **WorldEdit** (installé) | commandes in-game (`//set`, `//sphere`, `//copy/paste`, brushes). Le standard. |
| **Axiom** | éditeur "façon logiciel 3D" (interface moderne, preview temps réel, **blueprints .bp**). L'outil pro des builders 2025. |
| **Litematica** | superpose un "fantôme" de schematic pour reconstruire à la main (format **.litematic**). |
| **Formats & conversion** | `.schem` (WorldEdit/Sponge), `.nbt` (structure vanilla, `/place template`), `.litematic`, `.bp` (Axiom). **SchemConvert** convertit entre tous. |

---

## 5. Où se situe NOTRE approche

Ce qu'on fait sur Epicube est un **hybride peu courant**, plutôt côté §3 mais poussé plus loin :

- **Pas de bot Mineflayer** : je ne joue pas en survie. Je pilote la **console live du serveur** (via `screen`)
  + des **datapacks `function`** + **WorldEdit**, avec les **droits admin** (fill/clone/setblock/displays,
  aucune limite d'inventaire, forceload). → bien plus puissant pour **construire** que les agents-bots.
- **Génération procédurale par code** (Python qui émet des milliers de commandes) + **block/text displays**
  pour la géométrie inclinée et les hologrammes.
- **Intégré à une vraie prod** : je build *sur le serveur live*, je vérifie via le **log** (lecture des
  retours de commandes), et je fais aussi tout le **reste** autour (mods Java, app web, i18n, déploiement,
  GitHub). C'est plus du **"IA = admin/dev-ops + moteur de build"** que du *"agent incarné"*.

**Est-ce que des gens font pareil ?** Oui pour des bouts :
- générer des builds par IA → **BuilderGPT / BlockGPT / Kodari** (mais via .schem/web, pas live-server).
- piloter Minecraft par un LLM → **MCP servers (yuniko, MoLing)** (mais via bot, en survie).
- agents autonomes → **Voyager / Project Sid**.

Mais la **combinaison exacte** (un assistant qui code des mods + une app web + i18n + déploie + build le
spawn par datapack/commande sur le serveur de prod, le tout en continu) est **rare** — c'est plus proche
d'un "AI software-engineer + game-master" que des démos d'agents Minecraft classiques.

---

## 6. Ce qu'on pourrait adopter (recommandations concrètes)

1. **Résoudre le "je ne vois pas le build"** ⭐ : monter un **MCP/Mineflayer** avec **`prismarine-viewer`**
   (rendu 3D du monde dans un canvas web). Un bot se connecte, je le téléporte, et **prismarine-viewer rend
   une vue que je peux screenshoter via CDP** → enfin un **retour visuel** de mes builds, sans toi en jeu.
   (Le bot sert juste de "caméra", pas à construire.)
2. **Axiom** pour TOI : si tu veux sculpter les bâtiments héros à la main avec une vraie UI moderne (mieux
   que WorldEdit pour le détail organique).
3. **BuilderGPT / BlockGPT** : pour générer vite des bâtiments isolés en `.schem`, que je place ensuite via
   WorldEdit — utile pour peupler les districts de la ville.
4. **`/place template` + structures `.nbt`** : pour des modules réutilisables (un même immeuble cloné).
5. **SchemConvert** : pont entre tous les formats si on mélange les outils.

**Ma reco pour la ville de spawn** : garder notre moteur **datapack procédural** pour la trame (routes,
plazas, lumière, structures répétées) + **WorldEdit/Axiom** (toi ou moi) pour le détail des landmarks, et
**brancher prismarine-viewer** pour que je puisse enfin **te montrer des rendus** au fil du build.

---

*Sources :* [yuniko MCP](https://github.com/yuniko-software/minecraft-mcp-server) ·
[MoLing](https://github.com/gojue/moling-minecraft) · [mc-agents](https://github.com/jblemee/mc-agents) ·
[Voyager/NVIDIA](https://blogs.nvidia.com/blog/2023/10/04/ai-jim-fan/) ·
[Project Sid/Altera](https://blog.vive.com/us/ai-world-building-in-minecraft-a-step-closer-to-westworld/) ·
[BuilderGPT](https://github.com/CyniaAI/BuilderGPT) · [BlockGPT](https://blockgpt.ai/) ·
[Kodari datapacks](https://kodari.ai/blogs/minecraft-datapack-generator-ai) ·
[GDMC](https://en.wikipedia.org/wiki/Generative_Design_in_Minecraft) ·
[Axiom](https://www.sportskeeda.com/minecraft/axiom-mod-minecraft-everything-need-know) ·
[Litematica](https://litematica.org/) · [SchemConvert](https://github.com/PiTheGuy/SchemConvert)

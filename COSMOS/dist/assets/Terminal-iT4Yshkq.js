import{r as n,j as i}from"./index-BMdgwHDY.js";const b=`
┌─────────────────────────────────────────────┐
│           CosmosOS Terminal v1.0            │
├─────────────────────────────────────────────┤
│  help       Show this help                  │
│  clear      Clear the terminal              │
│  about      About CosmosOS                  │
│  whoami     Current user info               │
│  version    OS version info                 │
│  projects   List OS projects                │
│  skills     Tech stack                      │
│  neofetch   System info with ASCII art      │
│                                             │
│  QuestIT Commands:                          │
│  quest          Show QuestIT info           │
│  quest tech     Tech team                   │
│  quest content  Content team                │
│  quest design   Design team                 │
│  quest events   Events team                 │
│  ls             List directory              │
│  date           Current date/time           │
│  echo [text]    Print text                  │
└─────────────────────────────────────────────┘`,k=`
        .@@@@@@@@.        cosmos@questit
       @@@@@@@@@@@@       ─────────────────────
      @@@@  @@  @@@@      OS:         CosmosOS v1.0
      @@@@@@@@@@@@@@      Shell:      CosmosShell 1.0
      @@  @@@@@@  @@      Resolution: ${window.screen.width}x${window.screen.height}
       @@@@@@@@@@@@       Theme:      Indigo Dark
        '@@@@@@@@'        Terminal:   CosmosTerminal
                          Engine:     React 18 + Vite 5
                          Styling:    Tailwind CSS v3
                          State:      Zustand
`,I=`
┌──────────────────────────────────────────┐
│              QuestIT                     │
│    Building the Future, One Quest        │
│            at a Time.                    │
├──────────────────────────────────────────┤
│  Run 'quest <team>' for team details     │
│  Teams: tech | content | design | events │
└──────────────────────────────────────────┘`,S={tech:`
  ⚙️  QuestIT Tech Team
  ─────────────────────────────────────────
  Building CosmosOS and other digital products.
  Stack: React, TypeScript, Vite, Tailwind CSS
  Focus: Web Apps, OS interfaces, tooling
  `,content:`
  ✍️  QuestIT Content Team
  ─────────────────────────────────────────
  Creating blogs, docs, tutorials & media.
  Focus: Technical writing, video content,
         social media, knowledge sharing
  `,design:`
  🎨  QuestIT Design Team
  ─────────────────────────────────────────
  Crafting beautiful interfaces and brands.
  Tools: Figma, Illustrator, After Effects
  Focus: UI/UX, branding, motion graphics
  `,events:`
  🎉  QuestIT Events Team
  ─────────────────────────────────────────
  Organizing hackathons, workshops & talks.
  Focus: Community events, competitions,
         tech meets, speaker sessions
  `},O={help:()=>[{text:b,type:"ascii"}],clear:()=>[],about:()=>[{text:`CosmosOS v1.0 — A fully web-based desktop operating system.
Built with React 18, TypeScript, Vite 5, Tailwind CSS, Zustand & Framer Motion.
Developed by QuestIT. Open source and extensible.`,type:"output"}],whoami:()=>[{text:`User:     cosmos
Role:     System Administrator
Shell:    CosmosShell 1.0
Home:     /home/cosmos
Groups:   admin, users, developers`,type:"output"}],version:()=>[{text:`CosmosOS v1.0.0
Build:    2026.08
Engine:   React 18.3 + Vite 5
Runtime:  Browser (Chromium/WebKit/Gecko)
Arch:     Web (WASM-compatible)`,type:"output"}],projects:()=>[{text:`CosmosOS Projects:
  ├── shell/          Desktop shell & window manager
  ├── apps/           Built-in applications
  │   ├── FileExplorer.tsx
  │   ├── Notes.tsx
  │   ├── Calculator.tsx
  │   ├── Browser.tsx
  │   └── MusicApp.tsx
  ├── stores/         Global state (Zustand)
  ├── components/     Widgets & UI primitives
  └── docs/           Milestones & review`,type:"ascii"}],skills:()=>[{text:`Tech Stack:
  Frontend:   React 18, TypeScript, Vite 5
  Styling:    Tailwind CSS v3, Framer Motion
  State:      Zustand
  Icons:      Lucide React
  Audio:      Web Audio API (HTML5)
  Storage:    localStorage, URL.createObjectURL
  Deploy:     Vite build → Static hosting`,type:"output"}],neofetch:()=>[{text:k,type:"ascii"}],quest:a=>{var c;const s=(c=a[0])==null?void 0:c.toLowerCase();return s&&s in S?[{text:S[s],type:"output"}]:[{text:I,type:"ascii"}]},ls:()=>[{text:`Desktop/   Documents/   Downloads/   Music/   Pictures/
Trash/     Applications/   System/`,type:"output"}],date:()=>[{text:new Date().toString(),type:"output"}],echo:a=>[{text:a.join(" "),type:"output"}]},A=[{text:"╔════════════════════════════════════════╗",type:"ascii"},{text:"║     Welcome to CosmosOS Terminal       ║",type:"ascii"},{text:'║     Type  "help"  to get started       ║',type:"ascii"},{text:"╚════════════════════════════════════════╝",type:"ascii"}],R=()=>{const[a,s]=n.useState(A),[c,r]=n.useState(""),[l,g]=n.useState([]),[p,u]=n.useState(-1),m=n.useRef(null),d=n.useRef(null);n.useEffect(()=>{var e;(e=m.current)==null||e.scrollIntoView({behavior:"smooth"})},[a]);const T=()=>{const e=c.trim();if(!e){s(o=>[...o,{text:"cosmos@system:~$ ",type:"input"}]),r("");return}const[t,...h]=e.toLowerCase().split(/\s+/),x={text:`cosmos@system:~$ ${e}`,type:"input"};if(g(o=>[e,...o].slice(0,50)),u(-1),t==="clear"){s([]),r("");return}const f=t==="quest"?"quest":t,y=O[f];if(y){const o=y(h);s(v=>[...v,x,...o])}else s(o=>[...o,x,{text:`command not found: ${t}
Type "help" for available commands.`,type:"error"}]);r("")},w=e=>{if(e.key==="Enter"){T();return}if(e.key==="ArrowUp"){e.preventDefault();const t=Math.min(p+1,l.length-1);u(t),r(l[t]??"")}if(e.key==="ArrowDown"){e.preventDefault();const t=Math.max(p-1,-1);u(t),r(t===-1?"":l[t])}},C=e=>{switch(e){case"input":return"text-green-300";case"error":return"text-red-400";case"ascii":return"text-cyan-400";default:return"text-green-500"}};return i.jsxs("div",{className:"flex-1 bg-[#0d1117] text-green-400 font-mono text-sm flex flex-col overflow-hidden",onClick:()=>{var e;return(e=d.current)==null?void 0:e.focus()},children:[i.jsxs("div",{className:"flex-1 overflow-y-auto p-4 space-y-0.5",children:[a.map((e,t)=>i.jsx("pre",{className:`whitespace-pre-wrap leading-relaxed text-sm ${C(e.type)}`,children:e.text},t)),i.jsx("div",{ref:m})]}),i.jsxs("div",{className:"flex items-center gap-2 border-t border-green-900/50 bg-black/30 px-4 py-2.5",children:[i.jsx("span",{className:"text-green-600 flex-shrink-0",children:"cosmos@system:~$"}),i.jsx("input",{ref:d,autoFocus:!0,value:c,onChange:e=>r(e.target.value),onKeyDown:w,className:"flex-1 bg-transparent outline-none text-green-300 caret-green-400 min-w-0",placeholder:"type a command...",spellCheck:!1,autoComplete:"off"})]})]})};export{R as Terminal};

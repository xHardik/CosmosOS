import React, { useState, useRef, useEffect } from 'react';

interface Line {
  text: string;
  type: 'input' | 'output' | 'error' | 'info' | 'ascii';
}

// ── Command registry ──────────────────────────────────────────────────────────
const HELP_TEXT = `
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
│  Hardik Commands:                           │
│  hardik         Show Creator info           │
│  hardik tech    Hardik Core System          │
│  hardik content Hardik Design               │
│  hardik design  Hardik UI/UX                │
│  hardik events  Hardik Dev Team             │
│  ls             List directory              │
│  date           Current date/time           │
│  echo [text]    Print text                  │
└─────────────────────────────────────────────┘`;

const NEOFETCH_ART = `
        .@@@@@@@@.        cosmos@hardik
       @@@@@@@@@@@@       ─────────────────────
      @@@@  @@  @@@@      OS:         CosmosOS v1.0
      @@@@@@@@@@@@@@      Shell:      CosmosShell 1.0
      @@  @@@@@@  @@      Resolution: ${window.screen.width}x${window.screen.height}
       @@@@@@@@@@@@       Theme:      Indigo Dark
        '@@@@@@@@'        Terminal:   CosmosTerminal
                          Engine:     React 18 + Vite 5
                          Styling:    Tailwind CSS v3
                          State:      Zustand
`;

const QUEST_INFO = `
┌──────────────────────────────────────────┐
│              Hardik                      │
│    Building the Future, One Quest        │
│            at a Time.                    │
├──────────────────────────────────────────┤
│  Run 'hardik <team>' for team details    │
│  Teams: tech | content | design | events │
└──────────────────────────────────────────┘`;

const TEAMS: Record<string, string> = {
  tech: `
  ⚙️  QuestIT Tech Team
  ─────────────────────────────────────────
  Building CosmosOS and other digital products.
  Stack: React, TypeScript, Vite, Tailwind CSS
  Focus: Web Apps, OS interfaces, tooling
  `,
  content: `
  ✍️  QuestIT Content Team
  ─────────────────────────────────────────
  Creating blogs, docs, tutorials & media.
  Focus: Technical writing, video content,
         social media, knowledge sharing
  `,
  design: `
  🎨  QuestIT Design Team
  ─────────────────────────────────────────
  Crafting beautiful interfaces and brands.
  Tools: Figma, Illustrator, After Effects
  Focus: UI/UX, branding, motion graphics
  `,
  events: `
  🎉  QuestIT Events Team
  ─────────────────────────────────────────
  Organizing hackathons, workshops & talks.
  Focus: Community events, competitions,
         tech meets, speaker sessions
  `,
};

const COMMANDS: Record<string, (args: string[]) => Line[]> = {
  help: () => [{ text: HELP_TEXT, type: 'ascii' }],

  clear: () => [], // handled separately

  about: () => [{
    text: `CosmosOS v1.0 — A fully web-based desktop operating system.
Built with React 18, TypeScript, Vite 5, Tailwind CSS, Zustand & Framer Motion.
Developed by Hardik. Open source and extensible.`,
    type: 'output'
  }],

  whoami: () => [{
    text: `User:     cosmos
Role:     System Administrator
Shell:    CosmosShell 1.0
Home:     /home/cosmos
Groups:   admin, users, developers`,
    type: 'output'
  }],

  version: () => [{
    text: `CosmosOS v1.0.0
Build:    2026.08
Engine:   React 18.3 + Vite 5
Runtime:  Browser (Chromium/WebKit/Gecko)
Arch:     Web (WASM-compatible)`,
    type: 'output'
  }],

  projects: () => [{
    text: `CosmosOS Projects:
  ├── shell/          Desktop shell & window manager
  ├── apps/           Built-in applications
  │   ├── FileExplorer.tsx
  │   ├── Notes.tsx
  │   ├── Calculator.tsx
  │   ├── Browser.tsx
  │   └── MusicApp.tsx
  ├── stores/         Global state (Zustand)
  ├── components/     Widgets & UI primitives
  └── docs/           Milestones & review`,
    type: 'ascii'
  }],

  skills: () => [{
    text: `Tech Stack:
  Frontend:   React 18, TypeScript, Vite 5
  Styling:    Tailwind CSS v3, Framer Motion
  State:      Zustand
  Icons:      Lucide React
  Audio:      Web Audio API (HTML5)
  Storage:    localStorage, URL.createObjectURL
  Deploy:     Vite build → Static hosting`,
    type: 'output'
  }],

  neofetch: () => [{ text: NEOFETCH_ART, type: 'ascii' }],

  hardik: (args) => {
    const sub = args[0]?.toLowerCase();
    if (sub && sub in TEAMS) {
      return [{ text: TEAMS[sub], type: 'output' }];
    }
    return [{ text: QUEST_INFO, type: 'ascii' }];
  },

  ls: () => [{
    text: `Desktop/   Documents/   Downloads/   Music/   Pictures/
Trash/     Applications/   System/`,
    type: 'output'
  }],

  date: () => [{ text: new Date().toString(), type: 'output' }],

  echo: (args) => [{ text: args.join(' '), type: 'output' }],
};

const WELCOME: Line[] = [
  { text: '╔════════════════════════════════════════╗', type: 'ascii' },
  { text: '║     Welcome to CosmosOS Terminal       ║', type: 'ascii' },
  { text: '║     Type  "help"  to get started       ║', type: 'ascii' },
  { text: '╚════════════════════════════════════════╝', type: 'ascii' },
];

export const Terminal: React.FC = () => {
  const [lines, setLines] = useState<Line[]>(WELCOME);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const submit = () => {
    const raw = input.trim();
    if (!raw) { setLines(l => [...l, { text: 'cosmos@system:~$ ', type: 'input' }]); setInput(''); return; }

    const [cmd, ...args] = raw.toLowerCase().split(/\s+/);
    const echoLine: Line = { text: `cosmos@system:~$ ${raw}`, type: 'input' };

    setHistory(h => [raw, ...h].slice(0, 50));
    setHistIdx(-1);

    if (cmd === 'clear') { setLines([]); setInput(''); return; }

    // Handle "hardik <team>" as a two-word command
    const fullCmd = cmd === 'hardik' ? 'hardik' : cmd;
    const handler = COMMANDS[fullCmd];

    if (handler) {
      const resultLines = handler(fullCmd === 'hardik' ? args : args);
      setLines(l => [...l, echoLine, ...resultLines]);
    } else {
      setLines(l => [
        ...l,
        echoLine,
        { text: `command not found: ${cmd}\nType "help" for available commands.`, type: 'error' }
      ]);
    }
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') { submit(); return; }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const next = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(next);
      setInput(history[next] ?? '');
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = Math.max(histIdx - 1, -1);
      setHistIdx(next);
      setInput(next === -1 ? '' : history[next]);
    }
  };

  const lineColor = (type: Line['type']) => {
    switch (type) {
      case 'input': return 'text-green-300';
      case 'error': return 'text-red-400';
      case 'ascii': return 'text-cyan-400';
      default:      return 'text-green-500';
    }
  };

  return (
    <div
      className="flex-1 bg-[#0d1117] text-green-400 font-mono text-sm flex flex-col overflow-hidden"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex-1 overflow-y-auto p-4 space-y-0.5">
        {lines.map((l, i) => (
          <pre key={i} className={`whitespace-pre-wrap leading-relaxed text-sm ${lineColor(l.type)}`}>
            {l.text}
          </pre>
        ))}
        <div ref={bottomRef} />
      </div>
      <div className="flex items-center gap-2 border-t border-green-900/50 bg-black/30 px-4 py-2.5">
        <span className="text-green-600 flex-shrink-0">cosmos@system:~$</span>
        <input
          ref={inputRef}
          autoFocus
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent outline-none text-green-300 caret-green-400 min-w-0"
          placeholder="type a command..."
          spellCheck={false}
          autoComplete="off"
        />
      </div>
    </div>
  );
};

#!/bin/bash

set -e

mkdir -p frontend/src

cat > frontend/package.json <<'EOF'
{
  "name": "campusflow-frontend",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "lucide-react": "^0.468.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.4",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.16",
    "typescript": "^5.7.2",
    "vite": "^6.0.5"
  }
}
EOF

cat > frontend/index.html <<'EOF'
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#f8fafc" />
    <title>CampusFlow — Your Academic Workspace</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
EOF

cat > frontend/vite.config.ts <<'EOF'
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173
  }
});
EOF

cat > frontend/tsconfig.json <<'EOF'
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "Bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true
  },
  "include": ["src"]
}
EOF

cat > frontend/tailwind.config.js <<'EOF'
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"]
      },
      colors: {
        brand: {
          50: "#eef2ff",
          100: "#e0e7ff",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca"
        }
      },
      boxShadow: {
        soft: "0 12px 40px rgba(15, 23, 42, 0.06)"
      }
    }
  },
  plugins: []
};
EOF

cat > frontend/postcss.config.js <<'EOF'
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {}
  }
};
EOF

cat > frontend/src/main.tsx <<'EOF'
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
EOF

cat > frontend/src/index.css <<'EOF'
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  font-family: 'DM Sans', sans-serif;
  color: #172033;
  background: #f8fafc;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
}

body {
  margin: 0;
  min-width: 320px;
}

* {
  box-sizing: border-box;
}

button, input {
  font: inherit;
}

button {
  cursor: pointer;
}

.heading-font {
  font-family: 'Manrope', sans-serif;
}

.glass {
  background: rgba(255,255,255,.8);
  backdrop-filter: blur(18px);
}

.gradient-text {
  background: linear-gradient(110deg, #4f46e5, #8b5cf6, #0ea5e9);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.grid-bg {
  background-image: radial-gradient(#c7d2fe 1px, transparent 1px);
  background-size: 22px 22px;
}

::-webkit-scrollbar {
  width: 7px;
}

::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 10px;
}
EOF

cat > frontend/src/App.tsx <<'EOF'
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  GraduationCap,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  Menu,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Wallet,
  X
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

type Page = "landing" | "signin" | "dashboard" | "calendar" | "wallet";

function App() {
  const [page, setPage] = useState<Page>("landing");
  const [token, setToken] = useState(localStorage.getItem("campusflow_token") || "");
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    if (token && page === "landing") setPage("dashboard");
  }, [token, page]);

  function logout() {
    localStorage.removeItem("campusflow_token");
    setToken("");
    setPage("landing");
  }

  if (page === "landing") {
    return <Landing onSignin={() => setPage("signin")} onStart={() => setPage("signin")} />;
  }

  if (page === "signin") {
    return <SignIn onBack={() => setPage("landing")} onSuccess={(t) => {
      localStorage.setItem("campusflow_token", t);
      setToken(t);
      setPage("dashboard");
    }} />;
  }

  return (
    <AppShell
      page={page}
      setPage={setPage}
      logout={logout}
      mobileMenu={mobileMenu}
      setMobileMenu={setMobileMenu}
    />
  );
}

function Landing({ onSignin, onStart }: { onSignin: () => void; onStart: () => void }) {
  return (
    <div className="min-h-screen overflow-hidden bg-[#f8fafc]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Logo />
        <div className="hidden items-center gap-8 text-sm font-medium text-slate-500 md:flex">
          <a href="#features" className="hover:text-indigo-600">Features</a>
          <a href="#workflow" className="hover:text-indigo-600">How it works</a>
          <a href="#about" className="hover:text-indigo-600">About</a>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={onSignin} className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-white">
            Sign in
          </button>
          <button onClick={onStart} className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700">
            Get started <ArrowRight className="ml-2 inline h-4 w-4" />
          </button>
        </div>
      </nav>

      <section className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 pb-24 pt-16 lg:grid-cols-2 lg:pt-24">
        <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-indigo-100 blur-3xl opacity-70" />
        <div className="relative">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 text-xs font-semibold text-indigo-600 shadow-sm">
            <Sparkles className="h-4 w-4" /> Your campus, beautifully organized
          </div>
          <h1 className="heading-font max-w-2xl text-5xl font-extrabold leading-[1.12] tracking-tight text-slate-900 md:text-6xl">
            Make your student life <span className="gradient-text">flow.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-500">
            One calm, connected space for your academic calendar, courses and campus essentials. Spend less time organizing and more time learning.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <button onClick={onStart} className="rounded-2xl bg-indigo-600 px-7 py-4 font-semibold text-white shadow-xl shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700">
              Explore your workspace <ArrowRight className="ml-2 inline h-5 w-5" />
            </button>
            <button onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })} className="rounded-2xl border border-slate-200 bg-white px-7 py-4 font-semibold text-slate-700 hover:border-indigo-200">
              See what's inside
            </button>
          </div>
          <div className="mt-10 flex items-center gap-5 text-sm text-slate-500">
            <div className="flex -space-x-2">
              {["A", "S", "R", "M"].map((v, i) => <div key={v} className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-xs font-bold text-white ${["bg-indigo-500", "bg-sky-500", "bg-violet-500", "bg-emerald-500"][i]}`}>{v}</div>)}
            </div>
            <span><strong className="text-slate-800">Built for students.</strong> Designed for focus.</span>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-violet-100 blur-3xl" />
          <div className="relative rotate-1 rounded-[2rem] border border-white bg-white p-4 shadow-2xl shadow-indigo-100">
            <div className="rounded-[1.5rem] bg-slate-50 p-6">
              <div className="flex items-center justify-between">
                <div><p className="text-xs font-semibold uppercase tracking-widest text-slate-400">Monday, December 22</p><h3 className="heading-font mt-2 text-2xl font-bold">Good morning, Alex ✨</h3></div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600"><GraduationCap /></div>
              </div>
              <div className="mt-7 grid grid-cols-3 gap-3">
                <MiniStat icon={<CalendarDays />} label="Classes" value="04" color="indigo" />
                <MiniStat icon={<Clock3 />} label="Study time" value="3.5h" color="sky" />
                <MiniStat icon={<Check />} label="Tasks done" value="08" color="emerald" />
              </div>
              <div className="mt-6 rounded-2xl border border-slate-100 bg-white p-5">
                <div className="flex items-center justify-between"><h4 className="font-bold">Your schedule</h4><span className="text-xs font-semibold text-indigo-600">View calendar ↗</span></div>
                <div className="mt-5 space-y-4">
                  <ScheduleItem time="09:00 AM" title="Software Engineering" room="Room 204 · Lecture" color="bg-indigo-500" />
                  <ScheduleItem time="11:30 AM" title="Database Systems" room="Lab 3 · Practical" color="bg-sky-500" />
                  <ScheduleItem time="02:00 PM" title="Economics for Engineers" room="Room 108 · Lecture" color="bg-violet-500" />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-3 rounded-2xl bg-indigo-600 p-4 text-white">
                <div className="rounded-xl bg-white/15 p-2"><Sparkles /></div>
                <div><p className="text-sm font-semibold">You're right on track!</p><p className="mt-1 text-xs text-indigo-100">Keep your week organized and focused.</p></div>
              </div>
            </div>
          </div>
          <div className="absolute -left-8 bottom-12 rounded-2xl border border-white bg-white p-4 shadow-xl">
            <div className="flex items-center gap-3"><div className="rounded-xl bg-emerald-100 p-2 text-emerald-600"><ShieldCheck /></div><div><p className="text-xs text-slate-400">Your workspace</p><p className="text-sm font-bold">Everything connected</p></div></div>
          </div>
        </div>
      </section>

      <section id="features" className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">One workspace. More clarity.</p>
            <h2 className="heading-font mt-4 text-4xl font-extrabold tracking-tight text-slate-900">The essentials, all in one place.</h2>
            <p className="mt-4 text-slate-500">A simple, thoughtful way to keep your academic life in sync.</p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            <Feature icon={<CalendarDays />} title="Your Notion calendar" text="Bring your academic schedule into a clear calendar view. Know what's coming and plan your week with confidence." color="indigo" />
            <Feature icon={<Wallet />} title="Course wallet" text="Keep your course access and academic resources organized in one convenient place." color="sky" />
            <Feature icon={<LayoutDashboard />} title="A focused dashboard" text="Start each day with the important things: classes, deadlines and a little more peace of mind." color="violet" />
          </div>
        </div>
      </section>

      <section id="workflow" className="px-6 py-24">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-slate-900 px-8 py-16 text-center md:px-16">
          <div className="mx-auto max-w-2xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500 text-white"><Sparkles /></div>
            <h2 className="heading-font mt-6 text-4xl font-extrabold text-white">Ready for a more organized semester?</h2>
            <p className="mt-4 text-slate-400">Your academic life deserves a workspace that works as hard as you do.</p>
            <button onClick={onStart} className="mt-8 rounded-2xl bg-white px-7 py-4 font-bold text-indigo-700 transition hover:bg-indigo-50">Open CampusFlow <ArrowRight className="ml-2 inline h-5 w-5" /></button>
          </div>
        </div>
      </section>

      <footer id="about" className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 px-6 py-8 md:flex-row">
        <Logo /><p className="text-sm text-slate-400">Made for students, with focus in mind. © 2026 CampusFlow</p>
      </footer>
    </div>
  );
}

function SignIn({ onBack, onSuccess }: { onBack: () => void; onSuccess: (token: string) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${API_URL}/signin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || data.error || "Unable to sign in");
      if (!data.token) throw new Error("Backend response did not contain a token");
      onSuccess(data.token);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-indigo-700 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute inset-0 grid-bg opacity-10" />
        <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-violet-400 blur-3xl opacity-40" />
        <div className="relative"><Logo light /></div>
        <div className="relative max-w-lg">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15"><GraduationCap size={30} /></div>
          <h1 className="heading-font text-5xl font-extrabold leading-tight">Your next chapter starts with <span className="text-indigo-200">clarity.</span></h1>
          <p className="mt-6 text-lg leading-8 text-indigo-100">Your classes, calendar and campus essentials. All connected, all in one place.</p>
        </div>
        <p className="relative text-sm text-indigo-200">CampusFlow · Your academic workspace</p>
      </div>
      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="mb-10 lg:hidden"><Logo /></div>
          <button onClick={onBack} className="mb-8 flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-indigo-600"><ChevronLeft size={16} /> Back to home</button>
          <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">Welcome back</p>
          <h2 className="heading-font mt-3 text-4xl font-extrabold tracking-tight text-slate-900">Sign in to CampusFlow</h2>
          <p className="mt-3 text-slate-500">Pick up right where you left off.</p>
          <form onSubmit={submit} className="mt-9 space-y-5">
            <div><label className="mb-2 block text-sm font-semibold text-slate-700">Email address</label><input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@university.edu" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50" /></div>
            <div><label className="mb-2 block text-sm font-semibold text-slate-700">Password</label><input type="password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50" /></div>
            {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">{error}</p>}
            <button disabled={loading} className="w-full rounded-xl bg-indigo-600 py-4 font-bold text-white shadow-lg shadow-indigo-100 transition hover:bg-indigo-700 disabled:opacity-60">{loading ? "Signing in..." : "Sign in"} <ArrowRight className="ml-2 inline h-4 w-4" /></button>
          </form>
          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-400"><LockKeyhole size={14} /> Secure sign-in · Your data stays yours</div>
        </div>
      </div>
    </div>
  );
}

function AppShell({ page, setPage, logout, mobileMenu, setMobileMenu }: { page: Page; setPage: (p: Page) => void; logout: () => void; mobileMenu: boolean; setMobileMenu: (v: boolean) => void }) {
  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {mobileMenu && <div onClick={() => setMobileMenu(false)} className="fixed inset-0 z-30 bg-slate-900/30 lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-100 bg-white px-5 py-6 transition-transform lg:translate-x-0 ${mobileMenu ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between"><Logo /><button onClick={() => setMobileMenu(false)} className="lg:hidden"><X /></button></div>
        <div className="mt-10"><p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[.18em] text-slate-400">Workspace</p>
          <SidebarLink icon={<LayoutDashboard />} label="Dashboard" active={page === "dashboard"} onClick={() => { setPage("dashboard"); setMobileMenu(false); }} />
          <SidebarLink icon={<CalendarDays />} label="Calendar" active={page === "calendar"} onClick={() => { setPage("calendar"); setMobileMenu(false); }} />
          <SidebarLink icon={<Wallet />} label="Wallet" active={page === "wallet"} onClick={() => { setPage("wallet"); setMobileMenu(false); }} />
        </div>
        <div className="mt-auto">
          <div className="mb-5 rounded-2xl bg-indigo-50 p-4"><div className="flex items-center gap-2 text-indigo-600"><Sparkles size={16} /><span className="text-xs font-bold">CampusFlow Pro</span></div><p className="mt-2 text-xs leading-5 text-slate-500">Your academic life, all in sync.</p></div>
          <SidebarLink icon={<Settings />} label="Settings" onClick={() => alert("Settings coming soon")} />
          <SidebarLink icon={<LogOut />} label="Sign out" onClick={logout} />
          <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-5"><div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-600">A</div><div><p className="text-sm font-bold text-slate-800">Alex Morgan</p><p className="text-xs text-slate-400">Student account</p></div><ChevronDown className="ml-auto text-slate-400" size={16} /></div>
        </div>
      </aside>

      <main className="min-h-screen lg:pl-64">
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-100 bg-white/80 px-6 backdrop-blur-xl md:px-10">
          <div className="flex items-center gap-4"><button onClick={() => setMobileMenu(true)} className="lg:hidden"><Menu /></button><div><p className="text-xs text-slate-400">Your workspace</p><h2 className="font-bold text-slate-800">{page === "dashboard" ? "Dashboard" : page === "calendar" ? "Calendar" : "Wallet"}</h2></div></div>
          <div className="flex items-center gap-3"><button className="hidden rounded-xl border border-slate-200 bg-white p-2.5 text-slate-500 hover:bg-slate-50 sm:block"><Search size={18} /></button><button className="relative rounded-xl border border-slate-200 bg-white p-2.5 text-slate-500 hover:bg-slate-50"><Bell size={18} /><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-indigo-500" /></button><div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-600">A</div></div>
        </header>
        <div className="mx-auto max-w-7xl p-6 md:p-10">
          {page === "dashboard" && <Dashboard setPage={setPage} />}
          {page === "calendar" && <CalendarPage />}
          {page === "wallet" && <WalletPage />}
        </div>
      </main>
    </div>
  );
}

function Dashboard({ setPage }: { setPage: (p: Page) => void }) {
  return (
    <div>
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="text-sm font-medium text-indigo-600">Monday, December 22, 2026</p><h1 className="heading-font mt-2 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">Good morning, Alex <span className="text-2xl">☀️</span></h1><p className="mt-3 text-slate-500">A new day, a fresh start. Here's your academic overview.</p></div><button onClick={() => setPage("calendar")} className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-100 hover:bg-indigo-700"><CalendarDays className="mr-2 inline h-4 w-4" /> Open calendar</button></div>
      <div className="mt-9 grid gap-5 sm:grid-cols-2 xl:grid-cols-4"><StatCard title="Today's classes" value="04" note="2 lectures · 2 practicals" icon={<GraduationCap />} color="indigo" /><StatCard title="Study hours" value="3.5h" note="Your planned focus time" icon={<Clock3 />} color="sky" /><StatCard title="Upcoming deadlines" value="03" note="Next one in 2 days" icon={<CalendarDays />} color="violet" /><StatCard title="Weekly progress" value="78%" note="You're doing great!" icon={<Check />} color="emerald" /></div>
      <div className="mt-8 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-soft md:p-8"><div className="flex items-center justify-between"><div><h3 className="text-lg font-bold text-slate-900">Today's schedule</h3><p className="mt-1 text-sm text-slate-400">Your classes at a glance</p></div><button onClick={() => setPage("calendar")} className="text-sm font-semibold text-indigo-600">Full calendar <ArrowUpRight className="ml-1 inline h-4 w-4" /></button></div><div className="mt-7 space-y-5"><ScheduleItem time="09:00 – 10:00 AM" title="Software Engineering" room="Room 204 · Lecture" color="bg-indigo-500" /><ScheduleItem time="11:30 AM – 01:00 PM" title="Database Systems" room="Lab 3 · Practical" color="bg-sky-500" /><ScheduleItem time="02:00 – 03:00 PM" title="Economics for Engineers" room="Room 108 · Lecture" color="bg-violet-500" /><ScheduleItem time="03:30 – 04:30 PM" title="Computer Networks" room="Room 302 · Lecture" color="bg-emerald-500" /></div></div>
        <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-soft md:p-8"><div className="flex items-center justify-between"><h3 className="text-lg font-bold text-slate-900">Quick access</h3><span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">Workspace</span></div><p className="mt-2 text-sm text-slate-400">Jump into what you need</p><div className="mt-6 space-y-3"><QuickLink icon={<CalendarDays />} title="Academic calendar" desc="View your Notion schedule" onClick={() => setPage("calendar")} color="indigo" /><QuickLink icon={<Wallet />} title="Course wallet" desc="Your course resources" onClick={() => setPage("wallet")} color="sky" /><QuickLink icon={<GraduationCap />} title="My courses" desc="Keep your learning organized" onClick={() => setPage("wallet")} color="violet" /></div><div className="mt-6 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-5 text-white"><Sparkles size={20} /><h4 className="mt-3 font-bold">Small steps add up.</h4><p className="mt-1 text-sm leading-6 text-indigo-100">Stay consistent. Your future self will thank you.</p></div></div>
      </div>
    </div>
  );
}

function CalendarPage() {
  const [calendarId, setCalendarId] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [month, setMonth] = useState(new Date(2026, 11, 1));

  useEffect(() => {
    const token = localStorage.getItem("campusflow_token");
    fetch(`${API_URL}/calendar/1`, { headers: token ? { Authorization: `Bearer ${token}` } : {} })
      .then(async res => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Unable to load calendar");
        setCalendarId(data.calendarId || data.id || "");
      })
      .catch(err => setError(err.message || "Calendar could not be loaded"))
      .finally(() => setLoading(false));
  }, []);

  const monthName = month.toLocaleString("en-US", { month: "long", year: "numeric" });
  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1).getDay();
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();

  return (
    <div>
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="text-sm font-semibold text-indigo-600">Your academic schedule</p><h1 className="heading-font mt-2 text-3xl font-extrabold text-slate-900">Calendar</h1><p className="mt-2 text-slate-500">Your Notion calendar, connected to CampusFlow.</p></div><button onClick={() => window.open("https://www.notion.so", "_blank")} className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50">Open Notion <ArrowUpRight className="ml-2 inline h-4 w-4" /></button></div>
      <div className="mt-8 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-soft md:p-8">
          <div className="flex items-center justify-between"><div><p className="text-sm text-slate-400">Monthly overview</p><h2 className="heading-font mt-1 text-2xl font-extrabold">{monthName}</h2></div><div className="flex gap-2"><button onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth()-1, 1))} className="rounded-xl border border-slate-200 p-2 hover:bg-slate-50"><ChevronLeft size={18}/></button><button onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth()+1, 1))} className="rounded-xl border border-slate-200 p-2 hover:bg-slate-50"><ChevronRight size={18}/></button></div></div>
          <div className="mt-7 grid grid-cols-7 gap-2 text-center text-xs font-bold text-slate-400">{["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(d=><div key={d} className="py-2">{d}</div>)}</div>
          <div className="grid grid-cols-7 gap-2">{Array.from({length:firstDay},(_,i)=><div key={`empty-${i}`} />)}{Array.from({length:days},(_,i)=>{const day=i+1;const selected=day===22 && month.getMonth()===11 && month.getFullYear()===2026;return <button key={day} className={`aspect-square rounded-xl text-sm font-semibold transition ${selected?"bg-indigo-600 text-white shadow-md shadow-indigo-100":"text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"}`}>{day}{selected&&<span className="mx-auto mt-1 block h-1 w-1 rounded-full bg-white"/>}</button>})}</div>
          <div className="mt-6 flex items-center gap-2 text-xs text-slate-400"><span className="h-2 w-2 rounded-full bg-indigo-500"/> Classes & academic events <span className="ml-auto">Calendar preview</span></div>
        </div>
        <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-soft md:p-8"><div className="flex items-center gap-3"><div className="rounded-xl bg-indigo-100 p-3 text-indigo-600"><CalendarDays /></div><div><h3 className="font-bold">Notion calendar</h3><p className="text-xs text-slate-400">Backend connection</p></div></div>
          {loading ? <p className="mt-6 text-sm text-slate-500">Loading calendar details...</p> : error ? <div className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-600">{error}</div> : calendarId ? <div className="mt-6 rounded-xl bg-emerald-50 p-4"><div className="flex items-center gap-2 text-sm font-bold text-emerald-700"><Check size={16}/> Calendar connected</div><p className="mt-2 break-all text-xs text-emerald-600">Calendar ID: {calendarId}</p></div> : <p className="mt-6 text-sm text-slate-500">No calendar ID returned by the backend.</p>}
          <div className="mt-6 rounded-2xl bg-slate-50 p-4"><p className="text-sm font-bold text-slate-700">Want to see live Notion events?</p><p className="mt-2 text-xs leading-5 text-slate-500">Connect a published Notion calendar embed or expose event data through your backend API.</p><button onClick={() => window.open("https://www.notion.so", "_blank")} className="mt-4 text-sm font-semibold text-indigo-600">Go to Notion <ArrowUpRight className="ml-1 inline h-4 w-4"/></button></div>
        </div>
      </div>
    </div>
  );
}

function WalletPage() {
  return (
    <div>
      <div><p className="text-sm font-semibold text-indigo-600">Your academic resources</p><h1 className="heading-font mt-2 text-3xl font-extrabold text-slate-900">Wallet</h1><p className="mt-2 text-slate-500">A home for your courses and learning essentials.</p></div>
      <div className="mt-8 rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700 p-8 text-white shadow-xl shadow-indigo-100 md:p-10"><div className="flex items-start justify-between"><div><p className="text-sm font-medium text-indigo-200">Your CampusFlow wallet</p><h2 className="heading-font mt-3 text-3xl font-extrabold">Academic access</h2><p className="mt-3 max-w-lg text-sm leading-6 text-indigo-100">Keep your course links, materials and academic resources close at hand.</p></div><div className="rounded-2xl bg-white/15 p-4"><Wallet size={28}/></div></div><div className="mt-8 flex items-center gap-2 text-sm text-indigo-100"><ShieldCheck size={16}/> Connected to your student workspace</div></div>
      <div className="mt-8 rounded-3xl border border-slate-100 bg-white p-8 shadow-soft"><div className="flex items-center justify-between"><div><h3 className="text-lg font-bold">My courses</h3><p className="mt-1 text-sm text-slate-400">Your academic course collection</p></div><button className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"><Plus className="mr-1 inline h-4 w-4"/> Add course</button></div><div className="mt-8 rounded-2xl border border-dashed border-slate-200 py-14 text-center"><div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600"><GraduationCap size={28}/></div><h4 className="mt-4 font-bold text-slate-800">Your courses will appear here</h4><p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-400">Once course data is connected to your backend, you can manage your academic resources from this page.</p></div></div>
    </div>
  );
}

function Logo({ light = false }: { light?: boolean }) {
  return <div className="flex items-center gap-2.5"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-200"><GraduationCap size={21}/></div><span className={`heading-font text-lg font-extrabold tracking-tight ${light?"text-white":"text-slate-900"}`}>Campus<span className="text-indigo-500">Flow</span></span></div>;
}

function MiniStat({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string; color: string }) {
  const colors: Record<string,string> = { indigo:"bg-indigo-50 text-indigo-600",sky:"bg-sky-50 text-sky-600",emerald:"bg-emerald-50 text-emerald-600" };
  return <div className="rounded-2xl bg-white p-3"><div className={`mb-2 inline-flex rounded-lg p-2 ${colors[color]}`}>{icon}</div><p className="text-lg font-extrabold">{value}</p><p className="mt-1 text-[10px] text-slate-400">{label}</p></div>;
}

function ScheduleItem({ time, title, room, color }: { time: string; title: string; room: string; color: string }) {
  return <div className="flex gap-4"><div className="w-24 shrink-0 pt-1 text-xs font-semibold text-slate-400">{time}</div><div className={`w-1 shrink-0 rounded-full ${color}`}/><div className="pb-1"><p className="text-sm font-bold text-slate-800">{title}</p><p className="mt-1 text-xs text-slate-400">{room}</p></div></div>;
}

function Feature({ icon, title, text, color }: { icon: React.ReactNode; title: string; text: string; color: string }) {
  const colors: Record<string,string> = { indigo:"bg-indigo-50 text-indigo-600",sky:"bg-sky-50 text-sky-600",violet:"bg-violet-50 text-violet-600" };
  return <div className="rounded-3xl border border-slate-100 bg-slate-50 p-7 transition hover:-translate-y-1 hover:bg-white hover:shadow-soft"><div className={`inline-flex rounded-2xl p-4 ${colors[color]}`}>{icon}</div><h3 className="mt-5 text-lg font-bold text-slate-900">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-500">{text}</p></div>;
}

function SidebarLink({ icon, label, active = false, onClick }: { icon: React.ReactNode; label: string; active?: boolean; onClick: () => void }) {
  return <button onClick={onClick} className={`mb-1 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${active?"bg-indigo-50 text-indigo-700":"text-slate-500 hover:bg-slate-50 hover:text-slate-800"}`}><span className={active?"text-indigo-600":"text-slate-400"}>{icon}</span>{label}{active&&<span className="ml-auto h-1.5 w-1.5 rounded-full bg-indigo-600"/>}</button>;
}

function StatCard({ title, value, note, icon, color }: { title: string; value: string; note: string; icon: React.ReactNode; color: string }) {
  const colors: Record<string,string> = { indigo:"bg-indigo-50 text-indigo-600",sky:"bg-sky-50 text-sky-600",violet:"bg-violet-50 text-violet-600",emerald:"bg-emerald-50 text-emerald-600" };
  return <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft"><div className="flex items-center justify-between"><p className="text-sm font-medium text-slate-500">{title}</p><div className={`rounded-xl p-2.5 ${colors[color]}`}>{icon}</div></div><h3 className="heading-font mt-4 text-3xl font-extrabold text-slate-900">{value}</h3><p className="mt-2 text-xs text-slate-400">{note}</p></div>;
}

function QuickLink({ icon, title, desc, onClick, color }: { icon: React.ReactNode; title: string; desc: string; onClick: () => void; color: string }) {
  const colors: Record<string,string> = { indigo:"bg-indigo-50 text-indigo-600",sky:"bg-sky-50 text-sky-600",violet:"bg-violet-50 text-violet-600" };
  return <button onClick={onClick} className="flex w-full items-center gap-4 rounded-2xl border border-slate-100 p-4 text-left transition hover:border-indigo-100 hover:bg-indigo-50/30"><div className={`rounded-xl p-3 ${colors[color]}`}>{icon}</div><div className="flex-1"><p className="text-sm font-bold text-slate-800">{title}</p><p className="mt-1 text-xs text-slate-400">{desc}</p></div><ArrowRight className="text-slate-300" size={17}/></button>;
}

export default App;
EOF

cat > frontend/.env.example <<'EOF'
VITE_API_URL=http://localhost:3000
EOF

echo ""
echo "CampusFlow frontend created in apps/frontend"
echo ""
echo "Next steps:"
echo "  cd frontend"
echo "  cp .env.example .env"
echo "  npm install"
echo "  npm run dev"
echo ""
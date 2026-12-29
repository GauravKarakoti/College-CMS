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
  Copy,
  ExternalLink,
  GraduationCap,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  Menu,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  UserPlus,
  Wallet,
  X,
} from "lucide-react";
import { CourseToggle } from "./components/CourseToggle";
import { API_BASE_URL, Course, useCourse } from "./hooks/course";

type Page = "landing" | "signin" | "dashboard" | "calendar" | "wallet" | "admin";
type Role = "USER" | "ADMIN";

function App() {
  const [token, setToken] = useState(localStorage.getItem("campusflow_token") || "");
  const [adminToken, setAdminToken] = useState(localStorage.getItem("campusflow_admin_token") || "");
  const [role, setRole] = useState<Role>((localStorage.getItem("campusflow_role") as Role) || "USER");
  const [page, setPage] = useState<Page>(() => {
    if (localStorage.getItem("campusflow_admin_token") && localStorage.getItem("campusflow_role") === "ADMIN") {
      return "admin";
    }
    if (localStorage.getItem("campusflow_token")) return "dashboard";
    return "landing";
  });
  const [mobileMenu, setMobileMenu] = useState(false);

  function logout() {
    localStorage.removeItem("campusflow_token");
    localStorage.removeItem("campusflow_admin_token");
    localStorage.removeItem("campusflow_role");
    setToken("");
    setAdminToken("");
    setRole("USER");
    setPage("landing");
  }

  if (page === "landing") {
    return (
      <Landing
        onSignin={() => setPage("signin")}
        onStart={() => setPage("signin")}
      />
    );
  }

  if (page === "signin") {
    return (
      <SignIn
        onBack={() => setPage("landing")}
        onUserSuccess={(t) => {
          localStorage.setItem("campusflow_token", t);
          localStorage.setItem("campusflow_role", "USER");
          setToken(t);
          setRole("USER");
          setPage("dashboard");
        }}
        onAdminSuccess={(t) => {
          localStorage.setItem("campusflow_admin_token", t);
          localStorage.setItem("campusflow_role", "ADMIN");
          setAdminToken(t);
          setRole("ADMIN");
          setPage("admin");
        }}
      />
    );
  }

  return (
    <AppShell
      page={page}
      setPage={setPage}
      role={role}
      token={token}
      adminToken={adminToken}
      logout={logout}
      mobileMenu={mobileMenu}
      setMobileMenu={setMobileMenu}
    />
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-200">
        <GraduationCap size={20} />
      </div>
      <span className="heading-font text-lg font-extrabold tracking-tight text-slate-900">
        Campus<span className="text-indigo-600">Flow</span>
      </span>
    </div>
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
          <button
            onClick={onSignin}
            className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-white"
          >
            Sign in
          </button>
          <button
            onClick={onStart}
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
          >
            Get started <ArrowRight className="ml-2 inline h-4 w-4" />
          </button>
        </div>
      </nav>

      <section className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 pb-24 pt-16 lg:grid-cols-2 lg:pt-24">
        <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-indigo-100 opacity-70 blur-3xl" />
        <div className="relative">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 text-xs font-semibold text-indigo-600 shadow-sm">
            <Sparkles className="h-4 w-4" /> Your campus, beautifully organized
          </div>
          <h1 className="heading-font max-w-2xl text-5xl font-extrabold leading-[1.12] tracking-tight text-slate-900 md:text-6xl">
            Make your student life <span className="gradient-text">flow.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-500">
            One calm, connected space for your academic calendar, courses, and Solana MPC wallet. Spend less time organizing and more time learning.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <button
              onClick={onStart}
              className="rounded-2xl bg-indigo-600 px-7 py-4 font-semibold text-white shadow-xl shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700"
            >
              Explore your workspace <ArrowRight className="ml-2 inline h-5 w-5" />
            </button>
            <button
              onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
              className="rounded-2xl border border-slate-200 bg-white px-7 py-4 font-semibold text-slate-700 hover:border-indigo-200"
            >
              See what's inside
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-violet-100 blur-3xl" />
          <div className="relative rotate-1 rounded-[2rem] border border-white bg-white p-4 shadow-2xl shadow-indigo-100">
            <div className="rounded-[1.5rem] bg-slate-50 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">Course Workspace</p>
                  <h3 className="heading-font mt-2 text-2xl font-bold">Welcome back</h3>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
                  <GraduationCap />
                </div>
              </div>
              <div className="mt-7 grid grid-cols-3 gap-3">
                <MiniStat icon={<CalendarDays />} label="Classes" value="04" color="indigo" />
                <MiniStat icon={<Clock3 />} label="Study time" value="3.5h" color="sky" />
                <MiniStat icon={<Check />} label="Tasks done" value="08" color="emerald" />
              </div>
              <div className="mt-6 rounded-2xl border border-slate-100 bg-white p-5">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold">Your schedule</h4>
                  <span className="text-xs font-semibold text-indigo-600">View calendar</span>
                </div>
                <div className="mt-5 space-y-4">
                  <ScheduleItem time="09:00 AM" title="Software Engineering" room="Room 204 · Lecture" color="bg-indigo-500" />
                  <ScheduleItem time="11:30 AM" title="Database Systems" room="Lab 3 · Practical" color="bg-sky-500" />
                  <ScheduleItem time="02:00 PM" title="Economics for Engineers" room="Room 108 · Lecture" color="bg-violet-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">One workspace. More clarity.</p>
            <h2 className="heading-font mt-4 text-4xl font-extrabold tracking-tight text-slate-900">
              The essentials, all in one place.
            </h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            <Feature
              icon={<CalendarDays />}
              title="Notion calendar"
              text="Fetch and view the Notion calendar ID for every course you have purchased."
              color="indigo"
            />
            <Feature
              icon={<Wallet />}
              title="MPC Solana wallet"
              text="Send devnet SOL using threshold-signed transactions across MPC servers."
              color="sky"
            />
            <Feature
              icon={<ShieldCheck />}
              title="Admin onboarding"
              text="Create student accounts, aggregate MPC public keys, and trigger devnet airdrops."
              color="violet"
            />
          </div>
        </div>
      </section>

      <footer id="about" className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 px-6 py-8 md:flex-row">
        <Logo />
        <p className="text-sm text-slate-400">Made for students, with focus in mind. © 2026 CampusFlow</p>
      </footer>
    </div>
  );
}

function SignIn({
  onBack,
  onUserSuccess,
  onAdminSuccess,
}: {
  onBack: () => void;
  onUserSuccess: (token: string) => void;
  onAdminSuccess: (token: string) => void;
}) {
  const [mode, setMode] = useState<Role>("USER");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const endpoint = mode === "ADMIN" ? "/admin/signin" : "/user/signin";

    try {
      const res = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || data.error || "Unable to sign in");
      if (!data.token) throw new Error("Backend response did not contain a token");

      if (mode === "ADMIN") {
        onAdminSuccess(data.token);
      } else {
        onUserSuccess(data.token);
      }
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
        <div className="relative">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
              <GraduationCap size={20} />
            </div>
            <span className="heading-font text-lg font-extrabold tracking-tight">CampusFlow</span>
          </div>
        </div>
        <div className="relative max-w-lg">
          <h1 className="heading-font text-5xl font-extrabold leading-tight">
            Your next chapter starts with <span className="text-indigo-200">clarity.</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-indigo-100">
            Sign in as a student to access your courses, calendar, and MPC wallet—or as an admin to onboard new students.
          </p>
        </div>
        <p className="relative text-sm text-indigo-200">CampusFlow · Academic & MPC Workspace</p>
      </div>

      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="mb-10 lg:hidden"><Logo /></div>
          <button
            onClick={onBack}
            className="mb-8 flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-indigo-600"
          >
            <ChevronLeft size={16} /> Back to home
          </button>

          <div className="mb-6 flex rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => { setMode("USER"); setError(""); }}
              className={`flex-1 rounded-lg py-2 text-sm font-semibold transition ${
                mode === "USER" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              Student
            </button>
            <button
              type="button"
              onClick={() => { setMode("ADMIN"); setError(""); }}
              className={`flex-1 rounded-lg py-2 text-sm font-semibold transition ${
                mode === "ADMIN" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              Admin
            </button>
          </div>

          <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">
            {mode === "ADMIN" ? "Admin portal" : "Welcome back"}
          </p>
          <h2 className="heading-font mt-3 text-4xl font-extrabold tracking-tight text-slate-900">
            Sign in to CampusFlow
          </h2>

          <form onSubmit={submit} className="mt-8 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Email address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={mode === "ADMIN" ? "admin@university.edu" : "you@university.edu"}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50"
              />
            </div>
            {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">{error}</p>}
            <button
              disabled={loading}
              className="w-full rounded-xl bg-indigo-600 py-4 font-bold text-white shadow-lg shadow-indigo-100 transition hover:bg-indigo-700 disabled:opacity-60"
            >
              {loading ? "Signing in..." : `Sign in as ${mode === "ADMIN" ? "Admin" : "Student"}`}{" "}
              <ArrowRight className="ml-2 inline h-4 w-4" />
            </button>
          </form>
          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-400">
            <LockKeyhole size={14} /> Secure sign-in · JWT authenticated
          </div>
        </div>
      </div>
    </div>
  );
}

function AppShell({
  page,
  setPage,
  role,
  token,
  adminToken,
  logout,
  mobileMenu,
  setMobileMenu,
}: {
  page: Page;
  setPage: (p: Page) => void;
  role: Role;
  token: string;
  adminToken: string;
  logout: () => void;
  mobileMenu: boolean;
  setMobileMenu: (v: boolean) => void;
}) {
  const { loading: coursesLoading, courses, selectedCourse, setSelectedCourse } = useCourse();

  const headerTitle =
    page === "dashboard"
      ? "Dashboard"
      : page === "calendar"
      ? "Calendar"
      : page === "wallet"
      ? "Wallet"
      : "Admin Portal";

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {mobileMenu && (
        <div
          onClick={() => setMobileMenu(false)}
          className="fixed inset-0 z-30 bg-slate-900/30 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-100 bg-white px-5 py-6 transition-transform lg:translate-x-0 ${
          mobileMenu ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <Logo />
          <button onClick={() => setMobileMenu(false)} className="lg:hidden">
            <X />
          </button>
        </div>

        <div className="mt-10">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[.18em] text-slate-400">
            {role === "ADMIN" ? "Administration" : "Workspace"}
          </p>
          {role === "USER" && (
            <>
              <SidebarLink
                icon={<LayoutDashboard />}
                label="Dashboard"
                active={page === "dashboard"}
                onClick={() => { setPage("dashboard"); setMobileMenu(false); }}
              />
              <SidebarLink
                icon={<CalendarDays />}
                label="Calendar"
                active={page === "calendar"}
                onClick={() => { setPage("calendar"); setMobileMenu(false); }}
              />
              <SidebarLink
                icon={<Wallet />}
                label="Wallet"
                active={page === "wallet"}
                onClick={() => { setPage("wallet"); setMobileMenu(false); }}
              />
            </>
          )}
          {role === "ADMIN" && (
            <SidebarLink
              icon={<UserPlus />}
              label="Create User"
              active={page === "admin"}
              onClick={() => { setPage("admin"); setMobileMenu(false); }}
            />
          )}
        </div>

        <div className="mt-auto">
          <SidebarLink icon={<Settings />} label="Settings" onClick={() => alert("Settings coming soon")} />
          <SidebarLink icon={<LogOut />} label="Sign out" onClick={logout} />
          <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-600">
              {role === "ADMIN" ? "AD" : "ST"}
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">
                {role === "ADMIN" ? "Administrator" : "Student"}
              </p>
              <p className="text-xs text-slate-400">
                {role === "ADMIN" ? "Admin account" : "CampusFlow account"}
              </p>
            </div>
            <ChevronDown className="ml-auto text-slate-400" size={16} />
          </div>
        </div>
      </aside>

      <main className="min-h-screen lg:pl-64">
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-100 bg-white/80 px-6 backdrop-blur-xl md:px-10">
          <div className="flex items-center gap-4">
            <button onClick={() => setMobileMenu(true)} className="lg:hidden">
              <Menu />
            </button>
            <div>
              <p className="text-xs text-slate-400">Your workspace</p>
              <h2 className="font-bold text-slate-800">{headerTitle}</h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {role === "USER" && (
              <CourseToggle
                loading={coursesLoading}
                courses={courses}
                selectedCourse={selectedCourse}
                setSelectedCourse={setSelectedCourse}
              />
            )}
            <button className="relative rounded-xl border border-slate-200 bg-white p-2.5 text-slate-500 hover:bg-slate-50">
              <Bell size={18} />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-indigo-500" />
            </button>
          </div>
        </header>

        <div className="mx-auto max-w-7xl p-6 md:p-10">
          {page === "dashboard" && (
            <Dashboard setPage={setPage} courses={courses} selectedCourse={selectedCourse} />
          )}
          {page === "calendar" && (
            <CalendarPage token={token} selectedCourse={selectedCourse} />
          )}
          {page === "wallet" && (
            <WalletPage token={token} courses={courses} />
          )}
          {page === "admin" && <AdminPage adminToken={adminToken} />}
        </div>
      </main>
    </div>
  );
}

function Dashboard({
  setPage,
  courses,
  selectedCourse,
}: {
  setPage: (p: Page) => void;
  courses: Course[];
  selectedCourse?: Course;
}) {
  return (
    <div>
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-medium text-indigo-600">
            {selectedCourse ? `Active course: ${selectedCourse.title}` : "Welcome to CampusFlow"}
          </p>
          <h1 className="heading-font mt-2 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
            Good to see you
          </h1>
          <p className="mt-3 text-slate-500">
            Here's your academic overview across your enrolled courses.
          </p>
        </div>
        <button
          onClick={() => setPage("calendar")}
          className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-100 hover:bg-indigo-700"
        >
          <CalendarDays className="mr-2 inline h-4 w-4" /> Open calendar
        </button>
      </div>

      <div className="mt-9 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Enrolled courses"
          value={String(courses.length).padStart(2, "0")}
          note="Synced from backend"
          icon={<GraduationCap />}
          color="indigo"
        />
        <StatCard title="Study hours" value="3.5h" note="Planned focus time" icon={<Clock3 />} color="sky" />
        <StatCard title="Network" value="Devnet" note="Solana MPC Wallet" icon={<Wallet />} color="violet" />
        <StatCard title="Status" value="Active" note="JWT authenticated" icon={<Check />} color="emerald" />
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="rounded-3xl border border-slate-100 bg-white p-6 md:p-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Your courses</h3>
              <p className="mt-1 text-sm text-slate-400">Courses linked to your account</p>
            </div>
            <button onClick={() => setPage("calendar")} className="text-sm font-semibold text-indigo-600">
              View calendar <ArrowUpRight className="ml-1 inline h-4 w-4" />
            </button>
          </div>
          {courses.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-slate-200 p-8 text-center text-sm text-slate-400">
              No courses found for this account yet.
            </div>
          ) : (
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {courses.map((course) => (
                <div
                  key={course.id}
                  className="rounded-2xl border border-slate-100 bg-slate-50 p-4"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                    {course.slug}
                  </p>
                  <h4 className="mt-1 font-bold text-slate-900">{course.title}</h4>
                  <p className="mt-2 truncate text-xs text-slate-400">ID: {course.id}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-3xl border border-slate-100 bg-white p-6 md:p-8">
          <h3 className="text-lg font-bold text-slate-900">Quick access</h3>
          <p className="mt-1 text-sm text-slate-400">Jump into what you need</p>
          <div className="mt-6 space-y-3">
            <QuickLink
              icon={<CalendarDays />}
              title="Academic calendar"
              desc="View your course Notion ID"
              onClick={() => setPage("calendar")}
              color="indigo"
            />
            <QuickLink
              icon={<Wallet />}
              title="MPC Solana wallet"
              desc="Send SOL on devnet"
              onClick={() => setPage("wallet")}
              color="sky"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function CalendarPage({
  token,
  selectedCourse,
}: {
  token: string;
  selectedCourse?: Course;
}) {
  const [calendarId, setCalendarId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [month, setMonth] = useState(() => new Date());

  useEffect(() => {
    if (!selectedCourse?.id) {
      setCalendarId("");
      setError("");
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);
    setError("");

    fetch(`${API_BASE_URL}/user/calendar/${selectedCourse.id}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Unable to load calendar");
        if (active) setCalendarId(data.calendarId || "");
      })
      .catch((err) => {
        if (active) {
          setCalendarId("");
          setError(err.message || "Calendar could not be loaded");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [selectedCourse?.id, token]);

  const monthName = month.toLocaleString("en-US", { month: "long", year: "numeric" });
  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1).getDay();
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const today = new Date();

  function copyCalendarId() {
    if (!calendarId) return;
    navigator.clipboard.writeText(calendarId);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div>
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-semibold text-indigo-600">
            {selectedCourse ? selectedCourse.title : "Your academic schedule"}
          </p>
          <h1 className="heading-font mt-2 text-3xl font-extrabold text-slate-900">Calendar</h1>
          <p className="mt-2 text-slate-500">
            Connected to <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">GET /user/calendar/:courseId</code>
          </p>
        </div>
        <button
          onClick={() => window.open("https://www.notion.so", "_blank")}
          className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
        >
          Open Notion <ArrowUpRight className="ml-2 inline h-4 w-4" />
        </button>
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <div className="rounded-3xl border border-slate-100 bg-white p-6 md:p-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Monthly overview</p>
              <h2 className="heading-font mt-1 text-2xl font-extrabold">{monthName}</h2>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}
                className="rounded-xl border border-slate-200 p-2 hover:bg-slate-50"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}
                className="rounded-xl border border-slate-200 p-2 hover:bg-slate-50"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-7 gap-2 text-center text-xs font-bold text-slate-400">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div key={d} className="py-2">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: firstDay }, (_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {Array.from({ length: days }, (_, i) => {
              const day = i + 1;
              const isToday =
                day === today.getDate() &&
                month.getMonth() === today.getMonth() &&
                month.getFullYear() === today.getFullYear();
              return (
                <button
                  key={day}
                  className={`aspect-square rounded-xl text-sm font-semibold transition ${
                    isToday
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-100"
                      : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-100 bg-white p-6 md:p-8">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
              <CalendarDays />
            </div>
            <div>
              <h3 className="font-bold">Notion calendar</h3>
              <p className="text-xs text-slate-400">Course-level connection</p>
            </div>
          </div>

          {!selectedCourse ? (
            <p className="mt-6 text-sm text-slate-500">
              Select a course from the top bar to load its Notion calendar ID.
            </p>
          ) : loading ? (
            <p className="mt-6 text-sm text-slate-500">Loading calendar details...</p>
          ) : error ? (
            <div className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-600">{error}</div>
          ) : calendarId ? (
            <div className="mt-6 rounded-xl bg-emerald-50 p-4">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-700">
                <Check size={16} /> Calendar connected
              </div>
              <p className="mt-2 break-all font-mono text-xs text-emerald-700">{calendarId}</p>
              <button
                onClick={copyCalendarId}
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-emerald-700 shadow-sm hover:bg-emerald-100"
              >
                <Copy size={13} /> {copied ? "Copied!" : "Copy ID"}
              </button>
            </div>
          ) : (
            <p className="mt-6 text-sm text-slate-500">
              No calendar ID returned by the backend for this course.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function WalletPage({ token, courses }: { token: string; courses: Course[] }) {
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [signature, setSignature] = useState("");

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setError("");
    setSignature("");

    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Enter a valid positive SOL amount.");
      setSending(false);
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/user/send`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          to: to.trim(),
          amount: numericAmount,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Transaction failed");
      setSignature(data.signature || "");
      setAmount("");
      setTo("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send transaction");
    } finally {
      setSending(false);
    }
  }

  return (
    <div>
      <div>
        <p className="text-sm font-semibold text-indigo-600">Solana Devnet · MPC TSS</p>
        <h1 className="heading-font mt-2 text-3xl font-extrabold text-slate-900">Wallet</h1>
        <p className="mt-2 text-slate-500">
          Send SOL using threshold signing via{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">POST /user/send</code>.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="rounded-3xl border border-slate-100 bg-white p-6 md:p-8">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
              <Send size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Send SOL</h3>
              <p className="text-xs text-slate-400">Aggregated MPC signature broadcast to devnet</p>
            </div>
          </div>

          <form onSubmit={handleSend} className="mt-6 space-y-4">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Recipient Solana address
              </label>
              <input
                type="text"
                required
                value={to}
                onChange={(e) => setTo(e.target.value)}
                placeholder="Enter destination public key"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-sm outline-none focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Amount (SOL)
              </label>
              <input
                type="number"
                step="any"
                min="0"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.01"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50"
              />
            </div>

            {error && (
              <div className="rounded-xl bg-red-50 p-3 text-sm text-red-600">{error}</div>
            )}

            {signature && (
              <div className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700">
                <div className="flex items-center gap-2 font-bold">
                  <Check size={16} /> Transaction broadcasted
                </div>
                <p className="mt-2 break-all font-mono text-xs">{signature}</p>
                <a
                  href={`https://explorer.solana.com/tx/${signature}?cluster=devnet`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 underline"
                >
                  View on Solana Explorer <ExternalLink size={12} />
                </a>
              </div>
            )}

            <button
              disabled={sending}
              className="w-full rounded-xl bg-indigo-600 py-3.5 font-bold text-white shadow-lg shadow-indigo-100 transition hover:bg-indigo-700 disabled:opacity-60"
            >
              {sending ? "Signing via MPC & Broadcasting..." : "Send SOL"}
            </button>
          </form>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700 p-8 text-white shadow-xl shadow-indigo-100">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-indigo-200">CampusFlow Wallet</p>
              <h2 className="heading-font mt-3 text-3xl font-extrabold">MPC Protected</h2>
              <p className="mt-3 text-sm leading-6 text-indigo-100">
                Your signing key is split across MPC servers using threshold signatures. No single server holds your full private key.
              </p>
            </div>
            <div className="rounded-2xl bg-white/15 p-3">
              <Wallet size={24} />
            </div>
          </div>
          <div className="mt-8 flex items-center gap-2 text-sm text-indigo-100">
            <ShieldCheck size={16} /> Network: Solana Devnet
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-3xl border border-slate-100 bg-white p-8">
        <h3 className="text-lg font-bold text-slate-900">My courses</h3>
        <p className="mt-1 text-sm text-slate-400">Your enrolled courses from the backend</p>
        {courses.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-slate-200 py-12 text-center text-sm text-slate-400">
            No courses found yet.
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <div key={course.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  {course.slug}
                </p>
                <h4 className="mt-2 font-bold text-slate-900">{course.title}</h4>
                <p className="mt-2 truncate font-mono text-xs text-slate-400">{course.id}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function AdminPage({ adminToken }: { adminToken: string }) {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [createdUser, setCreatedUser] = useState<{
    id: string;
    email: string;
    publicKey: string;
  } | null>(null);

  async function handleCreateUser(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setCreatedUser(null);

    try {
      const res = await fetch(`${API_BASE_URL}/admin/create-user`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ email, phone, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to create user");
      setCreatedUser(data.user);
      setEmail("");
      setPhone("");
      setPassword("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl">
      <div>
        <p className="text-sm font-semibold text-indigo-600">Admin Portal</p>
        <h1 className="heading-font mt-2 text-3xl font-extrabold text-slate-900">Create Student</h1>
        <p className="mt-2 text-slate-500">
          Creates the user in Postgres, generates MPC key shares, aggregates their Solana public key, and airdrops 0.1 devnet SOL.
        </p>
      </div>

      <div className="mt-8 rounded-3xl border border-slate-100 bg-white p-6 md:p-8">
        <form onSubmit={handleCreateUser} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@university.edu"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Phone</label>
            <input
              type="text"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 9876543210"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Set initial password"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50"
            />
          </div>

          {error && <div className="rounded-xl bg-red-50 p-3 text-sm text-red-600">{error}</div>}

          {createdUser && (
            <div className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700">
              <div className="flex items-center gap-2 font-bold">
                <Check size={16} /> User created & wallet funded (0.1 SOL devnet)
              </div>
              <p className="mt-2 text-xs">Email: {createdUser.email}</p>
              <p className="mt-1 break-all font-mono text-xs">
                Aggregated Public Key: {createdUser.publicKey}
              </p>
            </div>
          )}

          <button
            disabled={loading}
            className="w-full rounded-xl bg-indigo-600 py-3.5 font-bold text-white shadow-lg shadow-indigo-100 transition hover:bg-indigo-700 disabled:opacity-60"
          >
            {loading ? "Provisioning user & MPC keys..." : "Create User"}
          </button>
        </form>
      </div>
    </div>
  );
}

function MiniStat({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string; color: string }) {
  const colors: Record<string, string> = {
    indigo: "bg-indigo-50 text-indigo-600",
    sky: "bg-sky-50 text-sky-600",
    emerald: "bg-emerald-50 text-emerald-600",
  };
  return (
    <div className="rounded-2xl bg-white p-3">
      <div className={`mb-2 inline-flex rounded-lg p-2 ${colors[color]}`}>{icon}</div>
      <p className="text-lg font-extrabold">{value}</p>
      <p className="mt-1 text-[10px] text-slate-400">{label}</p>
    </div>
  );
}

function ScheduleItem({ time, title, room, color }: { time: string; title: string; room: string; color: string }) {
  return (
    <div className="flex gap-4">
      <div className="w-24 shrink-0 pt-1 text-xs font-semibold text-slate-400">{time}</div>
      <div className={`w-1 shrink-0 rounded-full ${color}`} />
      <div className="pb-1">
        <p className="text-sm font-bold text-slate-800">{title}</p>
        <p className="mt-1 text-xs text-slate-400">{room}</p>
      </div>
    </div>
  );
}

function Feature({ icon, title, text, color }: { icon: React.ReactNode; title: string; text: string; color: string }) {
  const colors: Record<string, string> = {
    indigo: "bg-indigo-50 text-indigo-600",
    sky: "bg-sky-50 text-sky-600",
    violet: "bg-violet-50 text-violet-600",
  };
  return (
    <div className="rounded-3xl border border-slate-100 bg-slate-50 p-7 transition hover:-translate-y-1 hover:bg-white">
      <div className={`inline-flex rounded-2xl p-4 ${colors[color]}`}>{icon}</div>
      <h3 className="mt-5 text-lg font-bold text-slate-900">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-500">{text}</p>
    </div>
  );
}

function SidebarLink({
  icon,
  label,
  active = false,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`mb-1 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${
        active ? "bg-indigo-50 text-indigo-700" : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
      }`}
    >
      <span className={active ? "text-indigo-600" : "text-slate-400"}>{icon}</span>
      {label}
      {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-indigo-600" />}
    </button>
  );
}

function StatCard({
  title,
  value,
  note,
  icon,
  color,
}: {
  title: string;
  value: string;
  note: string;
  icon: React.ReactNode;
  color: string;
}) {
  const colors: Record<string, string> = {
    indigo: "bg-indigo-50 text-indigo-600",
    sky: "bg-sky-50 text-sky-600",
    violet: "bg-violet-50 text-violet-600",
    emerald: "bg-emerald-50 text-emerald-600",
  };
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <div className={`rounded-xl p-2.5 ${colors[color]}`}>{icon}</div>
      </div>
      <h3 className="heading-font mt-4 text-3xl font-extrabold text-slate-900">{value}</h3>
      <p className="mt-2 text-xs text-slate-400">{note}</p>
    </div>
  );
}

function QuickLink({
  icon,
  title,
  desc,
  onClick,
  color,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  onClick: () => void;
  color: string;
}) {
  const colors: Record<string, string> = {
    indigo: "bg-indigo-50 text-indigo-600",
    sky: "bg-sky-50 text-sky-600",
    violet: "bg-violet-50 text-violet-600",
  };
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-4 rounded-2xl border border-slate-100 p-4 text-left transition hover:border-indigo-100 hover:bg-indigo-50/30"
    >
      <div className={`rounded-xl p-3 ${colors[color]}`}>{icon}</div>
      <div className="flex-1">
        <p className="text-sm font-bold text-slate-800">{title}</p>
        <p className="mt-1 text-xs text-slate-400">{desc}</p>
      </div>
      <ArrowRight className="text-slate-300" size={17} />
    </button>
  );
}

export default App;

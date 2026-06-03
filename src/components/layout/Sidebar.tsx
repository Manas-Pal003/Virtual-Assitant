import { Link, useLocation } from "react-router-dom";

const navList = [
  { name: "Dashboard", path: "/dashboard", icon: "🏠" },
  { name: "AI Chat", path: "/dashboard/chat", icon: "🤖" },
  { name: "Tasks", path: "/dashboard/tasks", icon: "✅" },
  { name: "Notes", path: "/dashboard/notes", icon: "📌" },
  { name: "Documents", path: "/dashboard/files", icon: "📄" },
  { name: "Settings", path: "/dashboard/settings", icon: "⚙️" },
];

const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="hidden w-72 border-r border-white/10 bg-white/[0.03] px-5 py-6 backdrop-blur-xl lg:block shrink-0 h-screen overflow-y-auto">
      <div className="mb-10 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 font-bold shadow-lg shadow-blue-500/30">
          VA
        </div>
        <div>
          <h1 className="text-lg font-bold">Virtual AI</h1>
          <p className="text-xs text-slate-400">Assistant Dashboard</p>
        </div>
      </div>

      <nav className="space-y-2">
        {navList.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all ${
                isActive
                  ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/20"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span>{item.icon}</span>
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="mt-10 rounded-3xl border border-white/10 bg-gradient-to-br from-blue-500/20 to-cyan-500/10 p-5">
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
          ✨
        </div>
        <h3 className="font-semibold">Upgrade Workspace</h3>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          Unlock advanced AI tools, file search, and team productivity.
        </p>
        <button className="mt-5 w-full rounded-2xl bg-white px-4 py-3 text-sm font-bold text-slate-950 transition-all hover:bg-slate-100">
          Upgrade Now
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;

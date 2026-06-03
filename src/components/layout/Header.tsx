import { useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();

  const getPageInfo = () => {
    switch (location.pathname) {
      case "/dashboard/notes":
        return { title: "Notes & Memory", subtitle: "Knowledge Workspace" };
      case "/dashboard/tasks":
        return { title: "Task Management", subtitle: "Prioritize your work" };
      case "/dashboard/chat":
        return { title: "AI Chat", subtitle: "Ask anything" };
      case "/dashboard/files":
        return { title: "Files & Documents", subtitle: "Document workspace" };
      case "/dashboard/settings":
        return { title: "Settings", subtitle: "Manage your preferences" };
      default:
        return { title: "AI Assistant Dashboard", subtitle: "Welcome back 👋" };
    }
  };

  const { title, subtitle } = getPageInfo();

  return (
    <header className="shrink-0 border-b border-white/10 bg-slate-950/80 px-5 py-5 backdrop-blur-xl lg:px-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-slate-400">{subtitle}</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight md:text-3xl">
            {title}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300 md:block">
            Search anything...
          </div>

          <button className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
            🔔
          </button>

          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-sm font-bold">
            AC
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

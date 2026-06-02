// src/Pages/dashboard/Dashboard.tsx
import { Link } from "react-router-dom";

const stats = [
  { title: "Total Conversations", value: "248", change: "+18%", icon: "💬" },
  { title: "Tasks Completed", value: "126", change: "+24%", icon: "✅" },
  { title: "Uploaded Files", value: "42", change: "+9%", icon: "📄" },
  { title: "AI Usage", value: "8.4k", change: "+31%", icon: "⚡" },
];

const recentChats = [
  { title: "Website proposal summary", time: "10 min ago", status: "Completed" },
  { title: "React project planning", time: "28 min ago", status: "Active" },
  { title: "Invoice document Q&A", time: "1 hour ago", status: "Completed" },
  { title: "Client email writing", time: "2 hours ago", status: "Completed" },
];

const tasks = [
  { title: "Prepare project documentation", priority: "High", due: "Today" },
  { title: "Review uploaded client brief", priority: "Medium", due: "Tomorrow" },
  { title: "Create website content outline", priority: "Low", due: "Friday" },
];

const quickActions = [
  { title: "Start AI Chat", description: "Ask your assistant anything", icon: "🤖" },
  { title: "Upload Document", description: "Analyze PDF or text files", icon: "📤" },
  { title: "Create Task", description: "Plan your work quickly", icon: "📝" },
  { title: "Save Note", description: "Store important ideas", icon: "📌" },
];

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="hidden w-72 border-r border-white/10 bg-white/[0.03] px-5 py-6 backdrop-blur-xl lg:block">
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
            {[
              "Dashboard",
              "AI Chat",
              "Tasks",
              "Notes",
              "Documents",
              "Settings",
            ].map((item, index) => (
              <a
                key={item}
                href="#"
                className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all ${
                  index === 0
                    ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/20"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span>
                  {index === 0
                    ? "🏠"
                    : index === 1
                    ? "🤖"
                    : index === 2
                    ? "✅"
                    : index === 3
                    ? "📌"
                    : index === 4
                    ? "📄"
                    : "⚙️"}
                </span>
                {item}
              </a>
            ))}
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

        {/* Main Content */}
        <main className="flex-1 overflow-hidden">
          {/* Topbar */}
          <header className="border-b border-white/10 bg-slate-950/80 px-5 py-5 backdrop-blur-xl lg:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm text-slate-400">Welcome back 👋</p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight md:text-3xl">
                  AI Assistant Dashboard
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

          <div className="px-5 py-6 lg:px-8">
            {/* Hero Section */}
            <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-blue-600 via-blue-700 to-slate-900 p-6 shadow-2xl shadow-blue-950/40 md:p-8">
              <div className="absolute right-[-80px] top-[-80px] h-72 w-72 rounded-full bg-cyan-400/30 blur-3xl" />
              <div className="absolute bottom-[-90px] left-1/2 h-72 w-72 rounded-full bg-indigo-500/30 blur-3xl" />

              <div className="relative z-10 grid gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-center">
                <div>
                  <div className="mb-5 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-cyan-100 backdrop-blur-md">
                    Smart AI Workspace
                  </div>

                  <h1 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight md:text-5xl">
                    Manage chats, tasks, notes, and documents from one smart
                    assistant.
                  </h1>

                  <p className="mt-5 max-w-2xl text-base leading-7 text-blue-100">
                    Use your virtual assistant to generate ideas, summarize
                    files, organize tasks, and improve your daily workflow.
                  </p>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <Link
                      to="/dashboard/chat"
                      className="rounded-2xl bg-white px-6 py-4 text-sm font-bold text-slate-950 shadow-lg transition hover:-translate-y-0.5 hover:bg-slate-100"
                    >
                      Start New Chat
                    </Link>

                    <button className="rounded-2xl border border-white/20 bg-white/10 px-6 py-4 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/15">
                      Upload File
                    </button>
                  </div>
                </div>

                <div className="rounded-[28px] border border-white/15 bg-white/10 p-5 backdrop-blur-xl">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <p className="text-sm text-blue-100">AI Performance</p>
                      <h3 className="mt-1 text-2xl font-bold">94%</h3>
                    </div>
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-2xl">
                      ⚡
                    </div>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-white/15">
                    <div className="h-full w-[94%] rounded-full bg-cyan-300" />
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-white/10 p-4">
                      <p className="text-xs text-blue-100">Response Time</p>
                      <h4 className="mt-1 font-bold">1.2s</h4>
                    </div>
                    <div className="rounded-2xl bg-white/10 p-4">
                      <p className="text-xs text-blue-100">Accuracy</p>
                      <h4 className="mt-1 font-bold">High</h4>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Stats */}
            <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl transition-all hover:-translate-y-1 hover:bg-white/[0.07]"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-xl">
                      {item.icon}
                    </div>
                    <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-bold text-emerald-300">
                      {item.change}
                    </span>
                  </div>

                  <p className="text-sm text-slate-400">{item.title}</p>
                  <h3 className="mt-2 text-3xl font-bold">{item.value}</h3>
                </div>
              ))}
            </section>

            {/* Main Grid */}
            <section className="mt-6 grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
              {/* Left Column */}
              <div className="space-y-6">
                {/* Quick Actions */}
                <div className="rounded-[30px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl md:p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold">Quick Actions</h3>
                      <p className="mt-1 text-sm text-slate-400">
                        Start common assistant tasks instantly.
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {quickActions.map((action) => (
                      <button
                        key={action.title}
                        className="group rounded-3xl border border-white/10 bg-slate-900/70 p-5 text-left transition-all hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-500/10"
                      >
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-xl transition group-hover:bg-blue-500/20">
                          {action.icon}
                        </div>
                        <h4 className="font-bold text-white">
                          {action.title}
                        </h4>
                        <p className="mt-2 text-sm leading-6 text-slate-400">
                          {action.description}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Recent Conversations */}
                <div className="rounded-[30px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl md:p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold">Recent Conversations</h3>
                      <p className="mt-1 text-sm text-slate-400">
                        Latest AI assistant activity.
                      </p>
                    </div>

                    <button className="rounded-xl bg-white/10 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/15">
                      View All
                    </button>
                  </div>

                  <div className="space-y-3">
                    {recentChats.map((chat) => (
                      <div
                        key={chat.title}
                        className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-slate-900/70 p-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-200">
                            💬
                          </div>
                          <div>
                            <h4 className="font-semibold text-white">
                              {chat.title}
                            </h4>
                            <p className="mt-1 text-sm text-slate-400">
                              {chat.time}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`w-fit rounded-full px-3 py-1 text-xs font-bold ${
                            chat.status === "Active"
                              ? "bg-cyan-400/10 text-cyan-300"
                              : "bg-emerald-400/10 text-emerald-300"
                          }`}
                        >
                          {chat.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                {/* Assistant Card */}
                <div className="rounded-[30px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
                  <div className="mb-5 flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-2xl shadow-lg shadow-blue-500/30">
                      🤖
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">AI Assistant</h3>
                      <p className="text-sm text-slate-400">Online now</p>
                    </div>
                  </div>

                  <div className="rounded-3xl bg-slate-900/80 p-5">
                    <p className="text-sm leading-7 text-slate-300">
                      Hello! I can help you write content, summarize documents,
                      create tasks, prepare proposals, and answer questions.
                    </p>
                  </div>

                  <button className="mt-5 w-full rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-blue-500/30 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/40">
                    Open Assistant
                  </button>
                </div>

                {/* Tasks */}
                <div className="rounded-[30px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold">Upcoming Tasks</h3>
                      <p className="mt-1 text-sm text-slate-400">
                        Your next priorities.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {tasks.map((task) => (
                      <div
                        key={task.title}
                        className="rounded-2xl border border-white/10 bg-slate-900/70 p-4"
                      >
                        <div className="mb-3 flex items-start justify-between gap-3">
                          <h4 className="font-semibold leading-6 text-white">
                            {task.title}
                          </h4>
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-bold ${
                              task.priority === "High"
                                ? "bg-red-400/10 text-red-300"
                                : task.priority === "Medium"
                                ? "bg-yellow-400/10 text-yellow-300"
                                : "bg-emerald-400/10 text-emerald-300"
                            }`}
                          >
                            {task.priority}
                          </span>
                        </div>
                        <p className="text-sm text-slate-400">Due: {task.due}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Storage */}
                <div className="rounded-[30px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold">Storage</h3>
                      <p className="mt-1 text-sm text-slate-400">
                        Document upload usage.
                      </p>
                    </div>
                    <span className="text-sm font-bold text-cyan-300">68%</span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" />
                  </div>

                  <p className="mt-4 text-sm text-slate-400">
                    6.8 GB used of 10 GB available.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
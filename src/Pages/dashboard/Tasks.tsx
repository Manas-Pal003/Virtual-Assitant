// src/Pages/dashboard/Tasks.tsx

import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

type TaskStatus = "Pending" | "In Progress" | "Completed";
type TaskPriority = "High" | "Medium" | "Low";

type Task = {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
  category: string;
};

const initialTasks: Task[] = [
  {
    id: 1,
    title: "Prepare virtual assistant project documentation",
    description:
      "Create the full project document with features, database, APIs, and development roadmap.",
    status: "In Progress",
    priority: "High",
    dueDate: "Today",
    category: "Documentation",
  },
  {
    id: 2,
    title: "Design AI chat interface",
    description:
      "Create a modern chat screen with conversation list, message bubbles, and input area.",
    status: "Completed",
    priority: "High",
    dueDate: "Today",
    category: "UI Design",
  },
  {
    id: 3,
    title: "Create backend folder structure",
    description:
      "Set up Express controllers, routes, services, middlewares, and config files.",
    status: "Pending",
    priority: "Medium",
    dueDate: "Tomorrow",
    category: "Backend",
  },
  {
    id: 4,
    title: "Add document upload module",
    description:
      "Build the document upload page for PDF, DOCX, and text file processing.",
    status: "Pending",
    priority: "Medium",
    dueDate: "Friday",
    category: "Documents",
  },
  {
    id: 5,
    title: "Connect OpenAI API",
    description:
      "Create API service for AI responses and connect it with the frontend chat page.",
    status: "Pending",
    priority: "High",
    dueDate: "Next Week",
    category: "AI Integration",
  },
];

const statusOptions: TaskStatus[] = ["Pending", "In Progress", "Completed"];

const Tasks = () => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | TaskStatus>("All");
  const [showModal, setShowModal] = useState(false);

  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    priority: "Medium" as TaskPriority,
    dueDate: "",
    category: "",
  });

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase()) ||
        task.category.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || task.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [tasks, search, statusFilter]);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.status === "Completed").length;
  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;
  const pendingTasks = tasks.filter((task) => task.status === "Pending").length;

  const handleAddTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!newTask.title.trim()) return;

    const task: Task = {
      id: Date.now(),
      title: newTask.title,
      description: newTask.description,
      status: "Pending",
      priority: newTask.priority,
      dueDate: newTask.dueDate || "No due date",
      category: newTask.category || "General",
    };

    setTasks((prev) => [task, ...prev]);

    setNewTask({
      title: "",
      description: "",
      priority: "Medium",
      dueDate: "",
      category: "",
    });

    setShowModal(false);
  };

  const updateTaskStatus = (taskId: number, status: TaskStatus) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === taskId ? { ...task, status } : task))
    );
  };

  const deleteTask = (taskId: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  };

  const getPriorityClass = (priority: TaskPriority) => {
    if (priority === "High") return "bg-red-400/10 text-red-300";
    if (priority === "Medium") return "bg-yellow-400/10 text-yellow-300";
    return "bg-emerald-400/10 text-emerald-300";
  };

  const getStatusClass = (status: TaskStatus) => {
    if (status === "Completed") return "bg-emerald-400/10 text-emerald-300";
    if (status === "In Progress") return "bg-cyan-400/10 text-cyan-300";
    return "bg-slate-400/10 text-slate-300";
  };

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
            <Link
              to="/dashboard"
              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-300 transition-all hover:bg-white/10 hover:text-white"
            >
              <span>🏠</span>
              Dashboard
            </Link>

            <Link
              to="/dashboard/chat"
              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-300 transition-all hover:bg-white/10 hover:text-white"
            >
              <span>🤖</span>
              AI Chat
            </Link>

            <Link
              to="/dashboard/tasks"
              className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-3 text-sm font-medium text-white shadow-lg shadow-blue-500/20"
            >
              <span>✅</span>
              Tasks
            </Link>

            <Link
              to="/dashboard/notes"
              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-300 transition-all hover:bg-white/10 hover:text-white"
            >
              <span>📌</span>
              Notes
            </Link>

            <Link
              to="/dashboard/documents"
              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-300 transition-all hover:bg-white/10 hover:text-white"
            >
              <span>📄</span>
              Documents
            </Link>

            <Link
              to="/dashboard/settings"
              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-300 transition-all hover:bg-white/10 hover:text-white"
            >
              <span>⚙️</span>
              Settings
            </Link>
          </nav>

          <div className="mt-10 rounded-3xl border border-white/10 bg-gradient-to-br from-blue-500/20 to-cyan-500/10 p-5">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
              ✅
            </div>
            <h3 className="font-semibold">Task Assistant</h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Manage work, priorities, due dates, and AI-generated tasks.
            </p>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 overflow-hidden">
          {/* Header */}
          <header className="border-b border-white/10 bg-slate-950/80 px-5 py-5 backdrop-blur-xl lg:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm text-slate-400">Project Productivity</p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight md:text-3xl">
                  Task Management
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowModal(true)}
                  className="rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/30 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/40"
                >
                  + Add Task
                </button>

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
            {/* Hero */}
            <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-blue-600 via-blue-700 to-slate-900 p-6 shadow-2xl shadow-blue-950/40 md:p-8">
              <div className="absolute right-[-90px] top-[-90px] h-72 w-72 rounded-full bg-cyan-400/30 blur-3xl" />
              <div className="absolute bottom-[-100px] left-1/2 h-72 w-72 rounded-full bg-indigo-500/30 blur-3xl" />

              <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <div className="mb-5 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-cyan-100 backdrop-blur-md">
                    Smart Task Workspace
                  </div>

                  <h1 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight md:text-5xl">
                    Organize tasks, track priorities, and manage your work faster.
                  </h1>

                  <p className="mt-5 max-w-2xl text-base leading-7 text-blue-100">
                    Create tasks manually or later generate them directly from AI
                    conversations, documents, and project notes.
                  </p>
                </div>

                <div className="rounded-[28px] border border-white/15 bg-white/10 p-5 backdrop-blur-xl lg:w-80">
                  <p className="text-sm text-blue-100">Completion Progress</p>
                  <h3 className="mt-1 text-3xl font-bold">
                    {totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0}%
                  </h3>

                  <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/15">
                    <div
                      className="h-full rounded-full bg-cyan-300"
                      style={{
                        width: `${
                          totalTasks
                            ? Math.round((completedTasks / totalTasks) * 100)
                            : 0
                        }%`,
                      }}
                    />
                  </div>

                  <p className="mt-4 text-sm text-blue-100">
                    {completedTasks} of {totalTasks} tasks completed
                  </p>
                </div>
              </div>
            </section>

            {/* Stats */}
            <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/15 text-xl">
                  📋
                </div>
                <p className="text-sm text-slate-400">Total Tasks</p>
                <h3 className="mt-2 text-3xl font-bold">{totalTasks}</h3>
              </div>

              <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/15 text-xl">
                  ⚡
                </div>
                <p className="text-sm text-slate-400">In Progress</p>
                <h3 className="mt-2 text-3xl font-bold">{inProgressTasks}</h3>
              </div>

              <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-xl">
                  ✅
                </div>
                <p className="text-sm text-slate-400">Completed</p>
                <h3 className="mt-2 text-3xl font-bold">{completedTasks}</h3>
              </div>

              <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-500/15 text-xl">
                  ⏳
                </div>
                <p className="text-sm text-slate-400">Pending</p>
                <h3 className="mt-2 text-3xl font-bold">{pendingTasks}</h3>
              </div>
            </section>

            {/* Filters */}
            <section className="mt-6 rounded-[30px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h3 className="text-xl font-bold">All Tasks</h3>
                  <p className="mt-1 text-sm text-slate-400">
                    Search, filter, update, and delete your tasks.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search tasks..."
                    className="h-[48px] rounded-2xl border border-white/10 bg-slate-900/80 px-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-400/50"
                  />

                  <select
                    value={statusFilter}
                    onChange={(e) =>
                      setStatusFilter(e.target.value as "All" | TaskStatus)
                    }
                    className="h-[48px] rounded-2xl border border-white/10 bg-slate-900/80 px-4 text-sm text-white outline-none focus:border-blue-400/50"
                  >
                    <option value="All">All Status</option>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              {/* Task Cards */}
              <div className="mt-6 grid gap-4 xl:grid-cols-2">
                {filteredTasks.map((task) => (
                  <div
                    key={task.id}
                    className="rounded-[26px] border border-white/10 bg-slate-900/70 p-5 transition-all hover:-translate-y-1 hover:border-blue-400/40 hover:bg-slate-900"
                  >
                    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="mb-3 flex flex-wrap gap-2">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-bold ${getPriorityClass(
                              task.priority
                            )}`}
                          >
                            {task.priority}
                          </span>

                          <span
                            className={`rounded-full px-3 py-1 text-xs font-bold ${getStatusClass(
                              task.status
                            )}`}
                          >
                            {task.status}
                          </span>

                          <span className="rounded-full bg-blue-400/10 px-3 py-1 text-xs font-bold text-blue-300">
                            {task.category}
                          </span>
                        </div>

                        <h4 className="text-lg font-bold leading-7 text-white">
                          {task.title}
                        </h4>
                      </div>

                      <button
                        onClick={() => deleteTask(task.id)}
                        className="rounded-xl border border-red-400/20 bg-red-400/10 px-3 py-2 text-sm font-bold text-red-300 transition hover:bg-red-400/20"
                      >
                        Delete
                      </button>
                    </div>

                    <p className="text-sm leading-6 text-slate-400">
                      {task.description}
                    </p>

                    <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-sm text-slate-400">
                        Due:{" "}
                        <span className="font-semibold text-slate-200">
                          {task.dueDate}
                        </span>
                      </p>

                      <select
                        value={task.status}
                        onChange={(e) =>
                          updateTaskStatus(task.id, e.target.value as TaskStatus)
                        }
                        className="h-[42px] rounded-2xl border border-white/10 bg-slate-950 px-3 text-sm text-white outline-none focus:border-blue-400/50"
                      >
                        {statusOptions.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>

              {filteredTasks.length === 0 && (
                <div className="mt-8 rounded-[26px] border border-white/10 bg-slate-900/70 p-10 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-2xl">
                    🔍
                  </div>
                  <h4 className="text-lg font-bold">No tasks found</h4>
                  <p className="mt-2 text-sm text-slate-400">
                    Try changing the search keyword or status filter.
                  </p>
                </div>
              )}
            </section>
          </div>
        </main>
      </div>

      {/* Add Task Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
          <div className="w-full max-w-xl rounded-[30px] border border-white/10 bg-slate-950 p-6 shadow-2xl">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-2xl font-bold">Create New Task</h3>
                <p className="mt-1 text-sm text-slate-400">
                  Add a new task to your assistant workspace.
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-bold text-white hover:bg-white/10"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddTask} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Task Title
                </label>
                <input
                  type="text"
                  value={newTask.title}
                  onChange={(e) =>
                    setNewTask((prev) => ({ ...prev, title: e.target.value }))
                  }
                  placeholder="Enter task title"
                  className="h-[52px] w-full rounded-2xl border border-white/10 bg-slate-900 px-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-400/50"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Description
                </label>
                <textarea
                  value={newTask.description}
                  onChange={(e) =>
                    setNewTask((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  placeholder="Write task description"
                  rows={4}
                  className="w-full resize-none rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-400/50"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-300">
                    Priority
                  </label>
                  <select
                    value={newTask.priority}
                    onChange={(e) =>
                      setNewTask((prev) => ({
                        ...prev,
                        priority: e.target.value as TaskPriority,
                      }))
                    }
                    className="h-[52px] w-full rounded-2xl border border-white/10 bg-slate-900 px-4 text-sm text-white outline-none focus:border-blue-400/50"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-300">
                    Due Date
                  </label>
                  <input
                    type="text"
                    value={newTask.dueDate}
                    onChange={(e) =>
                      setNewTask((prev) => ({
                        ...prev,
                        dueDate: e.target.value,
                      }))
                    }
                    placeholder="Today"
                    className="h-[52px] w-full rounded-2xl border border-white/10 bg-slate-900 px-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-400/50"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-300">
                    Category
                  </label>
                  <input
                    type="text"
                    value={newTask.category}
                    onChange={(e) =>
                      setNewTask((prev) => ({
                        ...prev,
                        category: e.target.value,
                      }))
                    }
                    placeholder="Design"
                    className="h-[52px] w-full rounded-2xl border border-white/10 bg-slate-900 px-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-400/50"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-3 sm:flex-row">
                <button
                  type="submit"
                  className="flex-1 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-blue-500/30 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/40"
                >
                  Create Task
                </button>

                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasks;
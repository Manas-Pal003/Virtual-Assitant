// src/Pages/admin/AdminDashboard.tsx

import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  Bot,
  CheckCircle2,
  CreditCard,
  Database,
  FileText,
  Gauge,
  LayoutDashboard,
  MessageSquareText,
  Search,
  Server,
  Settings,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type UserRole = "Admin" | "Manager" | "User";
type UserStatus = "Active" | "Inactive" | "Suspended";

type User = {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  plan: "Free" | "Pro" | "Enterprise";
  joined: string;
};

const users: User[] = [
  {
    id: 1,
    name: "Auto Computation",
    email: "autocomputation123@gmail.com",
    role: "Admin",
    status: "Active",
    plan: "Enterprise",
    joined: "Today",
  },
  {
    id: 2,
    name: "Riya Sharma",
    email: "riya@example.com",
    role: "Manager",
    status: "Active",
    plan: "Pro",
    joined: "Yesterday",
  },
  {
    id: 3,
    name: "John Miller",
    email: "john@example.com",
    role: "User",
    status: "Active",
    plan: "Free",
    joined: "2 days ago",
  },
  {
    id: 4,
    name: "Sarah Wilson",
    email: "sarah@example.com",
    role: "User",
    status: "Inactive",
    plan: "Pro",
    joined: "5 days ago",
  },
  {
    id: 5,
    name: "David Smith",
    email: "david@example.com",
    role: "Manager",
    status: "Suspended",
    plan: "Free",
    joined: "1 week ago",
  },
];

const activityLogs = [
  {
    title: "New user registered",
    description: "Riya Sharma created a new workspace account.",
    time: "10 minutes ago",
    icon: Users,
  },
  {
    title: "AI usage spike detected",
    description: "Chat requests increased by 31% in the last 24 hours.",
    time: "32 minutes ago",
    icon: Bot,
  },
  {
    title: "File analysis completed",
    description: "12 uploaded files were processed successfully.",
    time: "1 hour ago",
    icon: FileText,
  },
  {
    title: "System backup completed",
    description: "Database backup finished without errors.",
    time: "2 hours ago",
    icon: Database,
  },
];

const modules = [
  {
    name: "AI Chat",
    usage: 84,
    requests: "8.4k",
    icon: MessageSquareText,
  },
  {
    name: "Tasks",
    usage: 66,
    requests: "2.1k",
    icon: CheckCircle2,
  },
  {
    name: "Notes",
    usage: 58,
    requests: "1.7k",
    icon: FileText,
  },
  {
    name: "Files",
    usage: 72,
    requests: "4.2k",
    icon: Database,
  },
];

const AdminDashboard = () => {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<"All" | UserRole>("All");

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        user.name.toLowerCase().includes(keyword) ||
        user.email.toLowerCase().includes(keyword) ||
        user.plan.toLowerCase().includes(keyword);

      const matchesRole = roleFilter === "All" || user.role === roleFilter;

      return matchesSearch && matchesRole;
    });
  }, [search, roleFilter]);

  const getStatusClass = (status: UserStatus) => {
    if (status === "Active") {
      return "border-emerald-500/30 bg-emerald-500/10 text-emerald-300";
    }

    if (status === "Inactive") {
      return "border-yellow-500/30 bg-yellow-500/10 text-yellow-300";
    }

    return "border-red-500/30 bg-red-500/10 text-red-300";
  };

  const getRoleClass = (role: UserRole) => {
    if (role === "Admin") {
      return "border-purple-500/30 bg-purple-500/10 text-purple-300";
    }

    if (role === "Manager") {
      return "border-blue-500/30 bg-blue-500/10 text-blue-300";
    }

    return "border-slate-500/30 bg-slate-500/10 text-slate-300";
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
              <p className="text-xs text-slate-400">Admin Console</p>
            </div>
          </div>

          <nav className="space-y-2">
            <Button
              asChild
              className="w-full justify-start rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/20"
            >
              <Link to="/admin/dashboard">
                <LayoutDashboard className="mr-2 h-4 w-4" />
                Admin Dashboard
              </Link>
            </Button>

            <Button
              asChild
              variant="ghost"
              className="w-full justify-start rounded-2xl text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <Link to="/dashboard">
                <Gauge className="mr-2 h-4 w-4" />
                User Dashboard
              </Link>
            </Button>

            <Button
              asChild
              variant="ghost"
              className="w-full justify-start rounded-2xl text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <Link to="/dashboard/chat">
                <Bot className="mr-2 h-4 w-4" />
                AI Chat
              </Link>
            </Button>

            <Button
              asChild
              variant="ghost"
              className="w-full justify-start rounded-2xl text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <Link to="/dashboard/files">
                <FileText className="mr-2 h-4 w-4" />
                Files
              </Link>
            </Button>

            <Button
              asChild
              variant="ghost"
              className="w-full justify-start rounded-2xl text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <Link to="/dashboard/settings">
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </Link>
            </Button>
          </nav>

          <Card className="mt-10 rounded-3xl border-white/10 bg-gradient-to-br from-blue-500/20 to-cyan-500/10 text-white">
            <CardHeader>
              <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
                <ShieldCheck className="h-5 w-5" />
              </div>

              <CardTitle className="text-base">Admin Control</CardTitle>

              <CardDescription className="text-slate-300">
                Monitor users, AI usage, billing, files, and system health.
              </CardDescription>
            </CardHeader>
          </Card>
        </aside>

        {/* Main */}
        <main className="flex-1 overflow-hidden">
          {/* Header */}
          <header className="border-b border-white/10 bg-slate-950/80 px-5 py-5 backdrop-blur-xl lg:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm text-slate-400">Admin Control Center</p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight md:text-3xl">
                  Admin Dashboard
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <Badge className="rounded-full bg-emerald-500/10 px-4 py-2 text-emerald-300 hover:bg-emerald-500/10">
                  <Activity className="mr-2 h-4 w-4" />
                  System Online
                </Badge>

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

              <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_360px] lg:items-center">
                <div>
                  <Badge className="mb-5 rounded-full border-white/20 bg-white/10 px-4 py-2 text-cyan-100 hover:bg-white/10">
                    SaaS Admin Intelligence
                  </Badge>

                  <h1 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight md:text-5xl">
                    Monitor users, AI usage, revenue, files, and system health.
                  </h1>

                  <p className="mt-5 max-w-2xl text-base leading-7 text-blue-100">
                    A complete admin dashboard for managing your AI virtual
                    assistant platform, user activity, subscriptions, storage,
                    and operational performance.
                  </p>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <Button className="rounded-2xl bg-white px-6 py-6 font-bold text-slate-950 hover:bg-slate-100">
                      <Users className="mr-2 h-4 w-4" />
                      Manage Users
                    </Button>

                    <Button
                      variant="outline"
                      className="rounded-2xl border-white/20 bg-white/10 px-6 py-6 font-bold text-white hover:bg-white/15 hover:text-white"
                    >
                      <Sparkles className="mr-2 h-4 w-4" />
                      View AI Usage
                    </Button>
                  </div>
                </div>

                <Card className="rounded-[28px] border-white/15 bg-white/10 text-white backdrop-blur-xl">
                  <CardHeader>
                    <CardDescription className="text-blue-100">
                      Platform Health
                    </CardDescription>
                    <CardTitle className="text-4xl">98.7%</CardTitle>
                  </CardHeader>

                  <CardContent>
                    <Progress value={98.7} className="h-3" />

                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <div className="rounded-2xl bg-white/10 p-4">
                        <p className="text-xs text-blue-100">Uptime</p>
                        <h4 className="mt-1 font-bold">99.9%</h4>
                      </div>

                      <div className="rounded-2xl bg-white/10 p-4">
                        <p className="text-xs text-blue-100">Latency</p>
                        <h4 className="mt-1 font-bold">124ms</h4>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Stats */}
            <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                {
                  title: "Total Users",
                  value: "1,248",
                  change: "+18%",
                  icon: <Users className="h-5 w-5" />,
                  bg: "bg-blue-500/15",
                },
                {
                  title: "AI Requests",
                  value: "84.2k",
                  change: "+31%",
                  icon: <Bot className="h-5 w-5" />,
                  bg: "bg-purple-500/15",
                },
                {
                  title: "Revenue",
                  value: "$12.8k",
                  change: "+22%",
                  icon: <Wallet className="h-5 w-5" />,
                  bg: "bg-emerald-500/15",
                },
                {
                  title: "Uploaded Files",
                  value: "4,286",
                  change: "+9%",
                  icon: <FileText className="h-5 w-5" />,
                  bg: "bg-cyan-500/15",
                },
              ].map((item) => (
                <Card
                  key={item.title}
                  className="rounded-[28px] border-white/10 bg-white/[0.04] text-white backdrop-blur-xl transition hover:-translate-y-1 hover:bg-white/[0.07]"
                >
                  <CardContent className="p-5">
                    <div className="mb-5 flex items-center justify-between">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.bg}`}
                      >
                        {item.icon}
                      </div>

                      <Badge className="rounded-full bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/10">
                        {item.change}
                      </Badge>
                    </div>

                    <p className="text-sm text-slate-400">{item.title}</p>
                    <h3 className="mt-2 text-3xl font-bold">{item.value}</h3>
                  </CardContent>
                </Card>
              ))}
            </section>

            {/* Tabs */}
            <Tabs defaultValue="overview" className="mt-6">
              <TabsList className="grid h-auto grid-cols-2 gap-2 rounded-[24px] border border-white/10 bg-white/[0.04] p-2 md:grid-cols-4">
                <TabsTrigger
                  value="overview"
                  className="rounded-2xl data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                >
                  Overview
                </TabsTrigger>

                <TabsTrigger
                  value="users"
                  className="rounded-2xl data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                >
                  Users
                </TabsTrigger>

                <TabsTrigger
                  value="usage"
                  className="rounded-2xl data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                >
                  AI Usage
                </TabsTrigger>

                <TabsTrigger
                  value="system"
                  className="rounded-2xl data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                >
                  System
                </TabsTrigger>
              </TabsList>

              {/* Overview */}
              <TabsContent value="overview" className="mt-6">
                <section className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
                  <Card className="rounded-[30px] border-white/10 bg-white/[0.04] text-white backdrop-blur-xl">
                    <CardHeader>
                      <CardTitle>Platform Modules</CardTitle>
                      <CardDescription className="text-slate-400">
                        Usage performance across major product modules.
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-5">
                      {modules.map((module) => {
                        const Icon = module.icon;

                        return (
                          <div
                            key={module.name}
                            className="rounded-2xl border border-white/10 bg-slate-900/70 p-4"
                          >
                            <div className="mb-4 flex items-center justify-between gap-4">
                              <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-300">
                                  <Icon className="h-5 w-5" />
                                </div>

                                <div>
                                  <p className="font-semibold">
                                    {module.name}
                                  </p>
                                  <p className="text-sm text-slate-400">
                                    {module.requests} requests
                                  </p>
                                </div>
                              </div>

                              <span className="text-sm font-bold text-cyan-300">
                                {module.usage}%
                              </span>
                            </div>

                            <Progress value={module.usage} className="h-2" />
                          </div>
                        );
                      })}
                    </CardContent>
                  </Card>

                  <Card className="rounded-[30px] border-white/10 bg-white/[0.04] text-white backdrop-blur-xl">
                    <CardHeader>
                      <CardTitle>Recent Activity</CardTitle>
                      <CardDescription className="text-slate-400">
                        Latest admin and system activity.
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      {activityLogs.map((activity) => {
                        const Icon = activity.icon;

                        return (
                          <div
                            key={activity.title}
                            className="flex gap-4 rounded-2xl border border-white/10 bg-slate-900/70 p-4"
                          >
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
                              <Icon className="h-4 w-4" />
                            </div>

                            <div>
                              <p className="font-semibold">{activity.title}</p>
                              <p className="mt-1 text-sm leading-6 text-slate-400">
                                {activity.description}
                              </p>
                              <p className="mt-2 text-xs text-slate-500">
                                {activity.time}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </CardContent>
                  </Card>
                </section>
              </TabsContent>

              {/* Users */}
              <TabsContent value="users" className="mt-6">
                <Card className="rounded-[30px] border-white/10 bg-white/[0.04] text-white backdrop-blur-xl">
                  <CardHeader>
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                      <div>
                        <CardTitle>User Management</CardTitle>
                        <CardDescription className="mt-1 text-slate-400">
                          Search, filter, and monitor platform users.
                        </CardDescription>
                      </div>

                      <div className="flex flex-col gap-3 sm:flex-row">
                        <div className="relative">
                          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                          <Input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search users..."
                            className="h-12 rounded-2xl border-white/10 bg-slate-900/80 pl-11 text-white placeholder:text-slate-500 focus-visible:ring-blue-500/30"
                          />
                        </div>

                        <Select
                          value={roleFilter}
                          onValueChange={(value) =>
                            setRoleFilter(value as "All" | UserRole)
                          }
                        >
                          <SelectTrigger className="h-12 rounded-2xl border-white/10 bg-slate-900/80 text-white focus:ring-blue-500/30 sm:w-[170px]">
                            <SelectValue />
                          </SelectTrigger>

                          <SelectContent>
                            <SelectItem value="All">All Roles</SelectItem>
                            <SelectItem value="Admin">Admin</SelectItem>
                            <SelectItem value="Manager">Manager</SelectItem>
                            <SelectItem value="User">User</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <div className="overflow-hidden rounded-2xl border border-white/10">
                      <Table>
                        <TableHeader className="bg-slate-900/80">
                          <TableRow className="border-white/10 hover:bg-transparent">
                            <TableHead className="text-slate-300">
                              User
                            </TableHead>
                            <TableHead className="text-slate-300">
                              Role
                            </TableHead>
                            <TableHead className="text-slate-300">
                              Status
                            </TableHead>
                            <TableHead className="text-slate-300">
                              Plan
                            </TableHead>
                            <TableHead className="text-slate-300">
                              Joined
                            </TableHead>
                            <TableHead className="text-right text-slate-300">
                              Action
                            </TableHead>
                          </TableRow>
                        </TableHeader>

                        <TableBody>
                          {filteredUsers.map((user) => (
                            <TableRow
                              key={user.id}
                              className="border-white/10 hover:bg-white/[0.03]"
                            >
                              <TableCell>
                                <div className="flex items-center gap-3">
                                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-xs font-bold">
                                    {user.name
                                      .split(" ")
                                      .map((word) => word[0])
                                      .join("")
                                      .slice(0, 2)}
                                  </div>

                                  <div>
                                    <p className="font-semibold text-white">
                                      {user.name}
                                    </p>
                                    <p className="text-sm text-slate-400">
                                      {user.email}
                                    </p>
                                  </div>
                                </div>
                              </TableCell>

                              <TableCell>
                                <Badge
                                  variant="outline"
                                  className={getRoleClass(user.role)}
                                >
                                  {user.role}
                                </Badge>
                              </TableCell>

                              <TableCell>
                                <Badge
                                  variant="outline"
                                  className={getStatusClass(user.status)}
                                >
                                  {user.status}
                                </Badge>
                              </TableCell>

                              <TableCell className="text-slate-300">
                                {user.plan}
                              </TableCell>

                              <TableCell className="text-slate-400">
                                {user.joined}
                              </TableCell>

                              <TableCell className="text-right">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="rounded-xl border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white"
                                >
                                  View
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* AI Usage */}
              <TabsContent value="usage" className="mt-6">
                <section className="grid gap-6 xl:grid-cols-3">
                  <Card className="rounded-[30px] border-white/10 bg-white/[0.04] text-white backdrop-blur-xl xl:col-span-2">
                    <CardHeader>
                      <CardTitle>AI Usage Overview</CardTitle>
                      <CardDescription className="text-slate-400">
                        Request usage by day for the current week.
                      </CardDescription>
                    </CardHeader>

                    <CardContent>
                      <div className="flex h-72 items-end gap-4 rounded-[26px] border border-white/10 bg-slate-900/70 p-5">
                        {[42, 58, 72, 65, 88, 76, 94].map((height, index) => (
                          <div
                            key={index}
                            className="flex flex-1 flex-col items-center gap-3"
                          >
                            <div
                              className="w-full rounded-t-2xl bg-gradient-to-t from-blue-600 to-cyan-400"
                              style={{ height: `${height}%` }}
                            />
                            <span className="text-xs text-slate-500">
                              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][
                                index
                              ]}
                            </span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="rounded-[30px] border-white/10 bg-white/[0.04] text-white backdrop-blur-xl">
                    <CardHeader>
                      <CardTitle>AI Cost Summary</CardTitle>
                      <CardDescription className="text-slate-400">
                        Estimated monthly AI usage cost.
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                        <p className="text-sm text-slate-400">Total Tokens</p>
                        <h4 className="mt-2 text-2xl font-bold">12.4M</h4>
                      </div>

                      <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                        <p className="text-sm text-slate-400">
                          Estimated Cost
                        </p>
                        <h4 className="mt-2 text-2xl font-bold">$286.40</h4>
                      </div>

                      <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                        <p className="text-sm text-slate-400">
                          Avg. Response Time
                        </p>
                        <h4 className="mt-2 text-2xl font-bold">1.2s</h4>
                      </div>
                    </CardContent>
                  </Card>
                </section>
              </TabsContent>

              {/* System */}
              <TabsContent value="system" className="mt-6">
                <section className="grid gap-6 xl:grid-cols-3">
                  {[
                    {
                      title: "API Server",
                      description: "Express backend service",
                      status: "Healthy",
                      icon: <Server className="h-6 w-6" />,
                      progress: 98,
                    },
                    {
                      title: "Database",
                      description: "PostgreSQL main database",
                      status: "Healthy",
                      icon: <Database className="h-6 w-6" />,
                      progress: 91,
                    },
                    {
                      title: "Billing",
                      description: "Subscription and payment module",
                      status: "Stable",
                      icon: <CreditCard className="h-6 w-6" />,
                      progress: 87,
                    },
                  ].map((system) => (
                    <Card
                      key={system.title}
                      className="rounded-[30px] border-white/10 bg-white/[0.04] text-white backdrop-blur-xl"
                    >
                      <CardHeader>
                        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-300">
                          {system.icon}
                        </div>

                        <CardTitle>{system.title}</CardTitle>
                        <CardDescription className="text-slate-400">
                          {system.description}
                        </CardDescription>
                      </CardHeader>

                      <CardContent>
                        <div className="mb-4 flex items-center justify-between">
                          <Badge className="bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/10">
                            {system.status}
                          </Badge>

                          <span className="text-sm font-bold text-cyan-300">
                            {system.progress}%
                          </span>
                        </div>

                        <Progress value={system.progress} className="h-3" />
                      </CardContent>
                    </Card>
                  ))}
                </section>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
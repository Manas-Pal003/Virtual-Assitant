// src/Pages/admin/UsageReports.tsx

import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  BarChart3,
  Bot,
  CalendarDays,
  CreditCard,
  Database,
  Download,
  FileText,
  LayoutDashboard,
  MessageSquareText,
  Search,
  Settings,
  TrendingUp,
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

type UsageReport = {
  id: number;
  user: string;
  email: string;
  plan: "Free" | "Pro" | "Enterprise";
  aiRequests: number;
  filesUploaded: number;
  storageUsed: string;
  estimatedCost: string;
  lastActive: string;
};

const reports: UsageReport[] = [
  {
    id: 1,
    user: "Auto Computation",
    email: "autocomputation123@gmail.com",
    plan: "Enterprise",
    aiRequests: 8420,
    filesUploaded: 42,
    storageUsed: "4.2 GB",
    estimatedCost: "$86.40",
    lastActive: "Today",
  },
  {
    id: 2,
    user: "Riya Sharma",
    email: "riya@example.com",
    plan: "Pro",
    aiRequests: 3250,
    filesUploaded: 18,
    storageUsed: "1.8 GB",
    estimatedCost: "$34.20",
    lastActive: "Yesterday",
  },
  {
    id: 3,
    user: "John Miller",
    email: "john@example.com",
    plan: "Free",
    aiRequests: 720,
    filesUploaded: 4,
    storageUsed: "340 MB",
    estimatedCost: "$7.80",
    lastActive: "2 days ago",
  },
  {
    id: 4,
    user: "Sarah Wilson",
    email: "sarah@example.com",
    plan: "Pro",
    aiRequests: 2140,
    filesUploaded: 11,
    storageUsed: "980 MB",
    estimatedCost: "$22.50",
    lastActive: "4 days ago",
  },
];

const weeklyUsage = [
  { day: "Mon", value: 42 },
  { day: "Tue", value: 58 },
  { day: "Wed", value: 74 },
  { day: "Thu", value: 63 },
  { day: "Fri", value: 88 },
  { day: "Sat", value: 69 },
  { day: "Sun", value: 94 },
];

const UsageReports = () => {
  const [search, setSearch] = useState("");
  const [planFilter, setPlanFilter] = useState<"All" | UsageReport["plan"]>(
    "All"
  );

  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        report.user.toLowerCase().includes(keyword) ||
        report.email.toLowerCase().includes(keyword) ||
        report.plan.toLowerCase().includes(keyword);

      const matchesPlan = planFilter === "All" || report.plan === planFilter;

      return matchesSearch && matchesPlan;
    });
  }, [search, planFilter]);

  const totalRequests = reports.reduce((sum, item) => sum + item.aiRequests, 0);
  const totalFiles = reports.reduce((sum, item) => sum + item.filesUploaded, 0);
  const totalCost = reports.reduce(
    (sum, item) => sum + Number(item.estimatedCost.replace("$", "")),
    0
  );

  const getPlanClass = (plan: UsageReport["plan"]) => {
    if (plan === "Enterprise") {
      return "border-purple-500/30 bg-purple-500/10 text-purple-300";
    }

    if (plan === "Pro") {
      return "border-blue-500/30 bg-blue-500/10 text-blue-300";
    }

    return "border-slate-500/30 bg-slate-500/10 text-slate-300";
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="flex min-h-screen">
        {/* Admin Sidebar */}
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
              variant="ghost"
              className="w-full justify-start rounded-2xl text-slate-300 hover:bg-white/10 hover:text-white"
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
              <Link to="/admin/users">
                <Users className="mr-2 h-4 w-4" />
                Users
              </Link>
            </Button>

            <Button
              asChild
              className="w-full justify-start rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/20"
            >
              <Link to="/admin/usage-reports">
                <BarChart3 className="mr-2 h-4 w-4" />
                Usage Reports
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
                <Activity className="h-5 w-5" />
              </div>

              <CardTitle className="text-base">Usage Analytics</CardTitle>

              <CardDescription className="text-slate-300">
                Track AI requests, file usage, storage, and estimated platform cost.
              </CardDescription>
            </CardHeader>
          </Card>
        </aside>

        {/* Main */}
        <main className="flex-1 overflow-hidden">
          <header className="border-b border-white/10 bg-slate-950/80 px-5 py-5 backdrop-blur-xl lg:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm text-slate-400">Admin Analytics</p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight md:text-3xl">
                  Usage Reports
                </h2>
              </div>

              <Button className="rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-5 font-bold text-white shadow-lg shadow-blue-500/30 hover:from-blue-700 hover:to-cyan-600">
                <Download className="mr-2 h-4 w-4" />
                Export Report
              </Button>
            </div>
          </header>

          <div className="px-5 py-6 lg:px-8">
            {/* Hero */}
            <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-blue-600 via-blue-700 to-slate-900 p-6 shadow-2xl shadow-blue-950/40 md:p-8">
              <div className="absolute right-[-90px] top-[-90px] h-72 w-72 rounded-full bg-cyan-400/30 blur-3xl" />
              <div className="absolute bottom-[-100px] left-1/2 h-72 w-72 rounded-full bg-indigo-500/30 blur-3xl" />

              <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_340px] lg:items-center">
                <div>
                  <Badge className="mb-5 rounded-full border-white/20 bg-white/10 px-4 py-2 text-cyan-100 hover:bg-white/10">
                    AI Usage Intelligence
                  </Badge>

                  <h1 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight md:text-5xl">
                    Monitor AI requests, file usage, storage, and estimated cost.
                  </h1>

                  <p className="mt-5 max-w-2xl text-base leading-7 text-blue-100">
                    Track how users are consuming your virtual assistant platform
                    and understand which features are driving the most activity.
                  </p>
                </div>

                <Card className="rounded-[28px] border-white/15 bg-white/10 text-white backdrop-blur-xl">
                  <CardHeader>
                    <CardDescription className="text-blue-100">
                      Total AI Requests
                    </CardDescription>
                    <CardTitle className="text-4xl">
                      {totalRequests.toLocaleString()}
                    </CardTitle>
                  </CardHeader>

                  <CardContent>
                    <Progress value={84} className="h-3" />
                    <p className="mt-4 text-sm text-blue-100">
                      84% of monthly usage capacity consumed
                    </p>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Stats */}
            <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                {
                  title: "AI Requests",
                  value: totalRequests.toLocaleString(),
                  change: "+31%",
                  icon: <Bot className="h-5 w-5" />,
                  bg: "bg-purple-500/15",
                },
                {
                  title: "Files Uploaded",
                  value: totalFiles.toString(),
                  change: "+12%",
                  icon: <FileText className="h-5 w-5" />,
                  bg: "bg-blue-500/15",
                },
                {
                  title: "Estimated Cost",
                  value: `$${totalCost.toFixed(2)}`,
                  change: "+18%",
                  icon: <Wallet className="h-5 w-5" />,
                  bg: "bg-emerald-500/15",
                },
                {
                  title: "Active Users",
                  value: "1,248",
                  change: "+9%",
                  icon: <Users className="h-5 w-5" />,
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

            <Tabs defaultValue="overview" className="mt-6">
              <TabsList className="grid h-auto grid-cols-2 gap-2 rounded-[24px] border border-white/10 bg-white/[0.04] p-2 md:grid-cols-3">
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
                  User Usage
                </TabsTrigger>

                <TabsTrigger
                  value="cost"
                  className="rounded-2xl data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                >
                  Cost Report
                </TabsTrigger>
              </TabsList>

              {/* Overview */}
              <TabsContent value="overview" className="mt-6">
                <section className="grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
                  <Card className="rounded-[30px] border-white/10 bg-white/[0.04] text-white backdrop-blur-xl">
                    <CardHeader>
                      <CardTitle>Weekly AI Usage</CardTitle>
                      <CardDescription className="text-slate-400">
                        AI request activity for the current week.
                      </CardDescription>
                    </CardHeader>

                    <CardContent>
                      <div className="flex h-80 items-end gap-4 rounded-[26px] border border-white/10 bg-slate-900/70 p-5">
                        {weeklyUsage.map((item) => (
                          <div
                            key={item.day}
                            className="flex flex-1 flex-col items-center gap-3"
                          >
                            <div
                              className="w-full rounded-t-2xl bg-gradient-to-t from-blue-600 to-cyan-400"
                              style={{ height: `${item.value}%` }}
                            />
                            <span className="text-xs text-slate-500">
                              {item.day}
                            </span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="rounded-[30px] border-white/10 bg-white/[0.04] text-white backdrop-blur-xl">
                    <CardHeader>
                      <CardTitle>Module Usage</CardTitle>
                      <CardDescription className="text-slate-400">
                        Feature usage distribution.
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-5">
                      {[
                        ["AI Chat", 86, MessageSquareText],
                        ["File Q&A", 72, Database],
                        ["Tasks", 64, TrendingUp],
                        ["Notes", 58, FileText],
                      ].map(([label, value, Icon]) => {
                        const ModuleIcon = Icon as typeof MessageSquareText;

                        return (
                          <div key={label as string}>
                            <div className="mb-3 flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
                                  <ModuleIcon className="h-4 w-4" />
                                </div>
                                <span className="font-semibold">
                                  {label as string}
                                </span>
                              </div>

                              <span className="text-sm font-bold text-cyan-300">
                                {value as number}%
                              </span>
                            </div>

                            <Progress value={value as number} className="h-2" />
                          </div>
                        );
                      })}
                    </CardContent>
                  </Card>
                </section>
              </TabsContent>

              {/* User Usage */}
              <TabsContent value="users" className="mt-6">
                <Card className="rounded-[30px] border-white/10 bg-white/[0.04] text-white backdrop-blur-xl">
                  <CardHeader>
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                      <div>
                        <CardTitle>User Usage Report</CardTitle>
                        <CardDescription className="mt-1 text-slate-400">
                          Track AI requests, files, storage, and estimated usage cost by user.
                        </CardDescription>
                      </div>

                      <div className="flex flex-col gap-3 sm:flex-row">
                        <div className="relative">
                          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                          <Input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search reports..."
                            className="h-12 rounded-2xl border-white/10 bg-slate-900/80 pl-11 text-white placeholder:text-slate-500 focus-visible:ring-blue-500/30"
                          />
                        </div>

                        <Select
                          value={planFilter}
                          onValueChange={(value) =>
                            setPlanFilter(value as "All" | UsageReport["plan"])
                          }
                        >
                          <SelectTrigger className="h-12 rounded-2xl border-white/10 bg-slate-900/80 text-white focus:ring-blue-500/30 sm:w-[170px]">
                            <SelectValue />
                          </SelectTrigger>

                          <SelectContent>
                            <SelectItem value="All">All Plans</SelectItem>
                            <SelectItem value="Free">Free</SelectItem>
                            <SelectItem value="Pro">Pro</SelectItem>
                            <SelectItem value="Enterprise">Enterprise</SelectItem>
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
                            <TableHead className="text-slate-300">User</TableHead>
                            <TableHead className="text-slate-300">Plan</TableHead>
                            <TableHead className="text-slate-300">AI Requests</TableHead>
                            <TableHead className="text-slate-300">Files</TableHead>
                            <TableHead className="text-slate-300">Storage</TableHead>
                            <TableHead className="text-slate-300">Cost</TableHead>
                            <TableHead className="text-slate-300">Last Active</TableHead>
                          </TableRow>
                        </TableHeader>

                        <TableBody>
                          {filteredReports.map((report) => (
                            <TableRow
                              key={report.id}
                              className="border-white/10 hover:bg-white/[0.03]"
                            >
                              <TableCell>
                                <p className="font-semibold text-white">
                                  {report.user}
                                </p>
                                <p className="text-sm text-slate-400">
                                  {report.email}
                                </p>
                              </TableCell>

                              <TableCell>
                                <Badge
                                  variant="outline"
                                  className={getPlanClass(report.plan)}
                                >
                                  {report.plan}
                                </Badge>
                              </TableCell>

                              <TableCell className="text-slate-300">
                                {report.aiRequests.toLocaleString()}
                              </TableCell>

                              <TableCell className="text-slate-300">
                                {report.filesUploaded}
                              </TableCell>

                              <TableCell className="text-slate-300">
                                {report.storageUsed}
                              </TableCell>

                              <TableCell className="font-semibold text-emerald-300">
                                {report.estimatedCost}
                              </TableCell>

                              <TableCell className="text-slate-400">
                                {report.lastActive}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Cost */}
              <TabsContent value="cost" className="mt-6">
                <section className="grid gap-6 xl:grid-cols-3">
                  {[
                    {
                      title: "AI Model Cost",
                      value: "$186.40",
                      description: "Estimated AI response generation cost",
                      icon: <Bot className="h-6 w-6" />,
                    },
                    {
                      title: "Storage Cost",
                      value: "$42.80",
                      description: "Estimated file and document storage cost",
                      icon: <Database className="h-6 w-6" />,
                    },
                    {
                      title: "Platform Revenue",
                      value: "$12.8k",
                      description: "Estimated subscription revenue",
                      icon: <CreditCard className="h-6 w-6" />,
                    },
                  ].map((item) => (
                    <Card
                      key={item.title}
                      className="rounded-[30px] border-white/10 bg-white/[0.04] text-white backdrop-blur-xl"
                    >
                      <CardHeader>
                        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-300">
                          {item.icon}
                        </div>

                        <CardTitle>{item.title}</CardTitle>
                        <CardDescription className="text-slate-400">
                          {item.description}
                        </CardDescription>
                      </CardHeader>

                      <CardContent>
                        <h3 className="text-4xl font-bold">{item.value}</h3>
                        <Badge className="mt-4 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/10">
                          +18% from last month
                        </Badge>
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

export default UsageReports;
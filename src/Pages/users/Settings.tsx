// src/Pages/dashboard/Settings.tsx

import { useState, useEffect, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  Bell,
  Bot,
  CheckCircle2,
  CreditCard,
  KeyRound,
  Lock,
  Moon,
  Save,
  Settings as SettingsIcon,
  Shield,
  Sparkles,
  UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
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
import { Skeleton } from "@/components/ui/skeleton";

const SettingsSkeleton = () => (
  <div className="px-5 py-6 lg:px-8 space-y-6">
    <Skeleton className="h-[200px] w-full rounded-[32px] bg-white/5" />
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {[1, 2, 3, 4].map((i) => (
        <Skeleton key={i} className="h-[120px] w-full rounded-[28px] bg-white/5" />
      ))}
    </div>
    <Skeleton className="h-[400px] w-full rounded-[30px] bg-white/5" />
  </div>
);

const Settings = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [saveMessage, setSaveMessage] = useState("");

  const [profile, setProfile] = useState({
    name: "Auto Computation",
    email: "autocomputation123@gmail.com",
    company: "Virtual Assistant App",
    role: "Admin",
    bio: "Building a modern AI virtual assistant with chat, tasks, notes, files, and automation features.",
  });

  const [assistant, setAssistant] = useState({
    responseStyle: "professional",
    aiMode: "smart",
    memory: true,
    fileSearch: true,
    taskCreation: true,
    voiceAssistant: false,
  });

  const [notifications, setNotifications] = useState({
    emailUpdates: true,
    taskReminders: true,
    aiSummary: true,
    productNews: false,
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleSave = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaveMessage("Settings saved successfully");

    setTimeout(() => {
      setSaveMessage("");
    }, 2500);
  };

  if (isLoading) {
    return <SettingsSkeleton />;
  }

  return (
    <div className="px-5 py-6 lg:px-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-blue-600 via-blue-700 to-slate-900 p-6 shadow-2xl shadow-blue-950/40 md:p-8">
        <div className="absolute right-[-90px] top-[-90px] h-72 w-72 rounded-full bg-cyan-400/30 blur-3xl" />
        <div className="absolute bottom-[-100px] left-1/2 h-72 w-72 rounded-full bg-indigo-500/30 blur-3xl" />

        <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_340px] lg:items-center">
          <div>
            <Badge className="mb-5 rounded-full border-white/20 bg-white/10 px-4 py-2 text-cyan-100 hover:bg-white/10">
              Smart Workspace Configuration
            </Badge>

            <h1 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight md:text-5xl">
              Customize your AI assistant, account, and workspace controls.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-blue-100">
              Manage your profile, AI preferences, notifications, security,
              and billing settings from one modern control panel.
            </p>
          </div>

          <Card className="rounded-[28px] border-white/15 bg-white/10 text-white backdrop-blur-xl">
            <CardHeader>
              <CardDescription className="text-blue-100">
                Current Workspace
              </CardDescription>
              <CardTitle className="text-4xl">Pro</CardTitle>
            </CardHeader>

            <CardContent className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-blue-100">AI Chat</span>
                <span className="font-semibold">Enabled</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-blue-100">File Search</span>
                <span className="font-semibold">
                  {assistant.fileSearch ? "Enabled" : "Disabled"}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-blue-100">AI Memory</span>
                <span className="font-semibold">
                  {assistant.memory ? "Enabled" : "Disabled"}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Summary Cards */}
      <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Profile",
            value: "Active",
            icon: <UserRound className="h-5 w-5" />,
            bg: "bg-blue-500/15",
          },
          {
            title: "Security",
            value: "Protected",
            icon: <Shield className="h-5 w-5" />,
            bg: "bg-emerald-500/15",
          },
          {
            title: "AI Memory",
            value: assistant.memory ? "On" : "Off",
            icon: <Bot className="h-5 w-5" />,
            bg: "bg-purple-500/15",
          },
          {
            title: "Theme",
            value: "Dark",
            icon: <Moon className="h-5 w-5" />,
            bg: "bg-cyan-500/15",
          },
        ].map((item) => (
          <Card
            key={item.title}
            className="rounded-[28px] border-white/10 bg-white/[0.04] text-white backdrop-blur-xl transition hover:-translate-y-1 hover:bg-white/[0.07]"
          >
            <CardContent className="p-5">
              <div
                className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl ${item.bg}`}
              >
                {item.icon}
              </div>
              <p className="text-sm text-slate-400">{item.title}</p>
              <h3 className="mt-2 text-2xl font-bold">{item.value}</h3>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* Settings Form */}
      <form onSubmit={handleSave}>
        <Tabs defaultValue="profile" className="mt-6">
          <TabsList className="grid h-auto grid-cols-2 gap-2 rounded-[24px] border border-white/10 bg-white/[0.04] p-2 md:grid-cols-5">
            <TabsTrigger
              value="profile"
              className="rounded-2xl data-[state=active]:bg-blue-600 data-[state=active]:text-white"
            >
              Profile
            </TabsTrigger>

            <TabsTrigger
              value="assistant"
              className="rounded-2xl data-[state=active]:bg-blue-600 data-[state=active]:text-white"
            >
              Assistant
            </TabsTrigger>

            <TabsTrigger
              value="notifications"
              className="rounded-2xl data-[state=active]:bg-blue-600 data-[state=active]:text-white"
            >
              Notifications
            </TabsTrigger>

            <TabsTrigger
              value="security"
              className="rounded-2xl data-[state=active]:bg-blue-600 data-[state=active]:text-white"
            >
              Security
            </TabsTrigger>

            <TabsTrigger
              value="billing"
              className="rounded-2xl data-[state=active]:bg-blue-600 data-[state=active]:text-white"
            >
              Billing
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile" className="mt-6">
            <Card className="rounded-[30px] border-white/10 bg-white/[0.04] text-white backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl">
                  <UserRound className="h-5 w-5 text-blue-300" />
                  Profile Information
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Update your personal and workspace information.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="grid gap-5 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input
                      value={profile.name}
                      onChange={(e) =>
                        setProfile((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                      className="h-[52px] rounded-2xl border-white/10 bg-slate-900 text-white focus-visible:ring-blue-500/30"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Email Address</Label>
                    <Input
                      type="email"
                      value={profile.email}
                      onChange={(e) =>
                        setProfile((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                      className="h-[52px] rounded-2xl border-white/10 bg-slate-900 text-white focus-visible:ring-blue-500/30"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Company / Workspace</Label>
                    <Input
                      value={profile.company}
                      onChange={(e) =>
                        setProfile((prev) => ({
                          ...prev,
                          company: e.target.value,
                        }))
                      }
                      className="h-[52px] rounded-2xl border-white/10 bg-slate-900 text-white focus-visible:ring-blue-500/30"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Role</Label>
                    <Input
                      value={profile.role}
                      onChange={(e) =>
                        setProfile((prev) => ({
                          ...prev,
                          role: e.target.value,
                        }))
                      }
                      className="h-[52px] rounded-2xl border-white/10 bg-slate-900 text-white focus-visible:ring-blue-500/30"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Bio</Label>
                  <Textarea
                    rows={5}
                    value={profile.bio}
                    onChange={(e) =>
                      setProfile((prev) => ({
                        ...prev,
                        bio: e.target.value,
                      }))
                    }
                    className="resize-none rounded-2xl border-white/10 bg-slate-900 text-white focus-visible:ring-blue-500/30"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Assistant Tab */}
          <TabsContent value="assistant" className="mt-6">
            <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
              <Card className="rounded-[30px] border-white/10 bg-white/[0.04] text-white backdrop-blur-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-xl">
                    <Bot className="h-5 w-5 text-purple-300" />
                    Assistant Preferences
                  </CardTitle>
                  <CardDescription className="text-slate-400">
                    Control how your AI virtual assistant behaves.
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div className="grid gap-5 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>AI Mode</Label>
                      <Select
                        value={assistant.aiMode}
                        onValueChange={(value) =>
                          setAssistant((prev) => ({
                            ...prev,
                            aiMode: value,
                          }))
                        }
                      >
                        <SelectTrigger className="h-[52px] rounded-2xl border-white/10 bg-slate-900 text-white focus:ring-blue-500/30">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="fast">Fast</SelectItem>
                          <SelectItem value="smart">Smart</SelectItem>
                          <SelectItem value="advanced">
                            Advanced
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Response Style</Label>
                      <Select
                        value={assistant.responseStyle}
                        onValueChange={(value) =>
                          setAssistant((prev) => ({
                            ...prev,
                            responseStyle: value,
                          }))
                        }
                      >
                        <SelectTrigger className="h-[52px] rounded-2xl border-white/10 bg-slate-900 text-white focus:ring-blue-500/30">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="professional">
                            Professional
                          </SelectItem>
                          <SelectItem value="friendly">
                            Friendly
                          </SelectItem>
                          <SelectItem value="short">Short</SelectItem>
                          <SelectItem value="detailed">
                            Detailed
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Separator className="bg-white/10" />

                  <div className="space-y-4">
                    {[
                      {
                        title: "Enable AI Memory",
                        description:
                          "Allow AI to use saved notes and workspace memory.",
                        key: "memory" as const,
                        checked: assistant.memory,
                      },
                      {
                        title: "Enable File Search",
                        description:
                          "Allow AI to answer from uploaded files.",
                        key: "fileSearch" as const,
                        checked: assistant.fileSearch,
                      },
                      {
                        title: "Allow Task Creation",
                        description:
                          "Allow AI to create tasks from chat messages.",
                        key: "taskCreation" as const,
                        checked: assistant.taskCreation,
                      },
                      {
                        title: "Voice Assistant",
                        description:
                          "Enable microphone input and voice output later.",
                        key: "voiceAssistant" as const,
                        checked: assistant.voiceAssistant,
                      },
                    ].map((item) => (
                      <div
                        key={item.key}
                        className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-slate-900/70 p-4"
                      >
                        <div>
                          <p className="font-semibold">{item.title}</p>
                          <p className="mt-1 text-sm text-slate-400">
                            {item.description}
                          </p>
                        </div>

                        <Switch
                          checked={item.checked}
                          onCheckedChange={(checked) =>
                            setAssistant((prev) => ({
                              ...prev,
                              [item.key]: checked,
                            }))
                          }
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-[30px] border-white/10 bg-gradient-to-br from-purple-500/20 to-blue-500/10 text-white backdrop-blur-xl">
                <CardHeader>
                  <Sparkles className="mb-3 h-8 w-8 text-purple-200" />
                  <CardTitle>Assistant Setup Tip</CardTitle>
                  <CardDescription className="text-slate-300">
                    Keep memory, file search, and task creation enabled
                    for your MVP. Add voice assistant after backend
                    integration.
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="mt-6">
            <Card className="rounded-[30px] border-white/10 bg-white/[0.04] text-white backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl">
                  <Bell className="h-5 w-5 text-cyan-300" />
                  Notification Preferences
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Choose which updates you want to receive.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                {[
                  {
                    title: "Email Updates",
                    description:
                      "Receive important account and workspace updates.",
                    key: "emailUpdates" as const,
                    checked: notifications.emailUpdates,
                  },
                  {
                    title: "Task Reminders",
                    description:
                      "Get reminders for pending and upcoming tasks.",
                    key: "taskReminders" as const,
                    checked: notifications.taskReminders,
                  },
                  {
                    title: "AI Summary",
                    description:
                      "Receive AI-generated summaries of your work.",
                    key: "aiSummary" as const,
                    checked: notifications.aiSummary,
                  },
                  {
                    title: "Product News",
                    description:
                      "Receive product updates and new feature alerts.",
                    key: "productNews" as const,
                    checked: notifications.productNews,
                  },
                ].map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-slate-900/70 p-4"
                  >
                    <div>
                      <p className="font-semibold">{item.title}</p>
                      <p className="mt-1 text-sm text-slate-400">
                        {item.description}
                      </p>
                    </div>

                    <Switch
                      checked={item.checked}
                      onCheckedChange={(checked) =>
                        setNotifications((prev) => ({
                          ...prev,
                          [item.key]: checked,
                        }))
                      }
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security" className="mt-6">
            <div className="grid gap-6 xl:grid-cols-2">
              <Card className="rounded-[30px] border-white/10 bg-white/[0.04] text-white backdrop-blur-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-xl">
                    <Lock className="h-5 w-5 text-emerald-300" />
                    Change Password
                  </CardTitle>
                  <CardDescription className="text-slate-400">
                    Update your password securely.
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-5">
                  <div className="space-y-2">
                    <Label>Current Password</Label>
                    <Input
                      type="password"
                      placeholder="Enter current password"
                      className="h-[52px] rounded-2xl border-white/10 bg-slate-900 text-white placeholder:text-slate-500 focus-visible:ring-blue-500/30"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>New Password</Label>
                    <Input
                      type="password"
                      placeholder="Enter new password"
                      className="h-[52px] rounded-2xl border-white/10 bg-slate-900 text-white placeholder:text-slate-500 focus-visible:ring-blue-500/30"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Confirm Password</Label>
                    <Input
                      type="password"
                      placeholder="Confirm new password"
                      className="h-[52px] rounded-2xl border-white/10 bg-slate-900 text-white placeholder:text-slate-500 focus-visible:ring-blue-500/30"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-[30px] border-white/10 bg-white/[0.04] text-white backdrop-blur-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-xl">
                    <KeyRound className="h-5 w-5 text-yellow-300" />
                    Security Options
                  </CardTitle>
                  <CardDescription className="text-slate-400">
                    Manage extra account protection settings.
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                    <div>
                      <p className="font-semibold">
                        Two-Factor Authentication
                      </p>
                      <p className="mt-1 text-sm text-slate-400">
                        Add another security layer to your account.
                      </p>
                    </div>
                    <Switch />
                  </div>

                  <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                    <div>
                      <p className="font-semibold">Login Alerts</p>
                      <p className="mt-1 text-sm text-slate-400">
                        Get notified when a new device logs in.
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="rounded-2xl border border-red-400/20 bg-red-500/10 p-4">
                    <p className="font-semibold text-red-300">
                      Danger Zone
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      Delete account and remove all workspace data.
                    </p>

                    <Button
                      type="button"
                      variant="outline"
                      className="mt-4 rounded-2xl border-red-400/20 bg-red-500/10 text-red-300 hover:bg-red-500/20 hover:text-red-200"
                    >
                      Delete Account
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Billing Tab */}
          <TabsContent value="billing" className="mt-6">
            <Card className="rounded-[30px] border-white/10 bg-white/[0.04] text-white backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl">
                  <CreditCard className="h-5 w-5 text-blue-300" />
                  Billing & Plan
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Manage subscription, storage, and usage.
                </CardDescription>
              </CardHeader>

              <CardContent>
                <div className="rounded-[28px] border border-blue-400/20 bg-blue-500/10 p-6">
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                      <Badge className="mb-3 bg-blue-600 text-white hover:bg-blue-600">
                        Current Plan
                      </Badge>
                      <h3 className="text-3xl font-bold">Pro Plan</h3>
                      <p className="mt-2 text-sm text-slate-300">
                        Best for AI chat, file Q&A, tasks, notes, and
                        productivity workflows.
                      </p>
                    </div>

                    <Button
                      type="button"
                      className="rounded-2xl bg-white px-6 py-5 font-bold text-slate-950 hover:bg-slate-100"
                    >
                      Upgrade Plan
                    </Button>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                    <p className="text-sm text-slate-400">AI Requests</p>
                    <h4 className="mt-2 text-2xl font-bold">8.4k</h4>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                    <p className="text-sm text-slate-400">Storage</p>
                    <h4 className="mt-2 text-2xl font-bold">4.2 GB</h4>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                    <p className="text-sm text-slate-400">Files</p>
                    <h4 className="mt-2 text-2xl font-bold">42</h4>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="mt-6 flex justify-end">
          <Button
            type="submit"
            className="rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-6 font-bold text-white shadow-lg shadow-blue-500/30 hover:from-blue-700 hover:to-cyan-600"
          >
            <Save className="mr-2 h-4 w-4" />
            Save Settings
          </Button>
          {saveMessage && (
            <span className="ml-4 self-center text-sm text-emerald-400">
              {saveMessage}
            </span>
          )}
        </div>
      </form>
    </div>
  );
};

export default Settings;
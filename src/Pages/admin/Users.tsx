// src/Pages/admin/Users.tsx

import { useMemo, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  BarChart3,
  CheckCircle2,
  Edit,
  LayoutDashboard,
  Mail,
  MoreHorizontal,
  Search,
  ShieldCheck,
  Trash2,
  UserPlus,
  Users as UsersIcon,
  UserX,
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
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
type UserPlan = "Free" | "Pro" | "Enterprise";

type AdminUser = {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  plan: UserPlan;
  aiRequests: number;
  files: number;
  joined: string;
};

const initialUsers: AdminUser[] = [
  {
    id: 1,
    name: "Auto Computation",
    email: "autocomputation123@gmail.com",
    role: "Admin",
    status: "Active",
    plan: "Enterprise",
    aiRequests: 8420,
    files: 42,
    joined: "Today",
  },
  {
    id: 2,
    name: "Riya Sharma",
    email: "riya@example.com",
    role: "Manager",
    status: "Active",
    plan: "Pro",
    aiRequests: 3250,
    files: 18,
    joined: "Yesterday",
  },
  {
    id: 3,
    name: "John Miller",
    email: "john@example.com",
    role: "User",
    status: "Active",
    plan: "Free",
    aiRequests: 720,
    files: 4,
    joined: "2 days ago",
  },
  {
    id: 4,
    name: "Sarah Wilson",
    email: "sarah@example.com",
    role: "User",
    status: "Inactive",
    plan: "Pro",
    aiRequests: 2140,
    files: 11,
    joined: "5 days ago",
  },
  {
    id: 5,
    name: "David Smith",
    email: "david@example.com",
    role: "Manager",
    status: "Suspended",
    plan: "Free",
    aiRequests: 430,
    files: 2,
    joined: "1 week ago",
  },
];

const Users = () => {
  const [users, setUsers] = useState<AdminUser[]>(initialUsers);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<"All" | UserRole>("All");
  const [statusFilter, setStatusFilter] = useState<"All" | UserStatus>("All");
  const [open, setOpen] = useState(false);

  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    role: "User" as UserRole,
    plan: "Free" as UserPlan,
  });

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        user.name.toLowerCase().includes(keyword) ||
        user.email.toLowerCase().includes(keyword) ||
        user.plan.toLowerCase().includes(keyword);

      const matchesRole = roleFilter === "All" || user.role === roleFilter;
      const matchesStatus =
        statusFilter === "All" || user.status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  const totalUsers = users.length;
  const activeUsers = users.filter((user) => user.status === "Active").length;
  const adminUsers = users.filter((user) => user.role === "Admin").length;
  const suspendedUsers = users.filter(
    (user) => user.status === "Suspended"
  ).length;

  const handleAddUser = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!newUser.name.trim() || !newUser.email.trim()) return;

    const user: AdminUser = {
      id: Date.now(),
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      status: "Active",
      plan: newUser.plan,
      aiRequests: 0,
      files: 0,
      joined: "Just now",
    };

    setUsers((prev) => [user, ...prev]);

    setNewUser({
      name: "",
      email: "",
      role: "User",
      plan: "Free",
    });

    setOpen(false);
  };

  const updateUserStatus = (id: number, status: UserStatus) => {
    setUsers((prev) =>
      prev.map((user) => (user.id === id ? { ...user, status } : user))
    );
  };

  const deleteUser = (id: number) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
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

  const getStatusClass = (status: UserStatus) => {
    if (status === "Active") {
      return "border-emerald-500/30 bg-emerald-500/10 text-emerald-300";
    }

    if (status === "Inactive") {
      return "border-yellow-500/30 bg-yellow-500/10 text-yellow-300";
    }

    return "border-red-500/30 bg-red-500/10 text-red-300";
  };

  const getPlanClass = (plan: UserPlan) => {
    if (plan === "Enterprise") {
      return "border-cyan-500/30 bg-cyan-500/10 text-cyan-300";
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
              className="w-full justify-start rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/20"
            >
              <Link to="/admin/users">
                <UsersIcon className="mr-2 h-4 w-4" />
                Users
              </Link>
            </Button>

            <Button
              asChild
              variant="ghost"
              className="w-full justify-start rounded-2xl text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <Link to="/admin/usage-reports">
                <BarChart3 className="mr-2 h-4 w-4" />
                Usage Reports
              </Link>
            </Button>
          </nav>

          <Card className="mt-10 rounded-3xl border-white/10 bg-gradient-to-br from-blue-500/20 to-cyan-500/10 text-white">
            <CardHeader>
              <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
                <ShieldCheck className="h-5 w-5" />
              </div>

              <CardTitle className="text-base">User Control</CardTitle>

              <CardDescription className="text-slate-300">
                Manage user access, roles, plans, and account status.
              </CardDescription>
            </CardHeader>
          </Card>
        </aside>

        {/* Main */}
        <main className="flex-1 overflow-hidden">
          <header className="border-b border-white/10 bg-slate-950/80 px-5 py-5 backdrop-blur-xl lg:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm text-slate-400">Admin Management</p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight md:text-3xl">
                  Users
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <Button
                  onClick={() => setOpen(true)}
                  className="rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-5 font-bold text-white shadow-lg shadow-blue-500/30 hover:from-blue-700 hover:to-cyan-600"
                >
                  <UserPlus className="mr-2 h-4 w-4" />
                  Add User
                </Button>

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

              <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_340px] lg:items-center">
                <div>
                  <Badge className="mb-5 rounded-full border-white/20 bg-white/10 px-4 py-2 text-cyan-100 hover:bg-white/10">
                    User Access Management
                  </Badge>

                  <h1 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight md:text-5xl">
                    Manage users, roles, subscription plans, and account access.
                  </h1>

                  <p className="mt-5 max-w-2xl text-base leading-7 text-blue-100">
                    Control who can access the virtual assistant platform, assign
                    user roles, monitor usage, and manage account status from one
                    admin panel.
                  </p>
                </div>

                <Card className="rounded-[28px] border-white/15 bg-white/10 text-white backdrop-blur-xl">
                  <CardHeader>
                    <CardDescription className="text-blue-100">
                      Active Users
                    </CardDescription>
                    <CardTitle className="text-4xl">{activeUsers}</CardTitle>
                  </CardHeader>

                  <CardContent>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-2xl bg-white/10 p-4">
                        <p className="text-xs text-blue-100">Admins</p>
                        <h4 className="mt-1 font-bold">{adminUsers}</h4>
                      </div>

                      <div className="rounded-2xl bg-white/10 p-4">
                        <p className="text-xs text-blue-100">Suspended</p>
                        <h4 className="mt-1 font-bold">{suspendedUsers}</h4>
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
                  value: totalUsers,
                  icon: <UsersIcon className="h-5 w-5" />,
                  bg: "bg-blue-500/15",
                },
                {
                  title: "Active Users",
                  value: activeUsers,
                  icon: <CheckCircle2 className="h-5 w-5" />,
                  bg: "bg-emerald-500/15",
                },
                {
                  title: "Admin Users",
                  value: adminUsers,
                  icon: <ShieldCheck className="h-5 w-5" />,
                  bg: "bg-purple-500/15",
                },
                {
                  title: "Suspended",
                  value: suspendedUsers,
                  icon: <UserX className="h-5 w-5" />,
                  bg: "bg-red-500/15",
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
                    <h3 className="mt-2 text-3xl font-bold">{item.value}</h3>
                  </CardContent>
                </Card>
              ))}
            </section>

            {/* Users Table */}
            <Card className="mt-6 rounded-[30px] border-white/10 bg-white/[0.04] text-white backdrop-blur-xl">
              <CardHeader>
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <CardTitle>User List</CardTitle>
                    <CardDescription className="mt-1 text-slate-400">
                      Search, filter, update status, and manage all platform
                      users.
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
                      <SelectTrigger className="h-12 rounded-2xl border-white/10 bg-slate-900/80 text-white focus:ring-blue-500/30 sm:w-[160px]">
                        <SelectValue />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="All">All Roles</SelectItem>
                        <SelectItem value="Admin">Admin</SelectItem>
                        <SelectItem value="Manager">Manager</SelectItem>
                        <SelectItem value="User">User</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select
                      value={statusFilter}
                      onValueChange={(value) =>
                        setStatusFilter(value as "All" | UserStatus)
                      }
                    >
                      <SelectTrigger className="h-12 rounded-2xl border-white/10 bg-slate-900/80 text-white focus:ring-blue-500/30 sm:w-[170px]">
                        <SelectValue />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="All">All Status</SelectItem>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                        <SelectItem value="Suspended">Suspended</SelectItem>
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
                        <TableHead className="text-slate-300">Role</TableHead>
                        <TableHead className="text-slate-300">Status</TableHead>
                        <TableHead className="text-slate-300">Plan</TableHead>
                        <TableHead className="text-slate-300">
                          AI Requests
                        </TableHead>
                        <TableHead className="text-slate-300">Files</TableHead>
                        <TableHead className="text-slate-300">Joined</TableHead>
                        <TableHead className="text-right text-slate-300">
                          Actions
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
                              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-xs font-bold">
                                {getInitials(user.name)}
                              </div>

                              <div>
                                <p className="font-semibold text-white">
                                  {user.name}
                                </p>

                                <div className="mt-1 flex items-center gap-1 text-sm text-slate-400">
                                  <Mail className="h-3.5 w-3.5" />
                                  {user.email}
                                </div>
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

                          <TableCell>
                            <Badge
                              variant="outline"
                              className={getPlanClass(user.plan)}
                            >
                              {user.plan}
                            </Badge>
                          </TableCell>

                          <TableCell className="text-slate-300">
                            {user.aiRequests.toLocaleString()}
                          </TableCell>

                          <TableCell className="text-slate-300">
                            {user.files}
                          </TableCell>

                          <TableCell className="text-slate-400">
                            {user.joined}
                          </TableCell>

                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  className="rounded-xl hover:bg-white/10"
                                >
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>

                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <Edit className="mr-2 h-4 w-4" />
                                  Edit User
                                </DropdownMenuItem>

                                <DropdownMenuItem
                                  onClick={() =>
                                    updateUserStatus(user.id, "Active")
                                  }
                                >
                                  <CheckCircle2 className="mr-2 h-4 w-4" />
                                  Mark Active
                                </DropdownMenuItem>

                                <DropdownMenuItem
                                  onClick={() =>
                                    updateUserStatus(user.id, "Suspended")
                                  }
                                >
                                  <UserX className="mr-2 h-4 w-4" />
                                  Suspend User
                                </DropdownMenuItem>

                                <DropdownMenuItem
                                  onClick={() => deleteUser(user.id)}
                                  className="text-red-600"
                                >
                                  <Trash2 className="mr-2 h-4 w-4" />
                                  Delete User
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {filteredUsers.length === 0 && (
                  <div className="mt-8 rounded-[26px] border border-white/10 bg-slate-900/70 p-10 text-center">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                      <Search className="h-6 w-6" />
                    </div>

                    <h4 className="text-lg font-bold">No users found</h4>

                    <p className="mt-2 text-sm text-slate-400">
                      Try changing your search keyword, role filter, or status
                      filter.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>

      {/* Add User Modal */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="border-white/10 bg-slate-950 text-white sm:max-w-xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">Add New User</DialogTitle>
            <DialogDescription className="text-slate-400">
              Create a new user account and assign role and subscription plan.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleAddUser} className="space-y-5">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input
                value={newUser.name}
                onChange={(e) =>
                  setNewUser((prev) => ({
                    ...prev,
                    name: e.target.value,
                  }))
                }
                placeholder="Enter full name"
                className="h-[52px] rounded-2xl border-white/10 bg-slate-900 text-white placeholder:text-slate-500 focus-visible:ring-blue-500/30"
              />
            </div>

            <div className="space-y-2">
              <Label>Email Address</Label>
              <Input
                type="email"
                value={newUser.email}
                onChange={(e) =>
                  setNewUser((prev) => ({
                    ...prev,
                    email: e.target.value,
                  }))
                }
                placeholder="Enter email address"
                className="h-[52px] rounded-2xl border-white/10 bg-slate-900 text-white placeholder:text-slate-500 focus-visible:ring-blue-500/30"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Role</Label>
                <Select
                  value={newUser.role}
                  onValueChange={(value) =>
                    setNewUser((prev) => ({
                      ...prev,
                      role: value as UserRole,
                    }))
                  }
                >
                  <SelectTrigger className="h-[52px] rounded-2xl border-white/10 bg-slate-900 text-white focus:ring-blue-500/30">
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="Admin">Admin</SelectItem>
                    <SelectItem value="Manager">Manager</SelectItem>
                    <SelectItem value="User">User</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Plan</Label>
                <Select
                  value={newUser.plan}
                  onValueChange={(value) =>
                    setNewUser((prev) => ({
                      ...prev,
                      plan: value as UserPlan,
                    }))
                  }
                >
                  <SelectTrigger className="h-[52px] rounded-2xl border-white/10 bg-slate-900 text-white focus:ring-blue-500/30">
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="Free">Free</SelectItem>
                    <SelectItem value="Pro">Pro</SelectItem>
                    <SelectItem value="Enterprise">Enterprise</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-3 sm:flex-row">
              <Button
                type="submit"
                className="flex-1 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 py-6 font-bold text-white shadow-lg shadow-blue-500/30 hover:from-blue-700 hover:to-cyan-600"
              >
                <UserPlus className="mr-2 h-4 w-4" />
                Create User
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-2xl border-white/10 bg-white/5 py-6 font-bold text-white hover:bg-white/10 hover:text-white"
              >
                Cancel
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Users;
// src/pages/auth/Login.tsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { setAuthUser, type UserRole } from "../../utils/auth";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  const navigate = useNavigate();

  const handleRoleLogin = (role: UserRole) => {
  const user = {
    name: role === "Admin" ? "Admin User" : "Normal User",
    email: role === "Admin" ? "admin@example.com" : "user@example.com",
    role,
  };

  setAuthUser(user);

  if (role === "Admin") {
    navigate("/admin/dashboard");
  } else {
    navigate("/dashboard");
  }
};

  return (
    <div className="min-h-screen w-full bg-slate-950 relative overflow-hidden flex items-center justify-center px-4 py-10">
      {/* Background Effects */}
      <div className="absolute top-[-120px] left-[-120px] h-80 w-80 rounded-full bg-blue-500/30 blur-3xl" />
      <div className="absolute bottom-[-140px] right-[-140px] h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="relative z-10 grid w-full max-w-6xl grid-cols-1 overflow-hidden rounded-[32px] border border-white/10 bg-white/10 shadow-2xl backdrop-blur-xl lg:grid-cols-2">
        {/* Left Content */}
        <div className="hidden flex-col justify-between bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 p-10 text-white lg:flex">
          <div>
            <div className="mb-10 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-cyan-100">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              AI Virtual Assistant
            </div>

            <h1 className="max-w-xl text-5xl font-bold leading-tight tracking-tight">
              Manage your work smarter with your own AI assistant.
            </h1>

            <p className="mt-6 max-w-lg text-base leading-7 text-slate-300">
              Chat with AI, manage tasks, summarize documents, save notes, and
              organize your workflow from one intelligent dashboard.
            </p>
          </div>

          <div className="grid gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/10 p-5">
              <h3 className="font-semibold text-white">AI Chat Assistant</h3>
              <p className="mt-2 text-sm text-slate-300">
                Ask questions, generate content, and get instant help.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 p-5">
              <h3 className="font-semibold text-white">Tasks & Notes</h3>
              <p className="mt-2 text-sm text-slate-300">
                Create tasks and save important information easily.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 p-5">
              <h3 className="font-semibold text-white">Document Q&A</h3>
              <p className="mt-2 text-sm text-slate-300">
                Upload files and ask questions directly from documents.
              </p>
            </div>
          </div>
        </div>

        {/* Login Form */}
        <div className="bg-white px-6 py-10 sm:px-10 lg:px-12">
          <div className="mx-auto w-full max-w-md">
            <div className="mb-8 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-xl font-bold text-white shadow-lg shadow-blue-500/30">
                VA
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                Welcome Back
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Login to continue to your assistant dashboard
              </p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="h-13 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="Enter your password"
                    className="h-13 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 pr-20 text-sm text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-blue-600 hover:text-blue-700"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  Remember me
                </label>

                <a
                  href="/forgot-password"
                  className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                >
                  Forgot password?
                </a>
              </div>

              <div className="grid gap-3">
  <button
    type="button"
    onClick={() => handleRoleLogin("Admin")}
    className="rounded-xl bg-blue-600 px-4 py-3 text-white font-bold transition hover:bg-blue-700"
  >
    Login as Admin
  </button>

  <button
    type="button"
    onClick={() => handleRoleLogin("User")}
    className="rounded-xl bg-slate-700 px-4 py-3 text-white font-bold transition hover:bg-slate-600"
  >
    Login as User
  </button>
</div>
            </form>

            <div className="my-7 flex items-center gap-4">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="text-xs font-medium text-slate-400">
                OR CONTINUE WITH
              </span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            <button className="flex w-full items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-slate-700 transition-all duration-300 hover:bg-slate-50">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 font-bold text-blue-600">
                G
              </span>
              Continue with Google
            </button>

            <p className="mt-8 text-center text-sm text-slate-500">
              Don’t have an account?{" "}
              <a
                href="/register"
                className="font-bold text-blue-600 hover:text-blue-700"
              >
                Create account
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
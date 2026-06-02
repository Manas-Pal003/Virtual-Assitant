// src/pages/NotFound.tsx

import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-slate-950 px-4 py-10">
      {/* Background Effects */}
      <div className="absolute left-[-120px] top-[-120px] h-80 w-80 rounded-full bg-blue-500/30 blur-3xl" />
      <div className="absolute bottom-[-140px] right-[-140px] h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/10 blur-3xl" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:42px_42px]" />

      <div className="relative z-10 w-full max-w-4xl text-center">
        <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-[28px] border border-white/10 bg-white/10 shadow-2xl backdrop-blur-xl">
          <span className="text-4xl">🤖</span>
        </div>

        <div className="relative mx-auto mb-8 inline-block">
          <h1 className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-[110px] font-black leading-none tracking-[-8px] text-transparent sm:text-[150px] md:text-[190px]">
            404
          </h1>

          <div className="absolute -right-6 top-4 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-200 backdrop-blur-md">
            Page Lost
          </div>
        </div>

        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Oops! This page is out of orbit.
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
          The page you are looking for does not exist, may have been moved, or
          the link is incorrect. Let’s take you back to your virtual assistant
          dashboard.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/dashboard"
            className="rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-blue-500/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/40"
          >
            Back to Dashboard
          </Link>

          <Link
            to="/login"
            className="rounded-2xl border border-white/10 bg-white/10 px-8 py-4 text-sm font-bold text-white backdrop-blur-xl transition-all duration-300 hover:bg-white/15"
          >
            Go to Login
          </Link>
        </div>

        {/* Bottom Feature Cards */}
        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/10 p-5 text-left backdrop-blur-xl">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20 text-blue-200">
              AI
            </div>
            <h3 className="font-semibold text-white">AI Assistant</h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Continue your conversations and manage work faster.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/10 p-5 text-left backdrop-blur-xl">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-200">
              ✓
            </div>
            <h3 className="font-semibold text-white">Tasks</h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Create, update, and track your daily tasks easily.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/10 p-5 text-left backdrop-blur-xl">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-200">
              📄
            </div>
            <h3 className="font-semibold text-white">Documents</h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Upload files and ask questions from your documents.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
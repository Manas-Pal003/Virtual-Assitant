// src/Pages/dashboard/Chat.tsx

import { useState, useEffect } from "react";
import { Skeleton } from "@/components/ui/skeleton";

type Message = {
  id: number;
  role: "user" | "assistant";
  text: string;
  time: string;
};

const conversations = [
  {
    title: "Website proposal summary",
    time: "10 min ago",
    active: true,
  },
  {
    title: "React project planning",
    time: "28 min ago",
    active: false,
  },
  {
    title: "Invoice document Q&A",
    time: "1 hour ago",
    active: false,
  },
  {
    title: "Client email writing",
    time: "2 hours ago",
    active: false,
  },
];

const suggestions = [
  "Create a task list for my project",
  "Summarize this document",
  "Write a client proposal",
  "Plan my development roadmap",
];

const ChatSkeleton = () => (
  <div className="grid h-[calc(100vh-100px)] gap-6 px-5 py-6 lg:grid-cols-[320px_1fr] lg:px-8">
    <Skeleton className="hidden h-full w-full rounded-[30px] bg-white/5 lg:block" />
    <Skeleton className="h-full w-full rounded-[30px] bg-white/5" />
  </div>
);

const Chat = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [input, setInput] = useState("");

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      text: "Hello! I am your AI virtual assistant. I can help you write content, manage tasks, summarize documents, create plans, and answer project-related questions.",
      time: "09:30 AM",
    },
    {
      id: 2,
      role: "user",
      text: "Help me plan my virtual assistant project.",
      time: "09:31 AM",
    },
    {
      id: 3,
      role: "assistant",
      text: "Sure. We should start with authentication, dashboard layout, AI chat, task management, notes, document upload, and then backend API integration.",
      time: "09:32 AM",
    },
  ]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      text: input,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const assistantMessage: Message = {
      id: Date.now() + 1,
      role: "assistant",
      text: "This is a demo assistant response. Later, this message will come from your backend AI API.",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setInput("");
  };

  const handleSuggestionClick = (text: string) => {
    setInput(text);
  };

  if (isLoading) {
    return <ChatSkeleton />;
  }

  return (
    <div className="grid flex-1 gap-6 px-5 py-6 lg:grid-cols-[320px_1fr] lg:px-8">
      {/* Conversation List */}
      <section className="hidden overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.04] backdrop-blur-xl lg:block">
        <div className="border-b border-white/10 p-5">
          <h3 className="text-lg font-bold">Conversations</h3>
          <p className="mt-1 text-sm text-slate-400">
            Your recent assistant chats
          </p>

          <div className="mt-5 rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3">
            <input
              type="text"
              placeholder="Search chats..."
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
            />
          </div>
        </div>

        <div className="space-y-3 p-4">
          {conversations.map((item) => (
            <button
              key={item.title}
              className={`w-full rounded-2xl border p-4 text-left transition-all ${
                item.active
                  ? "border-blue-400/40 bg-blue-500/15"
                  : "border-white/10 bg-slate-900/70 hover:bg-white/10"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
                  💬
                </div>

                <div>
                  <h4 className="line-clamp-1 text-sm font-semibold text-white">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs text-slate-400">
                    {item.time}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Chat Box */}
      <section className="flex min-h-[calc(100vh-150px)] flex-col overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.04] backdrop-blur-xl">
        {/* Chat Top */}
        <div className="border-b border-white/10 p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-2xl shadow-lg shadow-blue-500/30">
                  🤖
                </div>
                <span className="absolute -right-1 -top-1 h-4 w-4 rounded-full border-2 border-slate-950 bg-emerald-400"></span>
              </div>

              <div>
                <h3 className="text-lg font-bold">Virtual Assistant</h3>
                <p className="text-sm text-emerald-300">
                  Online and ready to help
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10">
                📎 Upload
              </button>

              <button className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10">
                🗑 Clear
              </button>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 space-y-6 overflow-y-auto p-5 md:p-6">
          <div className="mx-auto max-w-3xl">
            <div className="mb-8 rounded-[28px] border border-white/10 bg-gradient-to-br from-blue-600/20 to-cyan-500/10 p-5">
              <h4 className="mb-2 font-bold text-white">
                What can I help you with today?
              </h4>
              <p className="text-sm leading-6 text-slate-300">
                Choose a suggestion below or type your own message.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {suggestions.map((item) => (
                  <button
                    key={item}
                    onClick={() => handleSuggestionClick(item)}
                    className="rounded-2xl border border-white/10 bg-slate-900/70 p-4 text-left text-sm font-medium text-slate-200 transition-all hover:border-blue-400/40 hover:bg-blue-500/10"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.role === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  <div
                    className={`flex max-w-[85%] gap-3 ${
                      message.role === "user"
                        ? "flex-row-reverse"
                        : "flex-row"
                    }`}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${
                        message.role === "user"
                          ? "bg-gradient-to-br from-blue-600 to-cyan-500"
                          : "bg-white/10"
                      }`}
                    >
                      {message.role === "user" ? "AC" : "🤖"}
                    </div>

                    <div>
                      <div
                        className={`rounded-[24px] px-5 py-4 text-sm leading-7 shadow-lg ${
                          message.role === "user"
                            ? "rounded-tr-md bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-blue-500/20"
                            : "rounded-tl-md border border-white/10 bg-slate-900/80 text-slate-200"
                        }`}
                      >
                        {message.text}
                      </div>

                      <p
                        className={`mt-2 text-xs text-slate-500 ${
                          message.role === "user"
                            ? "text-right"
                            : "text-left"
                        }`}
                      >
                        {message.time}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Input */}
        <div className="border-t border-white/10 p-4 md:p-5">
          <div className="mx-auto flex max-w-3xl items-end gap-3 rounded-[24px] border border-white/10 bg-slate-900/90 p-3">
            <button className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/5 text-lg transition hover:bg-white/10 sm:flex">
              📎
            </button>

            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Type your message here..."
              rows={1}
              className="max-h-32 min-h-[44px] flex-1 resize-none bg-transparent px-2 py-3 text-sm text-white outline-none placeholder:text-slate-500"
            />

            <button
              onClick={handleSend}
              className="h-11 shrink-0 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 text-sm font-bold text-white shadow-lg shadow-blue-500/30 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/40"
            >
              Send
            </button>
          </div>

          <p className="mx-auto mt-3 max-w-3xl text-center text-xs text-slate-500">
            This is frontend demo chat. Backend AI API integration will be
            added later.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Chat;
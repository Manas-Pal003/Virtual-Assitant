// src/Pages/dashboard/Notes.tsx

import { useMemo, useState, useEffect, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Brain,
  FileText,
  Lightbulb,
  Pin,
  PinOff,
  Plus,
  Rocket,
  Search,
  Trash2,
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
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";

type NoteCategory = "Project" | "Client" | "Idea" | "AI Memory" | "General";

type Note = {
  id: number;
  title: string;
  content: string;
  category: NoteCategory;
  pinned: boolean;
  createdAt: string;
};

const initialNotes: Note[] = [
  {
    id: 1,
    title: "Virtual Assistant Project Scope",
    content:
      "Build login, register, dashboard, AI chat, task management, notes, file upload, document Q&A, and settings modules.",
    category: "Project",
    pinned: true,
    createdAt: "Today",
  },
  {
    id: 2,
    title: "AI Assistant Memory",
    content:
      "The assistant should remember useful project details, user preferences, business information, and saved notes.",
    category: "AI Memory",
    pinned: true,
    createdAt: "Today",
  },
  {
    id: 3,
    title: "Client Proposal Idea",
    content:
      "Use the assistant to generate proposal drafts based on project requirements, budget, timeline, and technical scope.",
    category: "Client",
    pinned: false,
    createdAt: "Yesterday",
  },
  {
    id: 4,
    title: "Voice Assistant Feature",
    content:
      "Later add voice input and text-to-speech output so users can speak directly with the virtual assistant.",
    category: "Idea",
    pinned: false,
    createdAt: "2 days ago",
  },
];

const categories: ("All" | NoteCategory)[] = [
  "All",
  "Project",
  "Client",
  "Idea",
  "AI Memory",
  "General",
];

const NotesSkeleton = () => (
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

const Notes = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<"All" | NoteCategory>(
    "All"
  );
  const [open, setOpen] = useState(false);

  const [newNote, setNewNote] = useState({
    title: "",
    content: "",
    category: "General" as NoteCategory,
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const filteredNotes = useMemo(() => {
    return notes
      .filter((note) => {
        const keyword = search.toLowerCase();

        const matchesSearch =
          note.title.toLowerCase().includes(keyword) ||
          note.content.toLowerCase().includes(keyword) ||
          note.category.toLowerCase().includes(keyword);

        const matchesCategory =
          categoryFilter === "All" || note.category === categoryFilter;

        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => Number(b.pinned) - Number(a.pinned));
  }, [notes, search, categoryFilter]);

  const totalNotes = notes.length;
  const pinnedNotes = notes.filter((note) => note.pinned).length;
  const memoryNotes = notes.filter((note) => note.category === "AI Memory").length;
  const projectNotes = notes.filter((note) => note.category === "Project").length;
  const pinnedPercent = totalNotes ? Math.round((pinnedNotes / totalNotes) * 100) : 0;

  const handleAddNote = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!newNote.title.trim() || !newNote.content.trim()) return;

    const note: Note = {
      id: Date.now(),
      title: newNote.title,
      content: newNote.content,
      category: newNote.category,
      pinned: false,
      createdAt: "Just now",
    };

    setNotes((prev) => [note, ...prev]);
    setNewNote({
      title: "",
      content: "",
      category: "General",
    });
    setOpen(false);
  };

  const togglePin = (id: number) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, pinned: !note.pinned } : note
      )
    );
  };

  const deleteNote = (id: number) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  const getCategoryClass = (category: NoteCategory) => {
    if (category === "Project") return "border-blue-500/30 bg-blue-500/10 text-blue-300";
    if (category === "Client") return "border-cyan-500/30 bg-cyan-500/10 text-cyan-300";
    if (category === "Idea") return "border-yellow-500/30 bg-yellow-500/10 text-yellow-300";
    if (category === "AI Memory") return "border-purple-500/30 bg-purple-500/10 text-purple-300";
    return "border-slate-500/30 bg-slate-500/10 text-slate-300";
  };

  const getCategoryIcon = (category: NoteCategory) => {
    if (category === "Project") return <Rocket className="h-4 w-4" />;
    if (category === "Client") return <UserRound className="h-4 w-4" />;
    if (category === "Idea") return <Lightbulb className="h-4 w-4" />;
    if (category === "AI Memory") return <Brain className="h-4 w-4" />;
    return <FileText className="h-4 w-4" />;
  };

  if (isLoading) {
    return <NotesSkeleton />;
  }

  return (
    <>
      <div className="px-5 py-6 lg:px-8">
        <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-blue-600 via-blue-700 to-slate-900 p-6 shadow-2xl shadow-blue-950/40 md:p-8">
          <div className="absolute right-[-90px] top-[-90px] h-72 w-72 rounded-full bg-cyan-400/30 blur-3xl" />
          <div className="absolute bottom-[-100px] left-1/2 h-72 w-72 rounded-full bg-indigo-500/30 blur-3xl" />

          <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_320px] lg:items-center">
            <div>
              <Badge className="mb-5 rounded-full border-white/20 bg-white/10 px-4 py-2 text-cyan-100 hover:bg-white/10">
                AI Knowledge Base
              </Badge>

              <h1 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight md:text-5xl">
                Save ideas, project details, and important assistant memory.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-7 text-blue-100">
                Keep reusable information in one place so your assistant can later help with proposals, tasks, documents, and planning.
              </p>
              
              <Button
                onClick={() => setOpen(true)}
                className="mt-6 rounded-2xl bg-white px-6 py-6 text-sm font-bold text-slate-950 shadow-lg transition hover:-translate-y-0.5 hover:bg-slate-100"
              >
                + Create New Note
              </Button>
            </div>

            <Card className="rounded-[28px] border-white/15 bg-white/10 text-white backdrop-blur-xl">
              <CardHeader>
                <CardDescription className="text-blue-100">
                  Pinned Notes
                </CardDescription>
                <CardTitle className="text-4xl">{pinnedNotes}</CardTitle>
              </CardHeader>
              <CardContent>
                <Progress value={pinnedPercent} className="h-3" />
                <p className="mt-4 text-sm text-blue-100">
                  {pinnedNotes} important notes pinned
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: "Total Notes",
              value: totalNotes,
              icon: <BookOpen className="h-5 w-5" />,
              bg: "bg-blue-500/15",
            },
            {
              label: "Pinned",
              value: pinnedNotes,
              icon: <Pin className="h-5 w-5" />,
              bg: "bg-yellow-500/15",
            },
            {
              label: "AI Memory",
              value: memoryNotes,
              icon: <Brain className="h-5 w-5" />,
              bg: "bg-purple-500/15",
            },
            {
              label: "Project Notes",
              value: projectNotes,
              icon: <Rocket className="h-5 w-5" />,
              bg: "bg-cyan-500/15",
            },
          ].map((stat) => (
            <Card
              key={stat.label}
              className="rounded-[28px] border-white/10 bg-white/[0.04] text-white backdrop-blur-xl transition hover:-translate-y-1 hover:bg-white/[0.07]"
            >
              <CardContent className="p-5">
                <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl ${stat.bg}`}>
                  {stat.icon}
                </div>
                <p className="text-sm text-slate-400">{stat.label}</p>
                <h3 className="mt-2 text-3xl font-bold">{stat.value}</h3>
              </CardContent>
            </Card>
          ))}
        </section>

        <Card className="mt-6 rounded-[30px] border-white/10 bg-white/[0.04] text-white backdrop-blur-xl">
          <CardHeader>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <CardTitle className="text-xl">All Notes</CardTitle>
                <CardDescription className="mt-1 text-slate-400">
                  Search, filter, pin, and manage your saved notes.
                </CardDescription>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search notes..."
                    className="h-12 rounded-2xl border-white/10 bg-slate-900/80 pl-11 text-white placeholder:text-slate-500 focus-visible:ring-blue-500/30"
                  />
                </div>

                <Select
                  value={categoryFilter}
                  onValueChange={(value) =>
                    setCategoryFilter(value as "All" | NoteCategory)
                  }
                >
                  <SelectTrigger className="h-12 rounded-2xl border-white/10 bg-slate-900/80 text-white focus:ring-blue-500/30 sm:w-[180px]">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredNotes.map((note) => (
                <Card
                  key={note.id}
                  className="rounded-[28px] border-white/10 bg-slate-900/70 text-white transition hover:-translate-y-1 hover:border-blue-400/40 hover:bg-slate-900"
                >
                  <CardHeader>
                    <div className="mb-3 flex items-start justify-between gap-4">
                      <div className="flex flex-wrap gap-2">
                        <Badge
                          variant="outline"
                          className={`gap-1 rounded-full px-3 py-1 ${getCategoryClass(
                            note.category
                          )}`}
                        >
                          {getCategoryIcon(note.category)}
                          {note.category}
                        </Badge>

                        {note.pinned && (
                          <Badge
                            variant="outline"
                            className="rounded-full border-yellow-400/20 bg-yellow-500/10 px-3 py-1 text-yellow-300"
                          >
                            Pinned
                          </Badge>
                        )}
                      </div>

                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => togglePin(note.id)}
                        className="rounded-xl border border-white/10 bg-white/5 hover:bg-white/10"
                      >
                        {note.pinned ? (
                          <Pin className="h-4 w-4" />
                        ) : (
                          <PinOff className="h-4 w-4" />
                        )}
                      </Button>
                    </div>

                    <CardTitle className="text-lg leading-7">
                      {note.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-4 pt-2 leading-6 text-slate-400">
                      {note.content}
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    <Separator className="mb-4 bg-white/10" />

                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs text-slate-500">{note.createdAt}</p>

                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => deleteNote(note.id)}
                        className="rounded-xl border-red-400/20 bg-red-500/10 text-red-300 hover:bg-red-500/20 hover:text-red-200"
                      >
                        <Trash2 className="mr-2 h-3.5 w-3.5" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredNotes.length === 0 && (
              <Card className="mt-8 rounded-[26px] border-white/10 bg-slate-900/70 text-center text-white">
                <CardContent className="p-10">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                    <Search className="h-6 w-6" />
                  </div>
                  <h4 className="text-lg font-bold">No notes found</h4>
                  <p className="mt-2 text-sm text-slate-400">
                    Try changing your search keyword or category filter.
                  </p>
                </CardContent>
              </Card>
            )}
          </CardContent>
        </Card>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="border-white/10 bg-slate-950 text-white sm:max-w-xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">Create New Note</DialogTitle>
            <DialogDescription className="text-slate-400">
              Save an idea, memory, project detail, or client note.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleAddNote} className="space-y-4">
            <div className="space-y-2">
              <Label>Note Title</Label>
              <Input
                value={newNote.title}
                onChange={(e) =>
                  setNewNote((prev) => ({
                    ...prev,
                    title: e.target.value,
                  }))
                }
                placeholder="Enter note title"
                className="h-[52px] rounded-2xl border-white/10 bg-slate-900 text-white placeholder:text-slate-500 focus-visible:ring-blue-500/30"
              />
            </div>

            <div className="space-y-2">
              <Label>Category</Label>
              <Select
                value={newNote.category}
                onValueChange={(value) =>
                  setNewNote((prev) => ({
                    ...prev,
                    category: value as NoteCategory,
                  }))
                }
              >
                <SelectTrigger className="h-[52px] rounded-2xl border-white/10 bg-slate-900 text-white focus:ring-blue-500/30">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Project">Project</SelectItem>
                  <SelectItem value="Client">Client</SelectItem>
                  <SelectItem value="Idea">Idea</SelectItem>
                  <SelectItem value="AI Memory">AI Memory</SelectItem>
                  <SelectItem value="General">General</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Note Content</Label>
              <Textarea
                value={newNote.content}
                onChange={(e) =>
                  setNewNote((prev) => ({
                    ...prev,
                    content: e.target.value,
                  }))
                }
                placeholder="Write your note here..."
                rows={6}
                className="resize-none rounded-2xl border-white/10 bg-slate-900 text-white placeholder:text-slate-500 focus-visible:ring-blue-500/30"
              />
            </div>

            <div className="flex flex-col gap-3 pt-3 sm:flex-row">
              <Button
                type="submit"
                className="flex-1 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 py-6 font-bold text-white shadow-lg shadow-blue-500/30 hover:from-blue-700 hover:to-cyan-600"
              >
                Save Note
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
    </>
  );
};

export default Notes;
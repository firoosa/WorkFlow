import { useState, useEffect, useRef } from "react";
import Sidebar from "../components/layout/Sidebar";
import {
  Plus,
  Trash2,
  CheckCircle2,
  Circle,
  Flag,
  ListTodo,
  ClipboardCheck,
  Clock3,
  ChevronDown,
} from "lucide-react";

const PRIORITY = {
  high:   { label: "High",   bg: "bg-red-50",    text: "text-red-500",    dot: "bg-red-400",    border: "border-red-200"   },
  medium: { label: "Medium", bg: "bg-amber-50",  text: "text-amber-600",  dot: "bg-amber-400",  border: "border-amber-200" },
  low:    { label: "Low",    bg: "bg-green-50",  text: "text-green-600",  dot: "bg-green-400",  border: "border-green-200" },
};

const FILTERS = ["All", "Pending", "Completed"];

const STORAGE_KEY = "workflow_tasks";

function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export default function Tasks() {
  const [tasks, setTasks]         = useState(loadTasks);
  const [input, setInput]         = useState("");
  const [priority, setPriority]   = useState("medium");
  const [filter, setFilter]       = useState("All");
  const [showPriority, setShowPriority] = useState(false);
  const priorityRef = useRef(null);
  const inputRef    = useRef(null);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  // close priority dropdown on outside click
  useEffect(() => {
    function handler(e) {
      if (priorityRef.current && !priorityRef.current.contains(e.target)) {
        setShowPriority(false);
      }
    }
    document.addEventListener("mousedown", handler);
    document.addEventListener("touchstart", handler);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("touchstart", handler);
    };
  }, []);

  const handleAdd = () => {
    if (!input.trim()) return;
    const newTask = {
      id:        Date.now(),
      text:      input.trim(),
      priority,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
    setInput("");
    inputRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleAdd();
  };

  const handleToggle = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleDelete = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const total     = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending   = total - completed;

  const filtered = tasks.filter((t) => {
    if (filter === "Pending")   return !t.completed;
    if (filter === "Completed") return t.completed;
    return true;
  });

  const p = PRIORITY[priority];

  return (
    <Sidebar>
      <div className="max-w-3xl mx-auto px-4 lg:px-6 py-6 space-y-5">

        {/* ── PAGE TITLE ─────────────────────────────────────── */}
        <div>
          <h1 className="text-[24px] md:text-[30px] font-black text-[#14306d] leading-tight">
            Task Board
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Manage your daily tasks and track progress.
          </p>
        </div>

        {/* ── STAT CARDS ─────────────────────────────────────── */}
        <div className="grid grid-cols-3 gap-3">
          <StatCard
            icon={<ListTodo size={18} />}
            label="Total"
            value={total}
            bg="bg-[#dbe7ff]"
            color="text-[#3553a4]"
            valueCls="text-[#17357b]"
          />
          <StatCard
            icon={<ClipboardCheck size={18} />}
            label="Completed"
            value={completed}
            bg="bg-green-100"
            color="text-green-600"
            valueCls="text-green-700"
          />
          <StatCard
            icon={<Clock3 size={18} />}
            label="Pending"
            value={pending}
            bg="bg-amber-100"
            color="text-amber-600"
            valueCls="text-amber-700"
          />
        </div>

        {/* ── ADD TASK ───────────────────────────────────────── */}
        <div className="bg-white rounded-[22px] border border-gray-100 shadow-sm p-4">
          <div className="flex items-center gap-2">

            {/* PRIORITY PICKER */}
            <div className="relative shrink-0" ref={priorityRef}>
              <button
                onClick={() => setShowPriority((v) => !v)}
                className={`flex items-center gap-1.5 h-11 px-3 rounded-xl border text-[12px] font-bold transition ${p.bg} ${p.text} ${p.border}`}
              >
                <Flag size={13} />
                <span className="hidden sm:inline">{p.label}</span>
                <ChevronDown size={12} />
              </button>

              {showPriority && (
                <div className="absolute left-0 top-13 mt-1 w-36 bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden z-20">
                  {Object.entries(PRIORITY).map(([key, val]) => (
                    <button
                      key={key}
                      onClick={() => { setPriority(key); setShowPriority(false); }}
                      className={`w-full flex items-center gap-2.5 px-4 py-3 text-[13px] font-semibold transition ${
                        priority === key ? `${val.bg} ${val.text}` : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <span className={`w-2 h-2 rounded-full ${val.dot}`} />
                      {val.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* INPUT */}
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Add a new task..."
              className="flex-1 h-11 px-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-200 text-[14px] bg-gray-50"
            />

            {/* ADD BUTTON */}
            <button
              onClick={handleAdd}
              disabled={!input.trim()}
              className="h-11 w-11 min-w-[44px] rounded-xl bg-[#17357b] flex items-center justify-center text-white active:bg-[#1e43a0] transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Plus size={20} />
            </button>
          </div>
        </div>

        {/* ── FILTER TABS ────────────────────────────────────── */}
        <div className="flex gap-2">
          {FILTERS.map((f) => {
            const count = f === "All" ? total : f === "Pending" ? pending : completed;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-semibold transition ${
                  filter === f
                    ? "bg-[#17357b] text-white shadow-sm"
                    : "bg-white border border-gray-200 text-gray-500 hover:bg-gray-50"
                }`}
              >
                {f}
                <span
                  className={`text-[11px] font-bold px-1.5 py-0.5 rounded-md ${
                    filter === f ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* ── TASK LIST ──────────────────────────────────────── */}
        <div className="space-y-2">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center bg-white rounded-[22px] border border-gray-100">
              <div className="w-14 h-14 rounded-2xl bg-[#dbe7ff] flex items-center justify-center text-[#3553a4] mb-3">
                <ListTodo size={24} />
              </div>
              <p className="font-semibold text-gray-600 text-[15px]">
                {filter === "Completed" ? "No completed tasks yet" :
                 filter === "Pending"   ? "No pending tasks"       :
                 "No tasks yet"}
              </p>
              <p className="text-gray-400 text-sm mt-1">
                {filter === "All" ? "Add a task above to get started." : ""}
              </p>
            </div>
          ) : (
            filtered.map((task) => {
              const pr = PRIORITY[task.priority] || PRIORITY.medium;
              return (
                <div
                  key={task.id}
                  className={`group flex items-center gap-3 bg-white rounded-[18px] border px-4 py-3.5 transition ${
                    task.completed ? "border-gray-100 opacity-60" : "border-gray-100 hover:border-indigo-100 hover:shadow-sm"
                  }`}
                >
                  {/* CHECKBOX */}
                  <button
                    onClick={() => handleToggle(task.id)}
                    className="shrink-0 transition active:scale-90"
                    aria-label="Toggle complete"
                  >
                    {task.completed ? (
                      <CheckCircle2 size={22} className="text-green-500" />
                    ) : (
                      <Circle size={22} className="text-gray-300 hover:text-indigo-400 transition" />
                    )}
                  </button>

                  {/* TEXT */}
                  <p
                    className={`flex-1 text-[14px] font-medium leading-snug transition ${
                      task.completed ? "line-through text-gray-400" : "text-gray-800"
                    }`}
                  >
                    {task.text}
                  </p>

                  {/* PRIORITY BADGE */}
                  <span
                    className={`shrink-0 hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold ${pr.bg} ${pr.text}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${pr.dot}`} />
                    {pr.label}
                  </span>

                  {/* MOBILE PRIORITY DOT */}
                  <span className={`shrink-0 sm:hidden w-2.5 h-2.5 rounded-full ${pr.dot}`} />

                  {/* DELETE */}
                  <button
                    onClick={() => handleDelete(task.id)}
                    className="shrink-0 w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-300 hover:bg-red-50 hover:text-red-400 active:bg-red-100 transition opacity-0 group-hover:opacity-100"
                    aria-label="Delete task"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* CLEAR COMPLETED */}
        {completed > 0 && (
          <button
            onClick={() => setTasks((prev) => prev.filter((t) => !t.completed))}
            className="w-full py-3 rounded-xl border border-dashed border-gray-200 text-gray-400 text-[13px] font-semibold hover:border-red-200 hover:text-red-400 hover:bg-red-50 active:bg-red-100 transition"
          >
            Clear {completed} completed task{completed !== 1 ? "s" : ""}
          </button>
        )}

      </div>
    </Sidebar>
  );
}

/* ── Stat Card ─────────────────────────────────────────────────────────────── */
function StatCard({ icon, label, value, bg, color, valueCls }) {
  return (
    <div className="bg-white rounded-[20px] border border-gray-100 p-4 flex flex-col gap-2">
      <div className={`w-9 h-9 rounded-xl ${bg} ${color} flex items-center justify-center`}>
        {icon}
      </div>
      <div>
        <p className="text-[11px] font-bold tracking-widest text-gray-400 uppercase">{label}</p>
        <p className={`text-[26px] font-black leading-tight ${valueCls}`}>{value}</p>
      </div>
    </div>
  );
}
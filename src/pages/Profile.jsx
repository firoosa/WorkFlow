import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import {
  ShieldCheck,
  Bell,
  Lock,
  LogOut,
  ChevronRight,
  CheckCircle2,
  BriefcaseBusiness,
  Users,
  ListTodo,
  Pencil,
  Mail,
  Building2,
  Network,
  Star,
} from "lucide-react";

export default function Profile() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("workflow_user")) || {};
  const companies = JSON.parse(localStorage.getItem("workflow_companies")) || [];
  const groups = JSON.parse(localStorage.getItem("workflow_groups")) || [];
  const invitations = JSON.parse(localStorage.getItem("workflow_invitations")) || [];

  // stats derived from real data
  const userCompanies = companies.filter(
    (c) =>
      c.ownerId === user.id ||
      c.employees?.some((e) => e.id === user.id)
  );
  const userGroups = groups.filter((g) =>
    g.members?.some((m) => m.id === user.id) ||
    g.managers?.some((m) => m.id === user.id)
  );
  const pendingInvites = invitations.filter(
    (i) => i.email === user.email && i.status === "pending"
  ).length;

  const ROLE_COLORS = {
    owner:    { bg: "bg-purple-100", text: "text-purple-700", dot: "bg-purple-500" },
    admin:    { bg: "bg-blue-100",   text: "text-blue-700",   dot: "bg-blue-500"   },
    manager:  { bg: "bg-amber-100",  text: "text-amber-700",  dot: "bg-amber-500"  },
    employee: { bg: "bg-green-100",  text: "text-green-700",  dot: "bg-green-500"  },
  };
  const roleStyle = ROLE_COLORS[user.role] || ROLE_COLORS.employee;

  const initials = user.name
    ? user.name.split(" ").slice(0, 2).map((n) => n[0]).join("").toUpperCase()
    : "?";

  return (
    <Sidebar>
      <div className="max-w-5xl mx-auto px-4 lg:px-6 py-6 space-y-5">

        {/* ── HERO CARD ─────────────────────────────────────────────── */}
         {/* ── HERO CARD ─────────────────────────────────────────────── */}
        <div className="relative bg-white rounded-[28px] border border-gray-100 shadow-sm overflow-hidden p-6 md:p-8">

          {/* decorative circles */}
          <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[#eef2ff] opacity-60" />
          <div className="absolute -bottom-20 -left-10 w-52 h-52 rounded-full bg-[#eef2ff] opacity-40" />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-5">

            {/* AVATAR */}
            <div className="relative shrink-0">
              <div className="w-24 h-24 rounded-[20px] bg-[#dbe7ff] flex items-center justify-center text-[#17357b] font-black text-[32px]">
                {initials}
              </div>
              <div className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-full bg-green-400 border-2 border-white flex items-center justify-center">
                <CheckCircle2 size={14} className="text-white" />
              </div>
            </div>

            {/* INFO */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h1 className="text-[26px] md:text-[32px] font-black text-[#17357b] leading-tight truncate">
                    {user.name || "Unknown User"}
                  </h1>
                  <p className="text-gray-400 text-sm mt-1 flex items-center gap-1.5">
                    <Mail size={13} />
                    {user.email || "—"}
                  </p>
                </div>
                <button
                  onClick={() => navigate("/settings")}
                  className="w-9 h-9 min-w-[36px] rounded-xl bg-[#eef2ff] flex items-center justify-center text-[#4f46e5] active:bg-indigo-100 transition shrink-0"
                >
                  <Pencil size={15} />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 mt-4">
                <span className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-bold ${roleStyle.bg} ${roleStyle.text}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${roleStyle.dot}`} />
                  {user.role?.charAt(0).toUpperCase() + user.role?.slice(1) || "Member"}
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-bold bg-[#eef2ff] text-[#4f46e5]">
                  <Star size={11} />
                  Workflow Member
                </span>
              </div>
            </div>
          </div>

          {/* STAT ROW */}
          <div className="relative z-10 grid grid-cols-3 gap-3 mt-6 pt-5 border-t border-gray-100">
            {[
              { label: "Companies", value: userCompanies.length, icon: <Building2 size={15} /> },
              { label: "Groups",    value: userGroups.length,    icon: <Network size={15} />   },
              { label: "Pending",   value: pendingInvites,       icon: <Bell size={15} />      },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="flex items-center justify-center gap-1 text-gray-400 mb-1">
                  {s.icon}
                  <span className="text-[11px] font-semibold uppercase tracking-wide">{s.label}</span>
                </div>
                <p className="text-[28px] font-black text-[#17357b] leading-none">{s.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── GRID ──────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">

          {/* LEFT */}
          <div className="lg:col-span-4 space-y-4">

            {/* QUICK INFO */}
            <div className="bg-white rounded-[24px] border border-gray-100 p-5 space-y-3">
              <h2 className="text-[11px] font-bold tracking-widest text-gray-400 uppercase mb-4">
                About
              </h2>
              <InfoRow icon={<BriefcaseBusiness size={16} />} label="Role" value={user.role || "—"} />
              <InfoRow icon={<Mail size={16} />}               label="Email" value={user.email || "—"} />
              <InfoRow icon={<Building2 size={16} />}          label="Companies" value={userCompanies.length || "0"} />
              <InfoRow icon={<Network size={16} />}            label="Groups" value={userGroups.length || "0"} />
              <InfoRow icon={<Users size={16} />}              label="Member since" value={
                user.joinedAt
                  ? new Date(user.joinedAt).toLocaleDateString([], { month: "short", year: "numeric" })
                  : "—"
              } />
            </div>

            {/* COMPANIES */}
            {userCompanies.length > 0 && (
              <div className="bg-white rounded-[24px] border border-gray-100 p-5">
                <h2 className="text-[11px] font-bold tracking-widest text-gray-400 uppercase mb-4">
                  My Companies
                </h2>
                <div className="space-y-2">
                  {userCompanies.slice(0, 3).map((c) => (
                    <div
                      key={c.id}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl"
                    >
                      <div className="w-9 h-9 min-w-[36px] rounded-lg bg-[#dbe7ff] flex items-center justify-center text-[#17357b] font-black text-[14px]">
                        {c.companyName?.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-gray-800 text-[13px] truncate">{c.companyName}</p>
                        <p className="text-[11px] text-gray-400">{c.industry}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT */}
          <div className="lg:col-span-8 space-y-4">

            {/* PROGRESS STATS */}
            <div className="bg-white rounded-[24px] border border-gray-100 p-5">
              <h2 className="text-[11px] font-bold tracking-widest text-gray-400 uppercase mb-5">
                Activity
              </h2>
              <div className="space-y-5">
                <ProgressBar
                  label="Companies"
                  value={userCompanies.length}
                  max={10}
                  color="bg-[#17357b]"
                />
                <ProgressBar
                  label="Groups joined"
                  value={userGroups.length}
                  max={20}
                  color="bg-indigo-400"
                />
                <ProgressBar
                  label="Profile complete"
                  value={[user.name, user.email, user.role].filter(Boolean).length}
                  max={3}
                  color="bg-green-400"
                />
              </div>
            </div>

            {/* PREFERENCES */}
            <div className="bg-white rounded-[24px] border border-gray-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100">
                <h2 className="text-[11px] font-bold tracking-widest text-gray-400 uppercase">
                  Preferences
                </h2>
              </div>

              <div className="divide-y divide-gray-100">
                <SettingRow
                  icon={<ShieldCheck size={19} />}
                  bg="bg-indigo-50"
                  color="text-indigo-600"
                  title="Account"
                  desc="Personal info and account settings"
                />
                <SettingRow
                  icon={<Bell size={19} />}
                  bg="bg-orange-50"
                  color="text-orange-500"
                  title="Notifications"
                  desc="Email and push notification settings"
                />
                <SettingRow
                  icon={<Lock size={19} />}
                  bg="bg-green-50"
                  color="text-green-600"
                  title="Privacy & Security"
                  desc="Password, 2FA and privacy controls"
                />
              </div>
            </div>

            {/* LOGOUT */}
            <button
              onClick={() => {
                localStorage.removeItem("workflow_user");
                window.location.href = "/";
              }}
              className="w-full h-13 py-4 rounded-[18px] border border-red-100 bg-white text-red-500 font-bold flex items-center justify-center gap-2.5 hover:bg-red-50 active:bg-red-100 transition text-[14px]"
            >
              <LogOut size={18} />
              Sign out
            </button>

          </div>
        </div>
      </div>
    </Sidebar>
  );
}

/* ── Sub-components ────────────────────────────────────────────────────────── */

function InfoRow({ icon, label, value }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2 border-b border-gray-50 last:border-0">
      <div className="flex items-center gap-2 text-gray-400 text-[13px]">
        {icon}
        <span>{label}</span>
      </div>
      <span className="font-semibold text-gray-700 text-[13px] truncate max-w-[140px] text-right capitalize">
        {value}
      </span>
    </div>
  );
}

function ProgressBar({ label, value, max, color }) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-[13px] text-gray-500">{label}</span>
        <span className="font-black text-[#17357b] text-[14px]">{value}</span>
      </div>
      <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
        <div
          className={`h-full rounded-full ${color} transition-all duration-700`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function SettingRow({ icon, bg, color, title, desc }) {
  return (
    <button className="w-full px-5 py-4 flex items-center justify-between hover:bg-gray-50 active:bg-gray-100 transition">
      <div className="flex items-center gap-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${bg} ${color}`}>
          {icon}
        </div>
        <div className="text-left">
          <p className="font-semibold text-gray-800 text-[14px]">{title}</p>
          <p className="text-[12px] text-gray-400 mt-0.5">{desc}</p>
        </div>
      </div>
      <ChevronRight size={17} className="text-gray-300" />
    </button>
  );
}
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
} from "lucide-react";

export default function Profile() {

  const user =
    JSON.parse(localStorage.getItem("workflow_user")) || {};

  return (
    <Sidebar>

      <div className="max-w-6xl mx-auto px-4 lg:px-6 py-8">

        {/* PROFILE HEADER */}
        <div className="relative overflow-hidden rounded-[32px] bg-white border border-gray-100 shadow-sm p-6 md:p-8">

          {/* BG EFFECT */}
          <div className="absolute top-0 right-0 w-[220px] h-[220px] bg-[#eef2ff] rounded-full blur-3xl opacity-70 -translate-y-1/2 translate-x-1/3" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-6">

            {/* IMAGE */}
            <div className="relative">
              <img
                src="https://i.pravatar.cc/200?img=12"
                alt=""
                className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-xl"
              />

              <div className="absolute bottom-1 right-1 w-9 h-9 rounded-full bg-[#17357b] flex items-center justify-center border-4 border-white">
                <CheckCircle2
                  size={18}
                  className="text-white"
                />
              </div>
            </div>

            {/* USER INFO */}
            <div className="flex-1">

              <h1 className="text-[30px] md:text-[38px] font-black text-[#17357b]">
                {user.name || "Alex Rivera"}
              </h1>

              <div className="flex flex-wrap items-center gap-3 mt-3">

                <span className="px-4 py-1 rounded-full bg-[#dbe7ff] text-[#17357b] text-xs font-bold uppercase tracking-widest">
                  {user.role || "Admin"}
                </span>

                <span className="px-4 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-bold uppercase tracking-widest">
                  Workflow Member
                </span>

              </div>

              <p className="mt-4 text-gray-500 text-sm md:text-base">
                {user.email || "alex@company.com"}
              </p>

            </div>

          </div>

        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mt-6">

          {/* LEFT SIDE */}
          <div className="lg:col-span-4 space-y-5">

            {/* STATS */}
            <div className="bg-white rounded-[28px] border border-gray-100 shadow-sm p-6">

              <h2 className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-6">
                Statistics
              </h2>

              <div className="space-y-5">

                {/* TASKS */}
                <div>

                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-500">
                      Active Tasks
                    </span>

                    <span className="font-black text-[#17357b]">
                      12
                    </span>
                  </div>

                  <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
                    <div className="w-[65%] h-full bg-[#17357b]" />
                  </div>

                </div>

                {/* TEAM */}
                <div>

                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-500">
                      Team Members
                    </span>

                    <span className="font-black text-[#17357b]">
                      24
                    </span>
                  </div>

                  <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
                    <div className="w-[80%] h-full bg-orange-400" />
                  </div>

                </div>

              </div>

            </div>

            {/* QUICK INFO */}
            <div className="bg-white rounded-[28px] border border-gray-100 shadow-sm p-6 space-y-4">

              <InfoCard
                icon={<BriefcaseBusiness size={20} />}
                title="Department"
                value="Management"
              />

              <InfoCard
                icon={<Users size={20} />}
                title="Team"
                value="Operations"
              />

              <InfoCard
                icon={<ListTodo size={20} />}
                title="Projects"
                value="8 Active"
              />

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="lg:col-span-8">

            <div className="bg-white rounded-[28px] border border-gray-100 shadow-sm overflow-hidden">

              {/* HEADER */}
              <div className="px-6 py-5 border-b border-gray-100">

                <h2 className="text-[24px] font-black text-[#17357b]">
                  Preferences
                </h2>

              </div>

              {/* SETTINGS */}
              <div className="divide-y divide-gray-100">

                <SettingItem
                  icon={<ShieldCheck size={22} />}
                  bg="bg-indigo-50"
                  color="text-indigo-700"
                  title="Account"
                  desc="Personal information and account settings"
                />

                <SettingItem
                  icon={<Bell size={22} />}
                  bg="bg-orange-50"
                  color="text-orange-600"
                  title="Notifications"
                  desc="Manage email and push notifications"
                />

                <SettingItem
                  icon={<Lock size={22} />}
                  bg="bg-green-50"
                  color="text-green-600"
                  title="Privacy"
                  desc="Security and privacy settings"
                />

              </div>

              {/* LOGOUT */}
              <div className="p-6 bg-gray-50">

                <button
                  onClick={() => {
                    localStorage.removeItem("workflow_user");
                    window.location.href = "/";
                  }}
                  className="w-full h-14 rounded-2xl border border-red-100 bg-white text-red-500 font-bold flex items-center justify-center gap-3 hover:bg-red-50 transition"
                >

                  <LogOut size={20} />

                  Logout

                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

    </Sidebar>
  );
}

/* INFO CARD */
function InfoCard({ icon, title, value }) {
  return (
    <div className="flex items-center gap-4 bg-gray-50 rounded-2xl p-4">

      <div className="w-12 h-12 rounded-2xl bg-[#dbe7ff] text-[#17357b] flex items-center justify-center">
        {icon}
      </div>

      <div>
        <p className="text-xs font-bold tracking-widest uppercase text-gray-400">
          {title}
        </p>

        <h3 className="font-bold text-[#17357b] mt-1">
          {value}
        </h3>
      </div>

    </div>
  );
}

/* SETTING ITEM */
function SettingItem({
  icon,
  bg,
  color,
  title,
  desc,
}) {
  return (
    <button className="w-full px-6 py-5 flex items-center justify-between hover:bg-gray-50 transition">

      <div className="flex items-center gap-4">

        <div
          className={`w-12 h-12 rounded-2xl flex items-center justify-center ${bg} ${color}`}
        >
          {icon}
        </div>

        <div className="text-left">

          <h3 className="font-bold text-[#17357b]">
            {title}
          </h3>

          <p className="text-sm text-gray-500 mt-1">
            {desc}
          </p>

        </div>

      </div>

      <ChevronRight
        size={20}
        className="text-gray-400"
      />

    </button>
  );
}
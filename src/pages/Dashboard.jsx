import Sidebar from "../components/layout/Sidebar";
import {
  UserPlus,
  PlusCircle,
  BadgeCheck,
  Network,
  CalendarCheck,
  Clock3,
} from "lucide-react";

const departments = [
  {
    name: "Engineering",
    members: "18 Members • 4 Projects",
    badge: "ACTIVE",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Marketing",
    members: "12 Members • 2 Campaigns",
    badge: "ACTIVE",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "HR",
    members: "6 Members • 8 Openings",
    badge: "MEETING",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function Dashboard() {
  return (
    <Sidebar>
      <div className="space-y-7 p-4 lg:p-8">
        {/* TOP */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div>
            <h1 className="text-[26px] md:text-[32px] lg:text-[35px] font-medium text-[#14306d] leading-tight
                            font-h1 text-h1 text-primary mb-2">
              Office Dashboard
            </h1>

            <p className="text-gray-600 mt-2 text-sm md:text-base">
              Manage your organization's resources and departments.
            </p>
          </div>

          {/* BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-3 w-full xl:w-auto">
            <button className="h-12 px-5 rounded-xl bg-[#d7e4ff] text-[#3f5ba9] font-semibold flex items-center justify-center gap-2">
              <UserPlus size={18} />
              Invite Users
            </button>

            <button className="h-12 px-5 rounded-xl bg-[#17357b] text-white font-semibold flex items-center justify-center gap-2 shadow-lg">
              <PlusCircle size={18} />
              Create Group
            </button>
          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard icon={<BadgeCheck />} title="TOTAL EMPLOYEES" value="42" />
          <StatCard icon={<Network />} title="TOTAL GROUPS" value="5" />
          <StatCard icon={<CalendarCheck />} title="IN OFFICE TODAY" value="28" />
          <StatCard icon={<Clock3 />} title="PENDING REQUESTS" value="12" />
        </div>

        {/* DEPARTMENT HEADER */}
        <div className="flex items-center justify-between">
          <h2 className="text-[20px] md:text-[22px] font-bold text-[#17357b]">
            Departments
          </h2>

          <button className="text-[#4f46e5] font-semibold">
            View All Directory
          </button>
        </div>

        {/* DEPARTMENT CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-5">
          {departments.map((dept) => (
            <div
              key={dept.name}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition duration-300"
            >
              {/* IMAGE */}
              <div className="h-[150px] overflow-hidden relative">
                <img
                  src={dept.image}
                  alt=""
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                />

                <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-bold tracking-widest">
                  TECH STACK
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-[20px] lg:text-[24px] font-bold text-[#17357b]">
                      {dept.name}
                    </h3>

                    <p className="text-gray-500 mt-2 text-sm">{dept.members}</p>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      dept.badge === "ACTIVE"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {dept.badge}
                  </span>
                </div>

                {/* USERS */}
                <div className="flex items-center -space-x-2 mb-5">
                  <img
                    src="https://i.pravatar.cc/100?img=11"
                    alt=""
                    className="w-8 h-8 rounded-full border-2 border-white"
                  />
                  <img
                    src="https://i.pravatar.cc/100?img=14"
                    alt=""
                    className="w-8 h-8 rounded-full border-2 border-white"
                  />
                  <img
                    src="https://i.pravatar.cc/100?img=17"
                    alt=""
                    className="w-8 h-8 rounded-full border-2 border-white"
                  />
                  <div className="w-8 h-8 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-xs font-bold text-gray-500">
                    +15
                  </div>
                </div>

                {/* BUTTON */}
                <button className="w-full h-11 rounded-xl border border-gray-200 font-semibold text-gray-700 hover:bg-gray-50 transition">
                  Manage Group
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </Sidebar>
  );
}

function StatCard({ icon, title, value }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-4 shadow-sm">
      <div className="w-12 h-12 rounded-2xl bg-[#dbe7ff] flex items-center justify-center text-[#3553a4]">
        {icon}
      </div>
      <div>
        <p className="text-[10px] md:text-[11px] tracking-widest font-bold text-gray-500">
          {title}
        </p>
        <h2 className="text-[24px] lg:text-[30px] font-extrabold text-[#17357b] mt-1">
          {value}
        </h2>
      </div>
    </div>
  );
}
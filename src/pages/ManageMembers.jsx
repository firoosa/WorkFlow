import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import {
  ArrowLeft,
  Users,
  Shield,
  UserCog,
  UserMinus,
  ChevronDown,
  Building2,
  Search,
} from "lucide-react";

const ROLE_STYLES = {
  owner:    { bg: "bg-purple-50",  text: "text-purple-700",  label: "Owner"    },
  admin:    { bg: "bg-blue-50",    text: "text-blue-700",    label: "Admin"     },
  manager:  { bg: "bg-amber-50",   text: "text-amber-700",   label: "Manager"   },
  employee: { bg: "bg-green-50",   text: "text-green-700",   label: "Employee"  },
};

export default function ManageMembers() {
  const navigate = useNavigate();

  const currentUser = JSON.parse(localStorage.getItem("workflow_user")) || null;
  const company     = JSON.parse(localStorage.getItem("workflow_company")) || null;

  const isOwner = currentUser?.role === "owner";
  const isAdmin = currentUser?.role === "admin";
  const canEdit = isOwner || isAdmin;

  const getMembers = () => {
    const companies = JSON.parse(localStorage.getItem("workflow_companies")) || [];
    const found = companies.find((c) => c.id === company?.id);
    return found?.employees || [];
  };

  const [members, setMembers]             = useState(getMembers);
  const [search, setSearch]               = useState("");
  const [confirmDelete, setConfirmDelete] = useState(null);

  // dropdown state — stores member id + fixed position
  const [dropdown, setDropdown] = useState(null);
  // { memberId, top, left }

  const saveMembers = (updated) => {
    const companies = JSON.parse(localStorage.getItem("workflow_companies")) || [];
    const updatedCompanies = companies.map((c) =>
      c.id === company.id ? { ...c, employees: updated } : c
    );
    localStorage.setItem("workflow_companies", JSON.stringify(updatedCompanies));
    setMembers(updated);
  };

  const handleRoleChange = (memberId, newRole) => {
    const updated = members.map((m) =>
      m.id === memberId ? { ...m, role: newRole } : m
    );
    saveMembers(updated);
    setDropdown(null);
  };

  const handleRemove = (memberId) => {
    const updated = members.filter((m) => m.id !== memberId);
    saveMembers(updated);
    setConfirmDelete(null);
  };

  // ✅ calculate position exactly on click event
  const handleRoleButtonClick = useCallback((e, memberId) => {
    if (dropdown?.memberId === memberId) {
      setDropdown(null);
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const dropWidth = 144;
    const screenWidth = window.innerWidth;

    let left = rect.left;
    if (left + dropWidth > screenWidth - 8) {
      left = rect.right - dropWidth;
    }
    if (left < 8) left = 8;

    setDropdown({
      memberId,
      top: rect.bottom + 6,
      left,
    });
  }, [dropdown]);

  // close dropdown on outside click
  useEffect(() => {
    if (!dropdown) return;
    function handleOutside(e) {
      if (!e.target.closest("[data-dropdown]") && !e.target.closest("[data-role-btn]")) {
        setDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
    };
  }, [dropdown]);

  const filtered = members.filter(
    (m) =>
      m.name?.toLowerCase().includes(search.toLowerCase()) ||
      m.email?.toLowerCase().includes(search.toLowerCase()) ||
      m.role?.toLowerCase().includes(search.toLowerCase())
  );

  if (!company) {
    return (
      <Sidebar>
        <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#dbe7ff] flex items-center justify-center text-[#3553a4]">
            <Building2 size={28} />
          </div>
          <p className="text-gray-500 text-sm">No company selected.</p>
          <button
            onClick={() => navigate("/dashboard")}
            className="h-11 px-6 rounded-xl bg-[#17357b] text-white font-semibold text-sm"
          >
            Go to Dashboard
          </button>
        </div>
      </Sidebar>
    );
  }

  return (
    <Sidebar>
      <div className="p-4 lg:p-8 space-y-6">

        {/* TOP */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 min-w-[40px] rounded-xl bg-gray-100 flex items-center justify-center text-gray-600 active:bg-gray-200 transition"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="text-[22px] md:text-[28px] font-semibold text-[#14306d] leading-tight">
              Manage Members
            </h1>
            <p className="text-gray-500 text-sm mt-0.5">
              {company.companyName} · {members.length} member{members.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {["owner", "admin", "manager", "employee"].map((role) => {
            const count = members.filter((m) => m.role === role).length;
            const s = ROLE_STYLES[role];
            return (
              <div key={role} className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-3">
                <div className={`w-10 h-10 min-w-[40px] rounded-xl ${s.bg} flex items-center justify-center`}>
                  <Users size={18} className={s.text} />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">{role}s</p>
                  <p className="text-[22px] font-semibold text-gray-800 leading-tight">{count}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* SEARCH */}
        <div className="relative">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name, email or role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-12 pl-10 pr-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-200 text-[14px]"
          />
        </div>

        {/* MEMBERS LIST */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">

          {/* DESKTOP HEADER */}
          <div className="hidden sm:grid grid-cols-[1fr_200px_140px_52px] gap-4 px-5 py-3 border-b border-gray-100 bg-gray-50">
            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">Member</p>
            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">Email</p>
            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">Role</p>
            <p />
          </div>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center px-4">
              <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center mb-3">
                <Users size={24} className="text-gray-300" />
              </div>
              <p className="text-gray-500 font-semibold">No members found</p>
              <p className="text-gray-400 text-sm mt-1">
                {search ? "Try a different search term." : "Invite users to add members."}
              </p>
            </div>
          ) : (
            filtered.map((member, index) => {
              const s = ROLE_STYLES[member.role] || ROLE_STYLES.employee;
              const isLast = index === filtered.length - 1;

              return (
                <div
                  key={member.id}
                  className={`px-4 sm:px-5 py-4 ${!isLast ? "border-b border-gray-100" : ""}`}
                >

                  {/* MOBILE LAYOUT */}
                  <div className="flex items-center justify-between gap-3 sm:hidden">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 min-w-[40px] rounded-xl bg-[#dbe7ff] flex items-center justify-center text-[#3553a4] font-semibold text-[15px]">
                        {member.name?.charAt(0)?.toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-gray-800 text-[14px] truncate">{member.name}</p>
                        <p className="text-[12px] text-gray-400 truncate">{member.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {canEdit ? (
                        <button
                          data-role-btn
                          onClick={(e) => handleRoleButtonClick(e, member.id)}
                          className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold ${s.bg} ${s.text}`}
                        >
                          {s.label}
                          <ChevronDown size={11} />
                        </button>
                      ) : (
                        <span className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold ${s.bg} ${s.text}`}>
                          {s.label}
                        </span>
                      )}
                      {canEdit && (
                        <button
                          onClick={() => setConfirmDelete(member.id)}
                          className="w-8 h-8 min-w-[32px] rounded-xl bg-red-50 flex items-center justify-center text-red-500 active:bg-red-100 transition"
                        >
                          <UserMinus size={15} />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* DESKTOP LAYOUT */}
                  <div className="hidden sm:grid grid-cols-[1fr_200px_140px_52px] gap-4 items-center">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 min-w-[40px] rounded-xl bg-[#dbe7ff] flex items-center justify-center text-[#3553a4] font-semibold text-[15px]">
                        {member.name?.charAt(0)?.toUpperCase()}
                      </div>
                      <p className="font-semibold text-gray-800 text-[14px] truncate">{member.name}</p>
                    </div>
                    <p className="text-[13px] text-gray-500 truncate">{member.email}</p>
                    {canEdit ? (
                      <button
                        data-role-btn
                        onClick={(e) => handleRoleButtonClick(e, member.id)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-semibold w-fit ${s.bg} ${s.text}`}
                      >
                        {s.label}
                        <ChevronDown size={13} />
                      </button>
                    ) : (
                      <span className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold w-fit ${s.bg} ${s.text}`}>
                        {s.label}
                      </span>
                    )}
                    {canEdit && (
                      <button
                        onClick={() => setConfirmDelete(member.id)}
                        className="w-9 h-9 min-w-[36px] rounded-xl bg-red-50 flex items-center justify-center text-red-500 hover:bg-red-100 active:bg-red-100 transition"
                      >
                        <UserMinus size={16} />
                      </button>
                    )}
                  </div>

                </div>
              );
            })
          )}
        </div>

        {/* INVITE BUTTON */}
        {canEdit && (
          <button
            onClick={() => {
              localStorage.setItem("workflow_company", JSON.stringify(company));
              navigate("/invite-users");
            }}
            className="w-full h-12 rounded-xl bg-[#17357b] text-white font-semibold text-[14px] flex items-center justify-center gap-2 active:bg-[#1e43a0] transition"
          >
            <UserCog size={18} />
            Invite New Member
          </button>
        )}

      </div>

      {/* ROLE DROPDOWN — fixed position, calculated on click */}
      {dropdown && (
        <div
          data-dropdown
          style={{
            position: "fixed",
            top: dropdown.top,
            left: dropdown.left,
            zIndex: 9999,
          }}
          className="w-36 bg-white rounded-2xl border border-gray-100 shadow-2xl overflow-hidden"
        >
          {["admin", "manager", "employee"].map((role) => {
            const s = ROLE_STYLES[role];
            const isActive = members.find((m) => m.id === dropdown.memberId)?.role === role;
            return (
              <button
                key={role}
                onClick={() => handleRoleChange(dropdown.memberId, role)}
                className={`w-full px-4 py-3 text-left text-[13px] font-semibold flex items-center gap-2 transition ${
                  isActive
                    ? `${s.text} ${s.bg}`
                    : "text-gray-700 hover:bg-gray-50 active:bg-gray-100"
                }`}
              >
                <Shield size={13} />
                {s.label}
              </button>
            );
          })}
        </div>
      )}

      {/* CONFIRM DELETE MODAL */}
      {confirmDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
          onClick={(e) => { if (e.target === e.currentTarget) setConfirmDelete(null); }}
        >
          <div className="bg-white w-full max-w-sm rounded-[24px] shadow-2xl p-6">
            <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center mx-auto mb-4">
              <UserMinus size={26} className="text-red-500" />
            </div>
            <h2 className="text-[18px] font-semibold text-gray-800 text-center">
              Remove Member?
            </h2>
            <p className="text-gray-400 text-[13px] text-center mt-2">
              This member will lose access to{" "}
              <span className="font-semibold text-gray-600">{company.companyName}</span>.
              This action cannot be undone.
            </p>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setConfirmDelete(null)}
                className="flex-1 h-12 rounded-xl border border-gray-200 text-gray-600 font-semibold text-[14px] active:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => handleRemove(confirmDelete)}
                className="flex-1 h-12 rounded-xl bg-red-500 text-white font-semibold text-[14px] active:bg-red-600 transition"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}

    </Sidebar>
  );
}
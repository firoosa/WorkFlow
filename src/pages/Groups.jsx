import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import {
  Plus,
  Users,
  ChevronRight,
  Network,
  Trash2,
  UserPlus,
  X,
  Search,
  FolderOpen,
  ChevronDown,
  Shield,
} from "lucide-react";

export default function Groups() {
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("workflow_user")) || null;
  const company = JSON.parse(localStorage.getItem("workflow_company")) || null;

  const isOwner = currentUser?.role === "owner";
  const isAdmin = currentUser?.role === "admin";
  const isManager = currentUser?.role === "manager";
  const canManage = isOwner || isAdmin;
  const canAddSubGroup = isOwner || isAdmin || isManager;

  const getGroups = () => {
    const all = JSON.parse(localStorage.getItem("workflow_groups")) || [];
    return all.filter((g) => g.companyId === company?.id);
  };

  const getCompanyMembers = () => {
    const companies = JSON.parse(localStorage.getItem("workflow_companies")) || [];
    const found = companies.find((c) => c.id === company?.id);
    return found?.employees || [];
  };

  const [groups, setGroups] = useState(getGroups);
  const [search, setSearch] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showMembersModal, setShowMembersModal] = useState(null); // groupId
  const [expandedGroups, setExpandedGroups] = useState({});
  const [parentForNew, setParentForNew] = useState(null); // null = top-level

  const saveGroups = (updated) => {
    const all = JSON.parse(localStorage.getItem("workflow_groups")) || [];
    const others = all.filter((g) => g.companyId !== company?.id);
    localStorage.setItem("workflow_groups", JSON.stringify([...others, ...updated]));
    setGroups(updated);
  };

  const handleCreateGroup = (name, description, parentGroupId) => {
    const newGroup = {
      id: Date.now(),
      companyId: company?.id,
      name,
      description,
      parentGroupId: parentGroupId || null,
      managers: [{ id: currentUser.id, name: currentUser.name, role: currentUser.role }],
      members: [],
      createdAt: new Date().toISOString(),
    };
    const updated = [...groups, newGroup];
    saveGroups(updated);
    setShowCreateModal(false);
    setParentForNew(null);
  };

  const handleDeleteGroup = (groupId) => {
    if (!window.confirm("Delete this group and all its sub-groups?")) return;
    // delete group and all children recursively
    const getAllChildIds = (id) => {
      const children = groups.filter((g) => g.parentGroupId === id);
      return [id, ...children.flatMap((c) => getAllChildIds(c.id))];
    };
    const toDelete = new Set(getAllChildIds(groupId));
    saveGroups(groups.filter((g) => !toDelete.has(g.id)));
  };

  const handleAddMember = (groupId, member) => {
    const updated = groups.map((g) => {
      if (g.id !== groupId) return g;
      const already = g.members.find((m) => m.id === member.id);
      if (already) return g;
      return { ...g, members: [...g.members, member] };
    });
    saveGroups(updated);
  };

  const handleRemoveMember = (groupId, memberId) => {
    const updated = groups.map((g) =>
      g.id === groupId
        ? { ...g, members: g.members.filter((m) => m.id !== memberId) }
        : g
    );
    saveGroups(updated);
  };

  const toggleExpand = (groupId) => {
    setExpandedGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  // top-level groups only
  const topGroups = groups.filter(
    (g) =>
      g.parentGroupId === null &&
      g.name.toLowerCase().includes(search.toLowerCase())
  );

  const getSubGroups = (parentId) =>
    groups.filter((g) => g.parentGroupId === parentId);

  const companyMembers = getCompanyMembers();
  const activeGroup = groups.find((g) => g.id === showMembersModal);

  if (!company) {
    return (
      <Sidebar>
        <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#dbe7ff] flex items-center justify-center text-[#3553a4]">
            <Network size={28} />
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
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-[22px] md:text-[28px] font-semibold text-[#14306d] leading-tight">
              Groups
            </h1>
            <p className="text-gray-500 text-sm mt-0.5">
              {company.companyName} · {groups.length} group{groups.length !== 1 ? "s" : ""}
            </p>
          </div>

          {canManage && (
            <button
              onClick={() => { setParentForNew(null); setShowCreateModal(true); }}
              className="flex items-center gap-2 h-11 px-5 rounded-xl bg-[#17357b] text-white font-semibold text-[13px] active:bg-[#1e43a0] transition"
            >
              <Plus size={17} />
              New Group
            </button>
          )}
        </div>

        {/* SEARCH */}
        <div className="relative">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search groups..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-12 pl-10 pr-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-200 text-[14px]"
          />
        </div>

        {/* GROUPS LIST */}
        {topGroups.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 rounded-2xl bg-[#dbe7ff] flex items-center justify-center text-[#3553a4] mb-4">
              <Network size={28} />
            </div>
            <h3 className="text-[17px] font-semibold text-gray-700">No groups yet</h3>
            <p className="text-gray-400 text-sm mt-1">
              {canManage ? "Create your first group to get started." : "No groups have been created yet."}
            </p>
            {canManage && (
              <button
                onClick={() => { setParentForNew(null); setShowCreateModal(true); }}
                className="mt-5 h-11 px-6 rounded-xl bg-[#17357b] text-white font-semibold text-sm flex items-center gap-2"
              >
                <Plus size={17} />
                New Group
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {topGroups.map((group) => (
              <GroupCard
                key={group.id}
                group={group}
                subGroups={getSubGroups(group.id)}
                allGroups={groups}
                expanded={expandedGroups[group.id]}
                onToggleExpand={() => toggleExpand(group.id)}
                onOpenChat={() => {
                  localStorage.setItem("workflow_active_group", JSON.stringify(group));
                  navigate(`/group-chat/${group.id}`);
                }}
                onAddSubGroup={() => { setParentForNew(group.id); setShowCreateModal(true); }}
                onDelete={() => handleDeleteGroup(group.id)}
                onManageMembers={() => setShowMembersModal(group.id)}
                canManage={canManage}
                canAddSubGroup={canAddSubGroup}
                navigate={navigate}
                expandedGroups={expandedGroups}
                onToggleSubExpand={toggleExpand}
                onSubOpenChat={(g) => {
                  localStorage.setItem("workflow_active_group", JSON.stringify(g));
                  navigate(`/group-chat/${g.id}`);
                }}
                onSubDelete={handleDeleteGroup}
                onSubManageMembers={(id) => setShowMembersModal(id)}
                onSubAddSubGroup={(id) => { setParentForNew(id); setShowCreateModal(true); }}
                getSubGroups={getSubGroups}
              />
            ))}
          </div>
        )}

      </div>

      {/* CREATE GROUP MODAL */}
      {showCreateModal && (
        <CreateGroupModal
          parentGroup={groups.find((g) => g.id === parentForNew) || null}
          onClose={() => { setShowCreateModal(false); setParentForNew(null); }}
          onCreate={handleCreateGroup}
          parentForNew={parentForNew}
        />
      )}

      {/* MANAGE MEMBERS MODAL */}
      {showMembersModal && activeGroup && (
        <GroupMembersModal
          group={activeGroup}
          companyMembers={companyMembers}
          onClose={() => setShowMembersModal(null)}
          onAdd={(member) => handleAddMember(showMembersModal, member)}
          onRemove={(memberId) => handleRemoveMember(showMembersModal, memberId)}
          canManage={canManage}
        />
      )}

    </Sidebar>
  );
}

// ─── Group Card ───────────────────────────────────────────────────────────────
function GroupCard({
  group, subGroups, allGroups, expanded, onToggleExpand,
  onOpenChat, onAddSubGroup, onDelete, onManageMembers,
  canManage, canAddSubGroup, navigate,
  expandedGroups, onToggleSubExpand,
  onSubOpenChat, onSubDelete, onSubManageMembers, onSubAddSubGroup,
  getSubGroups, depth = 0,
}) {
  return (
    <div className={`${depth > 0 ? "ml-4 sm:ml-8" : ""}`}>
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">

        {/* CARD HEADER */}
        <div className="p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">

            {/* LEFT */}
            <div className="flex items-start gap-3 min-w-0 flex-1">
              <div className="w-11 h-11 min-w-[44px] rounded-xl bg-[#eef2ff] flex items-center justify-center text-[#4f46e5]">
                <FolderOpen size={20} />
              </div>
              <div className="min-w-0">
                <h3 className="font-semibold text-gray-800 text-[15px] truncate">{group.name}</h3>
                {group.description && (
                  <p className="text-[12px] text-gray-400 mt-0.5 truncate">{group.description}</p>
                )}
                <div className="flex items-center gap-3 mt-2 flex-wrap">
                  <span className="flex items-center gap-1 text-[11px] text-gray-400">
                    <Users size={12} />
                    {group.members.length} member{group.members.length !== 1 ? "s" : ""}
                  </span>
                  {subGroups.length > 0 && (
                    <span className="flex items-center gap-1 text-[11px] text-gray-400">
                      <Network size={12} />
                      {subGroups.length} sub-group{subGroups.length !== 1 ? "s" : ""}
                    </span>
                  )}
                  {group.managers.length > 0 && (
                    <span className="flex items-center gap-1 text-[11px] text-blue-500">
                      <Shield size={12} />
                      {group.managers[0].name}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT ACTIONS */}
            <div className="flex items-center gap-2 shrink-0">
              {subGroups.length > 0 && (
                <button
                  onClick={onToggleExpand}
                  className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400 active:bg-gray-100 transition"
                >
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${expanded ? "rotate-180" : ""}`}
                  />
                </button>
              )}
              <button
                onClick={onOpenChat}
                className="w-8 h-8 rounded-lg bg-[#eef2ff] flex items-center justify-center text-[#4f46e5] active:bg-indigo-100 transition"
                title="Open Chat"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex items-center gap-2 mt-4 flex-wrap">
            <button
              onClick={onOpenChat}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#17357b] text-white text-[12px] font-semibold active:bg-[#1e43a0] transition"
            >
              Open Chat
            </button>

            {canManage && (
              <button
                onClick={onManageMembers}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gray-50 border border-gray-200 text-gray-700 text-[12px] font-semibold active:bg-gray-100 transition"
              >
                <UserPlus size={13} />
                Members
              </button>
            )}

            {canAddSubGroup && (
              <button
                onClick={onAddSubGroup}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gray-50 border border-gray-200 text-gray-700 text-[12px] font-semibold active:bg-gray-100 transition"
              >
                <Plus size={13} />
                Sub-group
              </button>
            )}

            {canManage && (
              <button
                onClick={onDelete}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-red-50 text-red-500 text-[12px] font-semibold active:bg-red-100 transition ml-auto"
              >
                <Trash2 size={13} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* SUB-GROUPS */}
      {expanded && subGroups.length > 0 && (
        <div className="mt-2 space-y-2">
          {subGroups.map((sub) => (
            <GroupCard
              key={sub.id}
              group={sub}
              subGroups={getSubGroups(sub.id)}
              allGroups={allGroups}
              expanded={expandedGroups[sub.id]}
              onToggleExpand={() => onToggleSubExpand(sub.id)}
              onOpenChat={() => onSubOpenChat(sub)}
              onAddSubGroup={() => onSubAddSubGroup(sub.id)}
              onDelete={() => onSubDelete(sub.id)}
              onManageMembers={() => onSubManageMembers(sub.id)}
              canManage={canManage}
              canAddSubGroup={canAddSubGroup}
              navigate={navigate}
              expandedGroups={expandedGroups}
              onToggleSubExpand={onToggleSubExpand}
              onSubOpenChat={onSubOpenChat}
              onSubDelete={onSubDelete}
              onSubManageMembers={onSubManageMembers}
              onSubAddSubGroup={onSubAddSubGroup}
              getSubGroups={getSubGroups}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Create Group Modal ───────────────────────────────────────────────────────
function CreateGroupModal({ parentGroup, onClose, onCreate, parentForNew }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onCreate(name.trim(), description.trim(), parentForNew);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white w-full max-w-md rounded-[24px] shadow-2xl overflow-hidden">
        <div className="bg-[#17357b] px-6 py-5 flex items-center justify-between">
          <div>
            <h2 className="text-[18px] font-semibold text-white">
              {parentGroup ? `New Sub-group` : "New Group"}
            </h2>
            <p className="text-white/60 text-[13px] mt-0.5">
              {parentGroup ? `Under: ${parentGroup.name}` : `Create a department group`}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center text-white active:bg-white/25"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="text-[13px] font-semibold text-gray-700">Group Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Engineering, Marketing..."
              className="w-full mt-2 h-12 px-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-300 text-[14px]"
            />
          </div>

          <div>
            <label className="text-[13px] font-semibold text-gray-700">
              Description <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <textarea
              rows="3"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What does this group do?"
              className="w-full mt-2 p-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-300 resize-none text-[14px]"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-12 rounded-xl border border-gray-200 text-gray-600 font-semibold text-[14px] active:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 h-12 rounded-xl bg-[#17357b] text-white font-semibold text-[14px] active:bg-[#1e43a0]"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── Group Members Modal ──────────────────────────────────────────────────────
function GroupMembersModal({ group, companyMembers, onClose, onAdd, onRemove, canManage }) {
  const [search, setSearch] = useState("");

  const availableMembers = companyMembers.filter(
    (m) =>
      !group.members.find((gm) => gm.id === m.id) &&
      (m.name?.toLowerCase().includes(search.toLowerCase()) ||
        m.email?.toLowerCase().includes(search.toLowerCase()))
  );

  const ROLE_STYLES = {
    owner:    { bg: "bg-purple-50", text: "text-purple-700" },
    admin:    { bg: "bg-blue-50",   text: "text-blue-700"   },
    manager:  { bg: "bg-amber-50",  text: "text-amber-700"  },
    employee: { bg: "bg-green-50",  text: "text-green-700"  },
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white w-full max-w-md rounded-[24px] shadow-2xl overflow-hidden max-h-[85vh] flex flex-col">

        {/* HEADER */}
        <div className="bg-[#17357b] px-6 py-5 flex items-center justify-between shrink-0">
          <div>
            <h2 className="text-[18px] font-semibold text-white">{group.name}</h2>
            <p className="text-white/60 text-[13px] mt-0.5">
              {group.members.length} member{group.members.length !== 1 ? "s" : ""}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center text-white active:bg-white/25"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">

          {/* CURRENT MEMBERS */}
          <div>
            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-2">
              Current Members
            </p>
            {group.members.length === 0 ? (
              <p className="text-gray-400 text-[13px] text-center py-4">No members yet</p>
            ) : (
              <div className="space-y-2">
                {group.members.map((m) => {
                  const s = ROLE_STYLES[m.role] || ROLE_STYLES.employee;
                  return (
                    <div key={m.id} className="flex items-center justify-between gap-3 p-3 bg-gray-50 rounded-xl">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 min-w-[36px] rounded-lg bg-[#dbe7ff] flex items-center justify-center text-[#3553a4] font-semibold text-[13px]">
                          {m.name?.charAt(0)?.toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-gray-800 text-[13px] truncate">{m.name}</p>
                          <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${s.bg} ${s.text}`}>
                            {m.role}
                          </span>
                        </div>
                      </div>
                      {canManage && (
                        <button
                          onClick={() => onRemove(m.id)}
                          className="w-8 h-8 min-w-[32px] rounded-lg bg-red-50 flex items-center justify-center text-red-500 active:bg-red-100"
                        >
                          <X size={14} />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* ADD MEMBERS */}
          {canManage && (
            <div>
              <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-2">
                Add Members
              </p>
              <div className="relative mb-3">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search company members..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full h-10 pl-9 pr-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-200 text-[13px]"
                />
              </div>

              {availableMembers.length === 0 ? (
                <p className="text-gray-400 text-[13px] text-center py-4">
                  {companyMembers.length === 0
                    ? "No employees in this company yet."
                    : "All members already added."}
                </p>
              ) : (
                <div className="space-y-2">
                  {availableMembers.map((m) => {
                    const s = ROLE_STYLES[m.role] || ROLE_STYLES.employee;
                    return (
                      <div key={m.id} className="flex items-center justify-between gap-3 p-3 bg-gray-50 rounded-xl">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-9 h-9 min-w-[36px] rounded-lg bg-[#dbe7ff] flex items-center justify-center text-[#3553a4] font-semibold text-[13px]">
                            {m.name?.charAt(0)?.toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-gray-800 text-[13px] truncate">{m.name}</p>
                            <p className="text-[11px] text-gray-400 truncate">{m.email}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => onAdd(m)}
                          className="w-8 h-8 min-w-[32px] rounded-lg bg-[#eef2ff] flex items-center justify-center text-[#4f46e5] active:bg-indigo-100"
                        >
                          <Plus size={15} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
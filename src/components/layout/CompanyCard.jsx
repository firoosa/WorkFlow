// import { useState, useRef, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Building2,
//   MoreVertical,
//   Users,
//   UsersRound,
//   UserPlus,
//   Pencil,
//   Trash2,
//   BriefcaseBusiness,
//   Cpu,
// } from "lucide-react";

// export default function CompanyCard({
//   company,
//   onEdit,
//   onDelete,
//   onManageMembers,
//   onInviteUsers,
// }) {
//   const [openMenu, setOpenMenu] = useState(false);
//   const menuRef = useRef(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     function handleOutsideClick(e) {
//       if (menuRef.current && !menuRef.current.contains(e.target)) {
//         setOpenMenu(false);
//       }
//     }
//     document.addEventListener("mousedown", handleOutsideClick);
//     document.addEventListener("touchstart", handleOutsideClick);
//     return () => {
//       document.removeEventListener("mousedown", handleOutsideClick);
//       document.removeEventListener("touchstart", handleOutsideClick);
//     };
//   }, []);

//   return (
//     <div className="bg-white rounded-[20px] border border-gray-100 overflow-hidden w-full">

//       {/* HEADER */}
//       <div className="relative bg-[#17357b] px-[18px] pt-5 pb-[18px] overflow-hidden">

//         {/* BG circles */}
//         <div className="absolute -top-14 -right-9 w-[150px] h-[150px] rounded-full bg-white/[0.06] pointer-events-none" />
//         <div className="absolute -bottom-10 -left-6 w-[100px] h-[100px] rounded-full bg-white/[0.05] pointer-events-none" />

//         {/* TOP ROW */}
//         <div className="relative z-10 flex items-start justify-between">

//           {/* Icon */}
//           <div className="w-12 h-12 min-w-[48px] rounded-[13px] bg-white/15 flex items-center justify-center text-white">
//             <Building2 size={22} />
//           </div>

//           {/* Menu */}
//           <div className="relative" ref={menuRef}>
//             <button
//               onClick={() => setOpenMenu(!openMenu)}
//               className="w-10 h-10 min-w-[40px] rounded-[11px] bg-white/15 flex items-center justify-center text-white active:bg-white/25 transition"
//               aria-label="More options"
//             >
//               <MoreVertical size={18} />
//             </button>

//             {openMenu && (
//               <div className="absolute right-0 top-12 w-44 bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden z-20">
//                 <button
//                   onClick={() => { onEdit?.(company); setOpenMenu(false); }}
//                   className="w-full px-4 py-[13px] flex items-center gap-3 text-sm text-gray-700 active:bg-gray-50"
//                 >
//                   <Pencil size={15} /> Edit company
//                 </button>
//                 <div className="h-px bg-gray-100" />
//                 <button
//                   onClick={() => { onDelete?.(company.id); setOpenMenu(false); }}
//                   className="w-full px-4 py-[13px] flex items-center gap-3 text-sm text-red-500 active:bg-red-50"
//                 >
//                   <Trash2 size={15} /> Delete company
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Company info */}
//         <div className="relative z-10 mt-[14px]">
//           <h2 className="text-[20px] font-semibold text-white leading-snug">
//             {company.companyName}
//           </h2>
//           <div className="inline-flex items-center gap-[5px] mt-[6px] bg-white/[0.12] rounded-full px-[10px] py-1">
//             <Cpu size={12} className="text-white/70" />
//             <span className="text-[12px] text-white/80">{company.industry}</span>
//           </div>
//         </div>
//       </div>

//       {/* BODY */}
//       <div className="px-4 pt-4 pb-0">

//         {/* Description */}
//         <p className="text-[13px] text-gray-500 leading-relaxed">
//           {company.description}
//         </p>

//         {/* Stats */}
//         <div className="grid grid-cols-2 gap-[10px] mt-[14px]">
//           <div className="bg-gray-50 rounded-[14px] px-[14px] py-[13px] border border-gray-100">
//             <div className="flex items-center gap-[6px] text-gray-400">
//               <Users size={14} />
//               <span className="text-[11px] font-semibold tracking-wide uppercase">Employees</span>
//             </div>
//             <p className="text-[22px] font-semibold text-gray-800 mt-[6px]">
//               {company.employees?.length || 0}
//             </p>
//           </div>

//           <div className="bg-gray-50 rounded-[14px] px-[14px] py-[13px] border border-gray-100">
//             <div className="flex items-center gap-[6px] text-gray-400">
//               <BriefcaseBusiness size={14} />
//               <span className="text-[11px] font-semibold tracking-wide uppercase">Size</span>
//             </div>
//             <p className="text-[14px] font-semibold text-gray-800 mt-2 leading-snug">
//               {company.size}
//             </p>
//           </div>
//         </div>

//         {/* Action buttons */}
//         <div className="grid grid-cols-2 gap-2 mt-3">
//           <button
//             onClick={() => onManageMembers?.(company)}
//             className="flex items-center justify-center gap-[7px] min-h-[48px] rounded-[13px] bg-[#17357b] text-white text-[13px] font-semibold active:bg-[#1e43a0] transition"
//           >
//             <UsersRound size={17} />
//             members
//           </button>

//           <button
//             onClick={() => {
//               onInviteUsers?.(company);
//               navigate("/invite-users");
//             }}
//             className="flex items-center justify-center gap-[7px] min-h-[48px] rounded-[13px] bg-gray-50 border border-gray-200 text-gray-700 text-[13px] font-semibold active:bg-gray-100 transition"
//           >
//             <UserPlus size={17} />
//             Invite users
//           </button>
//         </div>
//       </div>

//       {/* FOOTER */}
//       <div className="flex items-center justify-between px-4 py-[13px] mt-3 border-t border-gray-100 gap-3">
//         <div className="min-w-0 flex-1">
//           <p className="text-[11px] text-gray-400 font-semibold tracking-wide uppercase">
//             Company email
//           </p>
//           <p className="text-[13px] font-semibold text-gray-700 mt-[3px] truncate">
//             {company.companyEmail}
//           </p>
//         </div>

//         <div className="w-10 h-10 min-w-[40px] rounded-[11px] bg-blue-50 flex items-center justify-center text-blue-700 font-semibold text-[16px]">
//           {company.companyName?.charAt(0)}
//         </div>
//       </div>

//     </div>
//   );
// }

// import { useState, useRef, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import EditCompany from "../../pages/EditCompany";
// import {
//   Building2,
//   MoreVertical,
//   Users,
//   UsersRound,
//   UserPlus,
//   Pencil,
//   Trash2,
//   BriefcaseBusiness,
//   Cpu,
// } from "lucide-react";

// export default function CompanyCard({
//   company,
//   currentUser,
//   onEdit,
//   onDelete,
//   onManageMembers,
//   onInviteUsers,
// }) {
//   const [openMenu, setOpenMenu] = useState(false);
//   const menuRef = useRef(null);
//   const navigate = useNavigate();

//   const isOwner = currentUser?.role === "owner";
//   const isAdmin = currentUser?.role === "admin";
//   const isManager = currentUser?.role === "manager";
//   const canEdit = isOwner || isAdmin;
//   const canDelete = isOwner;
//   const canManageMembers = isOwner || isAdmin;
//   const canInviteUsers = isOwner || isAdmin || isManager;
//   const showMenu = canEdit || canDelete;

//   useEffect(() => {
//     function handleOutsideClick(e) {
//       if (menuRef.current && !menuRef.current.contains(e.target)) {
//         setOpenMenu(false);
//       }
//     }
//     document.addEventListener("mousedown", handleOutsideClick);
//     document.addEventListener("touchstart", handleOutsideClick);
//     return () => {
//       document.removeEventListener("mousedown", handleOutsideClick);
//       document.removeEventListener("touchstart", handleOutsideClick);
//     };
//   }, []);

//   return (
//     <div className="bg-white rounded-[20px] border border-gray-100 overflow-hidden w-full">

//       {/* HEADER */}
//       <div className="relative bg-[#17357b] px-[18px] pt-5 pb-[18px] overflow-hidden">

//         {/* BG circles */}
//         <div className="absolute -top-14 -right-9 w-[150px] h-[150px] rounded-full bg-white/[0.06] pointer-events-none" />
//         <div className="absolute -bottom-10 -left-6 w-[100px] h-[100px] rounded-full bg-white/[0.05] pointer-events-none" />

//         {/* TOP ROW */}
//         <div className="relative z-10 flex items-start justify-between">

//           {/* Icon */}
//           <div className="w-12 h-12 min-w-[48px] rounded-[13px] bg-white/15 flex items-center justify-center text-white">
//             <Building2 size={22} />
//           </div>

//           {/* Menu — only visible to owner or admin */}
//           {showMenu && (
//             <div className="relative" ref={menuRef}>
//               <button
//                 onClick={() => setOpenMenu(!openMenu)}
//                 className="w-10 h-10 min-w-[40px] rounded-[11px] bg-white/15 flex items-center justify-center text-white active:bg-white/25 transition"
//                 aria-label="More options"
//               >
//                 <MoreVertical size={18} />
//               </button>

//               {openMenu && (
//                 <div className="absolute right-0 top-12 w-44 bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden z-20">

//                   {canEdit && (
//                     <button
//                       onClick={() => { onEdit?.(company); setOpenMenu(false);
//                         navigate(`/edit-company/${company.id}`);
//                        }}
//                       className="w-full px-4 py-[13px] flex items-center gap-3 text-sm text-gray-700 active:bg-gray-50"
//                     >
//                       <Pencil size={15} /> Edit company
//                     </button>
//                   )}

//                   {canEdit && canDelete && (
//                     <div className="h-px bg-gray-100" />
//                   )}

//                   {canDelete && (
//                     <button
//                       onClick={() => { onDelete?.(company.id); setOpenMenu(false); }}
//                       className="w-full px-4 py-[13px] flex items-center gap-3 text-sm text-red-500 active:bg-red-50"
//                     >
//                       <Trash2 size={15} /> Delete company
//                     </button>
//                   )}
//                 </div>
//               )}
//             </div>
//           )}
//         </div>

//         {/* Company info */}
//         <div className="relative z-10 mt-[14px]">
//           <h2 className="text-[20px] font-semibold text-white leading-snug">
//             {company.companyName}
//           </h2>
//           <div className="inline-flex items-center gap-[5px] mt-[6px] bg-white/[0.12] rounded-full px-[10px] py-1">
//             <Cpu size={12} className="text-white/70" />
//             <span className="text-[12px] text-white/80">{company.industry}</span>
//           </div>
//         </div>
//       </div>

//       {/* BODY */}
//       <div className="px-4 pt-4 pb-0">

//         {/* Description */}
//         <p className="text-[13px] text-gray-500 leading-relaxed">
//           {company.description}
//         </p>

//         {/* Stats */}
//         <div className="grid grid-cols-2 gap-[10px] mt-[14px]">
//           <div className="bg-gray-50 rounded-[14px] px-[14px] py-[9px] border border-gray-100">
//             <div className="flex items-center gap-[6px] text-gray-400">
//               <Users size={14} />
//               <span className="text-[11px] font-semibold tracking-wide uppercase">Employees</span>
//             </div>
//             <p className="text-[22px] font-semibold text-gray-800 mt-[4px]">
//               {company.employees?.length || 0}
//             </p>
//           </div>

//           <div className="bg-gray-50 rounded-[14px] px-[14px] py-[9px] border border-gray-100">
//             <div className="flex items-center gap-[6px] text-gray-400">
//               <BriefcaseBusiness size={14} />
//               <span className="text-[11px] font-semibold tracking-wide uppercase">Size</span>
//             </div>
//             <p className="text-[14px] font-semibold text-gray-800 mt-[6px] leading-snug">
//               {company.size}
//             </p>
//           </div>
//         </div>

//         {/* Action buttons — shown based on role */}
//         {(canManageMembers || canInviteUsers) && (
//           <div className="grid grid-cols-2 gap-2 mt-3">

//             {canManageMembers && (
//               <button
//                 onClick={() => onManageMembers?.(company)}
//                 className="flex items-center justify-center gap-[7px] min-h-[48px] rounded-[13px] bg-[#17357b] text-white text-[13px] font-semibold active:bg-[#1e43a0] transition"
//               >
//                 <UsersRound size={17} />
//                 Members
//               </button>
//             )}

//             {canInviteUsers && (
//               <button
//                 onClick={() => {
//                   onInviteUsers?.(company);
//                   navigate("/invite-users");
//                 }}
//                 className={`flex items-center justify-center gap-[7px] min-h-[48px] rounded-[13px] bg-gray-50 border border-gray-200 text-gray-700 text-[13px] font-semibold active:bg-gray-100 transition ${
//                   !canManageMembers ? "col-span-2" : ""
//                 }`}
//               >
//                 <UserPlus size={17} />
//                 Invite users
//               </button>
//             )}

//           </div>
//         )}
//       </div>

//       {/* FOOTER */}
//       <div className="flex items-center justify-between px-4 py-[13px] mt-3 border-t border-gray-100 gap-3">
//         <div className="min-w-0 flex-1">
//           <p className="text-[11px] text-gray-400 font-semibold tracking-wide uppercase">
//             Company email
//           </p>
//           <p className="text-[13px] font-semibold text-gray-700 mt-[3px] truncate">
//             {company.companyEmail}
//           </p>
//         </div>

//         <div className="w-10 h-10 min-w-[40px] rounded-[11px] bg-blue-50 flex items-center justify-center text-blue-700 font-semibold text-[16px]">
//           {company.companyName?.charAt(0)}
//         </div>
//       </div>

//     </div>
//   );
// }


import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Building2,
  MoreVertical,
  Users,
  UsersRound,
  UserPlus,
  Pencil,
  Trash2,
  BriefcaseBusiness,
  Cpu,
} from "lucide-react";

export default function CompanyCard({
  company,
  currentUser,
  onEdit,
  onDelete,
  onManageMembers,
  onInviteUsers,
}) {
  const [openMenu, setOpenMenu] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  const isOwner = currentUser?.role === "owner";
  const isAdmin = currentUser?.role === "admin";
  const isManager = currentUser?.role === "manager";
  const canEdit = isOwner || isAdmin;
  const canDelete = isOwner;
  const canManageMembers = isOwner || isAdmin;
  const canInviteUsers = isOwner || isAdmin || isManager;
  const showMenu = canEdit || canDelete;

  useEffect(() => {
    function handleOutsideClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenMenu(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
    };
  }, []);

  return (
    <div className="bg-white rounded-[20px] border border-gray-100 overflow-hidden w-full">

      {/* HEADER */}
      <div className="relative bg-[#17357b] px-[18px] pt-5 pb-[18px] overflow-hidden">

        {/* BG circles */}
        <div className="absolute -top-14 -right-9 w-[150px] h-[150px] rounded-full bg-white/[0.06] pointer-events-none" />
        <div className="absolute -bottom-10 -left-6 w-[100px] h-[100px] rounded-full bg-white/[0.05] pointer-events-none" />

        {/* TOP ROW */}
        <div className="relative z-10 flex items-start justify-between">

          {/* Icon */}
          <div className="w-12 h-12 min-w-[48px] rounded-[13px] bg-white/15 flex items-center justify-center text-white">
            <Building2 size={22} />
          </div>

          {/* Menu */}
          {showMenu && (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setOpenMenu(!openMenu)}
                className="w-10 h-10 min-w-[40px] rounded-[11px] bg-white/15 flex items-center justify-center text-white active:bg-white/25 transition"
                aria-label="More options"
              >
                <MoreVertical size={18} />
              </button>

              {openMenu && (
                <div className="absolute right-0 top-12 w-44 bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden z-20">

                  {canEdit && (
                    <button
                      onClick={() => {
                        onEdit?.(company); // ✅ only this — opens modal in Dashboard
                        setOpenMenu(false);
                      }}
                      className="w-full px-4 py-[13px] flex items-center gap-3 text-sm text-gray-700 active:bg-gray-50"
                    >
                      <Pencil size={15} /> Edit company
                    </button>
                  )}

                  {canEdit && canDelete && (
                    <div className="h-px bg-gray-100" />
                  )}

                  {canDelete && (
                    <button
                      onClick={() => {
                        onDelete?.(company.id);
                        setOpenMenu(false);
                      }}
                      className="w-full px-4 py-[13px] flex items-center gap-3 text-sm text-red-500 active:bg-red-50"
                    >
                      <Trash2 size={15} /> Delete company
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Company info */}
        <div className="relative z-10 mt-[14px]">
          <h2 className="text-[20px] font-semibold text-white leading-snug">
            {company.companyName}
          </h2>
          <div className="inline-flex items-center gap-[5px] mt-[6px] bg-white/[0.12] rounded-full px-[10px] py-1">
            <Cpu size={12} className="text-white/70" />
            <span className="text-[12px] text-white/80">{company.industry}</span>
          </div>
        </div>
      </div>

      {/* BODY */}
      <div className="px-4 pt-4 pb-0">

        {/* Description */}
        <p className="text-[13px] text-gray-500 leading-relaxed">
          {company.description}
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-[10px] mt-[14px]">
          <div className="bg-gray-50 rounded-[14px] px-[14px] py-[9px] border border-gray-100">
            <div className="flex items-center gap-[6px] text-gray-400">
              <Users size={14} />
              <span className="text-[11px] font-semibold tracking-wide uppercase">Employees</span>
            </div>
            <p className="text-[22px] font-semibold text-gray-800 mt-[4px]">
              {company.employees?.length || 0}
            </p>
          </div>

          <div className="bg-gray-50 rounded-[14px] px-[14px] py-[9px] border border-gray-100">
            <div className="flex items-center gap-[6px] text-gray-400">
              <BriefcaseBusiness size={14} />
              <span className="text-[11px] font-semibold tracking-wide uppercase">Size</span>
            </div>
            <p className="text-[14px] font-semibold text-gray-800 mt-[6px] leading-snug">
              {company.size}
            </p>
          </div>
        </div>

        {/* Action buttons */}
        {(canManageMembers || canInviteUsers) && (
          <div className="grid grid-cols-2 gap-2 mt-3">

            {canManageMembers && (
              <button
                onClick={() => {
                  onManageMembers?.(company);
                  navigate("/manage-members");
                }}
                className="flex items-center justify-center gap-[7px] min-h-[48px] rounded-[13px] bg-[#17357b] text-white text-[13px] font-semibold active:bg-[#1e43a0] transition"
              >
                <UsersRound size={17} />
                Members
              </button>
            )}

            {canInviteUsers && (
              <button
                onClick={() => {
                  onInviteUsers?.(company);
                  navigate("/invite-users");
                }}
                className={`flex items-center justify-center gap-[7px] min-h-[48px] rounded-[13px] bg-gray-50 border border-gray-200 text-gray-700 text-[13px] font-semibold active:bg-gray-100 transition ${
                  !canManageMembers ? "col-span-2" : ""
                }`}
              >
                <UserPlus size={17} />
                Invite users
              </button>
            )}

          </div>
        )}
      </div>

      {/* FOOTER */}
      <div className="flex items-center justify-between px-4 py-[13px] mt-3 border-t border-gray-100 gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] text-gray-400 font-semibold tracking-wide uppercase">
            Company email
          </p>
          <p className="text-[13px] font-semibold text-gray-700 mt-[3px] truncate">
            {company.companyEmail}
          </p>
        </div>

        <div className="w-10 h-10 min-w-[40px] rounded-[11px] bg-blue-50 flex items-center justify-center text-blue-700 font-semibold text-[16px]">
          {company.companyName?.charAt(0)}
        </div>
      </div>

    </div>
  );
}
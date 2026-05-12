// import Sidebar from "../components/layout/Sidebar";
// import { useNavigate } from "react-router-dom";
// import {
//   UserPlus,
//   PlusCircle,
//   BadgeCheck,
//   Network,
//   CalendarCheck,
//   Clock3,
// } from "lucide-react";

// const departments = [
//   {
//     name: "Engineering",
//     members: "18 Members • 4 Projects",
//     badge: "ACTIVE",
//     image:
//       "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
//   },
//   {
//     name: "Marketing",
//     members: "12 Members • 2 Campaigns",
//     badge: "ACTIVE",
//     image:
//       "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop",
//   },
//   {
//     name: "HR",
//     members: "6 Members • 8 Openings",
//     badge: "MEETING",
//     image:
//       "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200&auto=format&fit=crop",
//   },
// ];

// export default function Dashboard() {
//     const navigate = useNavigate();
//   return (
//     <Sidebar>
//       <div className="space-y-7 p-4 lg:p-8">
//         {/* TOP */}
//         <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
//           <div>
//             <h1 className="text-[26px] md:text-[32px] lg:text-[35px] font-medium text-[#14306d] leading-tight
//                             font-h1 text-h1 text-primary mb-2">
//               Office Dashboard
//             </h1>

//             <p className="text-gray-600 mt-2 text-sm md:text-base">
//               Manage your organization's resources and departments.
//             </p>
//           </div>

//           {/* BUTTONS */}
//           <div className="flex flex-col sm:flex-row gap-3 w-full xl:w-auto">
//             <button onClick={() => navigate("/invite-users")} className="h-12 px-5 rounded-xl bg-[#d7e4ff] text-[#3f5ba9] font-semibold flex items-center justify-center gap-2">
//               <UserPlus size={18} />
//               Invite Users
//             </button>

//             <button className="h-12 px-5 rounded-xl bg-[#17357b] text-white font-semibold flex items-center justify-center gap-2 shadow-lg">
//               <PlusCircle size={18} />
//               Create Group
//             </button>
//           </div>
//         </div>

//         {/* STATS */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
//           <StatCard icon={<BadgeCheck />} title="TOTAL EMPLOYEES" value="42" />
//           <StatCard icon={<Network />} title="TOTAL GROUPS" value="5" />
//           <StatCard icon={<CalendarCheck />} title="IN OFFICE TODAY" value="28" />
//           <StatCard icon={<Clock3 />} title="PENDING REQUESTS" value="12" />
//         </div>

//         {/* DEPARTMENT HEADER */}
//         <div className="flex items-center justify-between">
//           <h2 className="text-[20px] md:text-[22px] font-bold text-[#17357b]">
//             Departments
//           </h2>

//           <button className="text-[#4f46e5] font-semibold">
//             View All Directory
//           </button>
//         </div>

//         {/* DEPARTMENT CARDS */}
//         <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-5">
//           {departments.map((dept) => (
//             <div
//               key={dept.name}
//               className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition duration-300"
//             >
//               {/* IMAGE */}
//               <div className="h-[150px] overflow-hidden relative">
//                 <img
//                   src={dept.image}
//                   alt=""
//                   className="w-full h-full object-cover hover:scale-105 transition duration-500"
//                 />

//                 <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-bold tracking-widest">
//                   TECH STACK
//                 </div>
//               </div>

//               {/* CONTENT */}
//               <div className="p-5">
//                 <div className="flex items-start justify-between mb-4">
//                   <div>
//                     <h3 className="text-[20px] lg:text-[24px] font-bold text-[#17357b]">
//                       {dept.name}
//                     </h3>

//                     <p className="text-gray-500 mt-2 text-sm">{dept.members}</p>
//                   </div>

//                   <span
//                     className={`px-3 py-1 rounded-full text-xs font-bold ${
//                       dept.badge === "ACTIVE"
//                         ? "bg-green-100 text-green-700"
//                         : "bg-yellow-100 text-yellow-700"
//                     }`}
//                   >
//                     {dept.badge}
//                   </span>
//                 </div>

//                 {/* USERS */}
//                 <div className="flex items-center -space-x-2 mb-5">
//                   <img
//                     src="https://i.pravatar.cc/100?img=11"
//                     alt=""
//                     className="w-8 h-8 rounded-full border-2 border-white"
//                   />
//                   <img
//                     src="https://i.pravatar.cc/100?img=14"
//                     alt=""
//                     className="w-8 h-8 rounded-full border-2 border-white"
//                   />
//                   <img
//                     src="https://i.pravatar.cc/100?img=17"
//                     alt=""
//                     className="w-8 h-8 rounded-full border-2 border-white"
//                   />
//                   <div className="w-8 h-8 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-xs font-bold text-gray-500">
//                     +15
//                   </div>
//                 </div>

//                 {/* BUTTON */}
//                 <button className="w-full h-11 rounded-xl border border-gray-200 font-semibold text-gray-700 hover:bg-gray-50 transition">
//                   Manage Group
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//     </Sidebar>
//   );
// }

// function StatCard({ icon, title, value }) {
//   return (
//     <div className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-4 shadow-sm">
//       <div className="w-12 h-12 rounded-2xl bg-[#dbe7ff] flex items-center justify-center text-[#3553a4]">
//         {icon}
//       </div>
//       <div>
//         <p className="text-[10px] md:text-[11px] tracking-widest font-bold text-gray-500">
//           {title}
//         </p>
//         <h2 className="text-[24px] lg:text-[30px] font-extrabold text-[#17357b] mt-1">
//           {value}
//         </h2>
//       </div>
//     </div>
//   );
// }

// ..................................................................................................

// import Sidebar from "../components/layout/Sidebar";
// import { useNavigate } from "react-router-dom";

// import {
//   UserPlus,
//   PlusCircle,
//   BadgeCheck,
//   Network,
//   CalendarCheck,
//   Clock3,
//   Building2,
//   Users,
//   Pencil,
//   Trash2,
// } from "lucide-react";

// export default function Dashboard() {

//   const navigate = useNavigate();

//   const user = JSON.parse(
//     localStorage.getItem("workflow_user")
//   );

//   const companies =
//     JSON.parse(
//       localStorage.getItem("workflow_companies")
//     ) || [];

//   /* DELETE COMPANY */

//   const handleDeleteCompany = (companyId) => {

//     const confirmDelete = window.confirm(
//       "Delete this company?"
//     );

//     if (!confirmDelete) return;

//     const updatedCompanies = companies.filter(
//       (company) => company.id !== companyId
//     );

//     localStorage.setItem(
//       "workflow_companies",
//       JSON.stringify(updatedCompanies)
//     );

//     window.location.reload();
//   };

//   return (
//     <Sidebar>

//       <div className="space-y-7 p-4 lg:p-8">

//         {/* TOP */}

//         <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">

//           <div>

//             <h1 className="text-[26px] md:text-[32px] lg:text-[35px] font-medium text-[#14306d] leading-tight">
//               Office Dashboard
//             </h1>

//             <p className="text-gray-600 mt-2 text-sm md:text-base">
//               Manage your organization's companies and employees.
//             </p>

//           </div>

//           {/* BUTTONS */}

//           <div className="flex flex-col sm:flex-row gap-3 w-full xl:w-auto">

//             <button
//               onClick={() => navigate("/invite-users")}
//               className="h-12 px-5 rounded-xl bg-[#d7e4ff] text-[#3f5ba9] font-semibold flex items-center justify-center gap-2"
//             >
//               <UserPlus size={18} />

//               Invite Users
//             </button>

//             <button
//               onClick={() =>
//                 navigate("/create-company")
//               }
//               className="h-12 px-5 rounded-xl bg-[#17357b] text-white font-semibold flex items-center justify-center gap-2 shadow-lg"
//             >
//               <PlusCircle size={18} />

//               Create Company
//             </button>

//           </div>

//         </div>

//         {/* STATS */}

//         <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

//           <StatCard
//             icon={<Building2 />}
//             title="TOTAL COMPANIES"
//             value={companies.length}
//           />

//           <StatCard
//             icon={<Users />}
//             title="TOTAL EMPLOYEES"
//             value={
//               companies.reduce(
//                 (total, company) =>
//                   total +
//                   (company.employees?.length || 0),
//                 0
//               )
//             }
//           />

//           <StatCard
//             icon={<CalendarCheck />}
//             title="ACTIVE COMPANIES"
//             value={companies.length}
//           />

//           <StatCard
//             icon={<Clock3 />}
//             title="PENDING REQUESTS"
//             value="12"
//           />

//         </div>

//         {/* COMPANY HEADER */}

//         <div className="flex items-center justify-between">

//           <div>

//             <h2 className="text-[20px] md:text-[22px] font-bold text-[#17357b]">
//               My Companies
//             </h2>

//             <p className="text-gray-500 mt-1">
//               Manage all companies and employees
//             </p>

//           </div>

//           <button
//             onClick={() => navigate("/companies")}
//             className="text-[#4f46e5] font-semibold"
//           >
//             View All Companies
//           </button>

//         </div>

//         {/* COMPANY CARDS */}

//         <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-5">

//           {companies.map((company) => (

//             <div
//               key={company.id}
//               className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition duration-300"
//             >

//               {/* TOP */}

//               <div className="h-[160px] bg-gradient-to-r from-[#17357b] to-[#3553a4] p-6 flex flex-col justify-between">

//                 <div className="flex items-center justify-between">

//                   <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">

//                     <Building2
//                       className="text-white"
//                       size={30}
//                     />

//                   </div>

//                   <div className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold tracking-widest">
//                     ACTIVE
//                   </div>

//                 </div>

//                 <div>

//                   <h2 className="text-[26px] font-bold text-white">
//                     {company.companyName}
//                   </h2>

//                   <p className="text-white/80 mt-1 text-sm">
//                     {company.industry}
//                   </p>

//                 </div>

//               </div>

//               {/* CONTENT */}

//               <div className="p-5">

//                 {/* DETAILS */}

//                 <div className="space-y-3">

//                   <div className="flex items-center justify-between">

//                     <p className="text-gray-500">
//                       Company Email
//                     </p>

//                     <p className="font-semibold text-gray-700">
//                       {company.companyEmail}
//                     </p>

//                   </div>

//                   <div className="flex items-center justify-between">

//                     <p className="text-gray-500">
//                       Employees
//                     </p>

//                     <p className="font-semibold text-gray-700">
//                       {company.employees?.length || 0}
//                     </p>

//                   </div>

//                   <div className="flex items-center justify-between">

//                     <p className="text-gray-500">
//                       Company Size
//                     </p>

//                     <p className="font-semibold text-gray-700">
//                       {company.size}
//                     </p>

//                   </div>

//                   <div className="flex items-center justify-between">

//                     <p className="text-gray-500">
//                       Owner
//                     </p>

//                     <p className="font-semibold text-gray-700">
//                       {company.ownerName}
//                     </p>

//                   </div>

//                 </div>

//                 {/* DESCRIPTION */}

//                 <div className="mt-5 bg-gray-50 rounded-2xl p-4">

//                   <p className="text-sm text-gray-600 line-clamp-3">
//                     {company.description}
//                   </p>

//                 </div>

//                 {/* USERS */}

//                 <div className="flex items-center -space-x-2 mt-5 mb-5">

//                   <img
//                     src="https://i.pravatar.cc/100?img=11"
//                     alt=""
//                     className="w-8 h-8 rounded-full border-2 border-white"
//                   />

//                   <img
//                     src="https://i.pravatar.cc/100?img=14"
//                     alt=""
//                     className="w-8 h-8 rounded-full border-2 border-white"
//                   />

//                   <img
//                     src="https://i.pravatar.cc/100?img=17"
//                     alt=""
//                     className="w-8 h-8 rounded-full border-2 border-white"
//                   />

//                   <div className="w-8 h-8 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-xs font-bold text-gray-500">
//                     +{company.employees?.length || 0}
//                   </div>

//                 </div>

//                 {/* ACTION BUTTONS */}

//                 <div className="grid grid-cols-2 gap-3">

//                   <button
//                     onClick={() =>
//                       navigate(
//                         `/company-members/${company.id}`
//                       )
//                     }
//                     className="h-11 rounded-xl border border-gray-200 font-semibold text-gray-700 hover:bg-gray-50 transition"
//                   >
//                     Manage Members
//                   </button>

//                   <button
//                     onClick={() =>
//                       navigate("/invite-users")
//                     }
//                     className="h-11 rounded-xl bg-[#17357b] text-white font-semibold"
//                   >
//                     Invite Users
//                   </button>

//                 </div>

//                 {/* OWNER ACTIONS */}

//                 {user?.role === "owner" && (

//                   <div className="grid grid-cols-2 gap-3 mt-3">

//                     <button
//                       onClick={() =>
//                         navigate(
//                           `/edit-company/${company.id}`
//                         )
//                       }
//                       className="h-11 rounded-xl bg-yellow-100 text-yellow-700 font-semibold flex items-center justify-center gap-2"
//                     >
//                       <Pencil size={17} />

//                       Edit
//                     </button>

//                     <button
//                       onClick={() =>
//                         handleDeleteCompany(
//                           company.id
//                         )
//                       }
//                       className="h-11 rounded-xl bg-red-100 text-red-700 font-semibold flex items-center justify-center gap-2"
//                     >
//                       <Trash2 size={17} />

//                       Delete
//                     </button>

//                   </div>

//                 )}

//               </div>

//             </div>

//           ))}

//         </div>

//       </div>

//     </Sidebar>
//   );
// }

// /* STAT CARD */

// function StatCard({ icon, title, value }) {
//   return (
//     <div className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-4 shadow-sm">

//       <div className="w-12 h-12 rounded-2xl bg-[#dbe7ff] flex items-center justify-center text-[#3553a4]">
//         {icon}
//       </div>

//       <div>

//         <p className="text-[10px] md:text-[11px] tracking-widest font-bold text-gray-500">
//           {title}
//         </p>

//         <h2 className="text-[24px] lg:text-[30px] font-extrabold text-[#17357b] mt-1">
//           {value}
//         </h2>

//       </div>

//     </div>
//   );
// }

// ,...................................................................................................

// import Sidebar from "../components/layout/Sidebar";
// import { useNavigate } from "react-router-dom";
// import CompanyCard from "../components/layout/CompanyCard";

// import {
//   UserPlus,
//   PlusCircle,
//   BadgeCheck,
//   Network,
//   CalendarCheck,
//   Clock3,
//   Building2,
//   Users,
//   Pencil,
//   Trash2,
// } from "lucide-react";

// export default function Dashboard() {

//   const navigate = useNavigate();

//   const user = JSON.parse(
//     localStorage.getItem("workflow_user")
//   );

//   const companies =
//     JSON.parse(
//       localStorage.getItem("workflow_companies")
//     ) || [];

//   /* DELETE COMPANY */

//   // const handleDeleteCompany = (companyId) => {

//   //   const confirmDelete = window.confirm(
//   //     "Delete this company?"
//   //   );

//   //   if (!confirmDelete) return;

//   //   const updatedCompanies = companies.filter(
//   //     (company) => company.id !== companyId
//   //   );

//   //   localStorage.setItem(
//   //     "workflow_companies",
//   //     JSON.stringify(updatedCompanies)
//   //   );

//   //   window.location.reload();
//   // };

//   const handleEditCompany = (company) => {
//     console.log("EDIT", company);
//   };

//   const handleDeleteCompany = (companyId) => {
//     const confirmDelete = window.confirm(
//       "Delete this company?"
//     );

//     if (!confirmDelete) return;

//     const updatedCompanies = companies.filter(
//       (company) => company.id !== companyId
//     );

//     localStorage.setItem(
//       "workflow_companies",
//       JSON.stringify(updatedCompanies)
//     );

//     setCompanies(updatedCompanies);
//   };

//   return (
//     <Sidebar>

//       <div className="space-y-7 p-4 lg:p-8">

//         {/* TOP */}

//         <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">

//           <div>

//             <h1 className="text-[26px] md:text-[32px] lg:text-[35px] font-medium text-[#14306d] leading-tight">
//               Office Dashboard
//             </h1>

//             <p className="text-gray-600 mt-2 text-sm md:text-base">
//               Manage your organization's companies and employees.
//             </p>

//           </div>

//           {/* BUTTONS */}

//           <div className="flex flex-col sm:flex-row gap-3 w-full xl:w-auto">

//             <button
//               onClick={() => navigate("/invite-users")}
//               className="h-12 px-5 rounded-xl bg-[#d7e4ff] text-[#3f5ba9] font-semibold flex items-center justify-center gap-2"
//             >
//               <UserPlus size={18} />

//               Invite Users
//             </button>

//             <button
//               onClick={() =>
//                 navigate("/create-company")
//               }
//               className="h-12 px-5 rounded-xl bg-[#17357b] text-white font-semibold flex items-center justify-center gap-2 shadow-lg"
//             >
//               <PlusCircle size={18} />

//               Create Company
//             </button>

//           </div>

//         </div>

//         {/* STATS */}

//         <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

//           <StatCard
//             icon={<Building2 />}
//             title="TOTAL COMPANIES"
//             value={companies.length}
//           />

//           <StatCard
//             icon={<Users />}
//             title="TOTAL EMPLOYEES"
//             value={
//               companies.reduce(
//                 (total, company) =>
//                   total +
//                   (company.employees?.length || 0),
//                 0
//               )
//             }
//           />

//           <StatCard
//             icon={<CalendarCheck />}
//             title="ACTIVE COMPANIES"
//             value={companies.length}
//           />

//           <StatCard
//             icon={<Clock3 />}
//             title="PENDING REQUESTS"
//             value="12"
//           />

//         </div>

//         {/* COMPANY HEADER */}

//         <div className="flex items-center justify-between">

//           <div>

//             <h2 className="text-[20px] md:text-[22px] font-bold text-[#17357b]">
//               My Companies
//             </h2>

//             <p className="text-gray-500 mt-1">
//               Manage all companies and employees
//             </p>

//           </div>

//           <button
//             onClick={() => navigate("/companies")}
//             className="text-[#4f46e5] font-semibold"
//           >
//             View All Companies
//           </button>

//         </div>

//         {/* COMPANY CARDS */}

//           <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//             {companies.map((company) => (
//               <CompanyCard
//                 key={company.id}
//                 company={company}
//                 onEdit={handleEditCompany}
//                 onDelete={handleDeleteCompany}
//               />
//             ))}
//           </div>

//       </div>

//     </Sidebar>
//   );
// }

// /* STAT CARD */

// function StatCard({ icon, title, value }) {
//   return (
//     <div className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-4 shadow-sm">

//       <div className="w-12 h-12 rounded-2xl bg-[#dbe7ff] flex items-center justify-center text-[#3553a4]">
//         {icon}
//       </div>

//       <div>

//         <p className="text-[10px] md:text-[11px] tracking-widest font-bold text-gray-500">
//           {title}
//         </p>

//         <h2 className="text-[24px] lg:text-[30px] font-extrabold text-[#17357b] mt-1">
//           {value}
//         </h2>

//       </div>

//     </div>
//   );
// }


// import { useState, useEffect } from "react";
// import Sidebar from "../components/layout/Sidebar";
// import { useNavigate } from "react-router-dom";
// import CompanyCard from "../components/layout/CompanyCard";

// import {
//   UserPlus,
//   PlusCircle,
//   CalendarCheck,
//   Clock3,
//   Building2,
//   Users,
// } from "lucide-react";

// export default function Dashboard() {
//   const navigate = useNavigate();

//   const currentUser = JSON.parse(localStorage.getItem("workflow_user")) || null;

//   const allCompanies = JSON.parse(localStorage.getItem("workflow_companies")) || [];

//   // Filter companies based on role
//   const getVisibleCompanies = () => {
//     if (!currentUser) return [];
//     if (currentUser.role === "owner") return allCompanies;
//     if (currentUser.role === "admin" || currentUser.role === "manager") {
//       return allCompanies.filter((c) => c.id === currentUser.companyId);
//     }
//     return [];
//   };

//   const [companies, setCompanies] = useState(getVisibleCompanies);

//   const isOwner = currentUser?.role === "owner";
//   const isAdmin = currentUser?.role === "admin";

//   const handleEditCompany = (company) => {
//     console.log("EDIT", company);
//   };

//   const handleDeleteCompany = (companyId) => {
//     const confirmDelete = window.confirm("Delete this company?");
//     if (!confirmDelete) return;

//     const updatedAll = allCompanies.filter((c) => c.id !== companyId);
//     localStorage.setItem("workflow_companies", JSON.stringify(updatedAll));
//     setCompanies(updatedAll.filter((c) =>
//       currentUser.role === "owner" ? true : c.id === currentUser.companyId
//     ));
//   };

//   const handleManageMembers = (company) => {
//     localStorage.setItem("workflow_company", JSON.stringify(company));
//     navigate("/manage-members");
//   };

//   const handleInviteUsers = (company) => {
//     localStorage.setItem("workflow_company", JSON.stringify(company));
//     navigate("/invite-users");
//   };

//   return (
//     <Sidebar>
//       <div className="space-y-7 p-4 lg:p-8">

//         {/* TOP */}
//         <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
//           <div>
//             <h1 className="text-[26px] md:text-[32px] lg:text-[35px] font-medium text-[#14306d] leading-tight">
//               Office Dashboard
//             </h1>
//             <p className="text-gray-600 mt-2 text-sm md:text-base">
//               Manage your organization's companies and employees.
//             </p>
//           </div>

//           {/* BUTTONS — only owner can invite & create */}
//           <div className="flex flex-col sm:flex-row gap-3 w-full xl:w-auto">
//             {(isOwner || isAdmin) && (
//               <button
//                 onClick={() => navigate("/invite-users")}
//                 className="h-12 px-5 rounded-xl bg-[#d7e4ff] text-[#3f5ba9] font-semibold flex items-center justify-center gap-2"
//               >
//                 <UserPlus size={18} />
//                 Invite Users
//               </button>
//             )}

//             {isOwner && (
//               <button
//                 onClick={() => navigate("/create-company")}
//                 className="h-12 px-5 rounded-xl bg-[#17357b] text-white font-semibold flex items-center justify-center gap-2"
//               >
//                 <PlusCircle size={18} />
//                 Create Company
//               </button>
//             )}
//           </div>
//         </div>

//         {/* STATS */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
//           <StatCard
//             icon={<Building2 />}
//             title="TOTAL COMPANIES"
//             value={companies.length}
//           />
//           <StatCard
//             icon={<Users />}
//             title="TOTAL EMPLOYEES"
//             value={companies.reduce(
//               (total, company) => total + (company.employees?.length || 0),
//               0
//             )}
//           />
//           <StatCard
//             icon={<CalendarCheck />}
//             title="ACTIVE COMPANIES"
//             value={companies.length}
//           />
//           <StatCard
//             icon={<Clock3 />}
//             title="PENDING REQUESTS"
//             value="12"
//           />
//         </div>

//         {/* COMPANY HEADER */}
//         <div className="flex items-center justify-between">
//           <div>
//             <h2 className="text-[20px] md:text-[22px] font-bold text-[#17357b]">
//               {isOwner ? "All Companies" : "My Company"}
//             </h2>
//             <p className="text-gray-500 mt-1">
//               Manage all companies and employees
//             </p>
//           </div>

//           {isOwner && (
//             <button
//               onClick={() => navigate("/companies")}
//               className="text-[#4f46e5] font-semibold"
//             >
//               View All Companies
//             </button>
//           )}
//         </div>

//         {/* COMPANY CARDS */}
//         {companies.length > 0 ? (
//           <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//             {companies.map((company) => (
//               <CompanyCard
//                 key={company.id}
//                 company={company}
//                 currentUser={currentUser}
//                 onEdit={handleEditCompany}
//                 onDelete={handleDeleteCompany}
//                 onManageMembers={handleManageMembers}
//                 onInviteUsers={handleInviteUsers}
//               />
//             ))}
//           </div>
//         ) : (
//           <div className="flex flex-col items-center justify-center py-16 text-center">
//             <div className="w-16 h-16 rounded-2xl bg-[#dbe7ff] flex items-center justify-center text-[#3553a4] mb-4">
//               <Building2 size={28} />
//             </div>
//             <h3 className="text-[18px] font-semibold text-gray-700">No companies yet</h3>
//             <p className="text-gray-400 text-sm mt-1">
//               {isOwner ? "Create your first company to get started." : "You have not been assigned to a company yet."}
//             </p>
//             {isOwner && (
//               <button
//                 onClick={() => navigate("/create-company")}
//                 className="mt-5 h-11 px-6 rounded-xl bg-[#17357b] text-white font-semibold flex items-center gap-2"
//               >
//                 <PlusCircle size={17} />
//                 Create Company
//               </button>
//             )}
//           </div>
//         )}

//       </div>
//     </Sidebar>
//   );
// }

// /* STAT CARD */
// function StatCard({ icon, title, value }) {
//   return (
//     <div className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-4 shadow-sm">
//       <div className="w-12 h-12 rounded-2xl bg-[#dbe7ff] flex items-center justify-center text-[#3553a4]">
//         {icon}
//       </div>
//       <div>
//         <p className="text-[10px] md:text-[11px] tracking-widest font-bold text-gray-500">
//           {title}
//         </p>
//         <h2 className="text-[24px] lg:text-[30px] font-extrabold text-[#17357b] mt-1">
//           {value}
//         </h2>
//       </div>
//     </div>
//   );
// }


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import CompanyCard from "../components/layout/CompanyCard";
import EditCompany from "./EditCompany";

import {
  UserPlus,
  PlusCircle,
  CalendarCheck,
  Clock3,
  Building2,
  Users,
} from "lucide-react";

export default function Dashboard() {
  const navigate = useNavigate();

  const currentUser = JSON.parse(localStorage.getItem("workflow_user")) || null;
  const isOwner = currentUser?.role === "owner";
  const isAdmin = currentUser?.role === "admin";

  const allCompanies = JSON.parse(localStorage.getItem("workflow_companies")) || [];

  const getVisibleCompanies = () => {
    if (!currentUser) return [];
    if (currentUser.role === "owner") return allCompanies;
    if (currentUser.role === "admin" || currentUser.role === "manager") {
      return allCompanies.filter((c) => c.id === currentUser.companyId);
    }
    return [];
  };

  const [companies, setCompanies] = useState(getVisibleCompanies);
  const [editingCompany, setEditingCompany] = useState(null);

  const handleEditCompany = (company) => {
    setEditingCompany(company);
  };

  const handleSaveCompany = (updatedAll) => {
    if (currentUser.role === "owner") {
      setCompanies(updatedAll);
    } else {
      setCompanies(updatedAll.filter((c) => c.id === currentUser.companyId));
    }
  };

  const handleDeleteCompany = (companyId) => {
    const confirmDelete = window.confirm("Delete this company?");
    if (!confirmDelete) return;

    const updatedAll = allCompanies.filter((c) => c.id !== companyId);
    localStorage.setItem("workflow_companies", JSON.stringify(updatedAll));
    setCompanies(
      currentUser.role === "owner"
        ? updatedAll
        : updatedAll.filter((c) => c.id === currentUser.companyId)
    );
  };

  const handleManageMembers = (company) => {
    localStorage.setItem("workflow_company", JSON.stringify(company));
    navigate("/manage-members");
  };

  const handleInviteUsers = (company) => {
    localStorage.setItem("workflow_company", JSON.stringify(company));
    navigate("/invite-users");
  };

  return (
    <Sidebar>
      <div className="space-y-7 p-4 lg:p-8">

        {/* TOP */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div>
            <h1 className="text-[26px] md:text-[32px] lg:text-[35px] font-medium text-[#14306d] leading-tight">
              Office Dashboard
            </h1>
            <p className="text-gray-600 mt-2 text-sm md:text-base">
              Manage your organization's companies and employees.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full xl:w-auto">
            {(isOwner || isAdmin) && (
              <button
                onClick={() => navigate("/invite-users")}
                className="h-12 px-5 rounded-xl bg-[#d7e4ff] text-[#3f5ba9] font-semibold flex items-center justify-center gap-2"
              >
                <UserPlus size={18} />
                Invite Users
              </button>
            )}

            {isOwner && (
              <button
                onClick={() => navigate("/create-company")}
                className="h-12 px-5 rounded-xl bg-[#17357b] text-white font-semibold flex items-center justify-center gap-2 shadow-lg"
              >
                <PlusCircle size={18} />
                Create Company
              </button>
            )}
          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard
            icon={<Building2 />}
            title="TOTAL COMPANIES"
            value={companies.length}
          />
          <StatCard
            icon={<Users />}
            title="TOTAL EMPLOYEES"
            value={companies.reduce(
              (total, company) => total + (company.employees?.length || 0),
              0
            )}
          />
          <StatCard
            icon={<CalendarCheck />}
            title="ACTIVE COMPANIES"
            value={companies.length}
          />
          <StatCard
            icon={<Clock3 />}
            title="PENDING REQUESTS"
            value="12"
          />
        </div>

        {/* COMPANY HEADER */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[20px] md:text-[22px] font-bold text-[#17357b]">
              {isOwner ? "All Companies" : "My Company"}
            </h2>
            <p className="text-gray-500 mt-1">
              Manage all companies and employees
            </p>
          </div>

          {/* {isOwner && (
            <button
              onClick={() => navigate("/companies")}
              className="text-[#4f46e5] font-semibold"
            >
              View All Companies
            </button>
          )} */}
        </div>

        {/* COMPANY CARDS */}
        {companies.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {companies.map((company) => (
              <CompanyCard
                key={company.id}
                company={company}
                currentUser={currentUser}
                onEdit={handleEditCompany}
                onDelete={handleDeleteCompany}
                onManageMembers={handleManageMembers}
                onInviteUsers={handleInviteUsers}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-2xl bg-[#dbe7ff] flex items-center justify-center text-[#3553a4] mb-4">
              <Building2 size={28} />
            </div>
            <h3 className="text-[18px] font-semibold text-gray-700">
              No companies yet
            </h3>
            <p className="text-gray-400 text-sm mt-1">
              {isOwner
                ? "Create your first company to get started."
                : "You have not been assigned to a company yet."}
            </p>
            {isOwner && (
              <button
                onClick={() => navigate("/create-company")}
                className="mt-5 h-11 px-6 rounded-xl bg-[#17357b] text-white font-semibold flex items-center gap-2"
              >
                <PlusCircle size={17} />
                Create Company
              </button>
            )}
          </div>
        )}

      </div>

      {/* EDIT MODAL */}
      {editingCompany && (
        <EditCompany
          company={editingCompany}
          onClose={() => setEditingCompany(null)}
          onSave={handleSaveCompany}
        />
      )}

    </Sidebar>
  );
}

/* STAT CARD */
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
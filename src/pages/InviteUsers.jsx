// import { useState } from "react";
// import Sidebar from "../components/layout/Sidebar";

// export default function InviteUsers() {
//   const [email, setEmail] = useState("");
//   const [role, setRole] = useState("employee");
//   const [selectedCompany, setSelectedCompany] = useState("");

//   const [showModal, setShowModal] = useState(false);
//   const [inviteData, setInviteData] = useState(null);

//   const companies =
//   JSON.parse(localStorage.getItem("workflow_companies")) || [];

//   const generateJoinCode = () => {
//     return Math.random().toString(36).substring(2, 8).toUpperCase();
//   };

//   const handleInvite = (e) => {
//     e.preventDefault();

//     const companies =
//         JSON.parse(localStorage.getItem("workflow_companies")) || [];
//         console.log(companies);
//         console.log("Companies:", companies);

//         const company = companies.find(
//         (item) => item.id == selectedCompany
//     );

//     const invitations =
//       JSON.parse(localStorage.getItem("workflow_invitations")) || [];

//     const joinCode = generateJoinCode();

//     const newInvite = {
//         id: Date.now(),

//         companyId: company.id,
//         companyName: company.companyName,

//         email,
//         role,

//         joinCode,

//         status: "pending",

//         createdAt: new Date().toISOString(),
//     };

//     invitations.push(newInvite);

//     localStorage.setItem(
//       "workflow_invitations",
//       JSON.stringify(invitations)
//     );

//     const joinLink = `${window.location.origin}/join-company`;

//     setInviteData({
//         email,
//         role,
//         joinCode,
//         joinLink,
//     });

//     setShowModal(true);

//     alert(`Invitation created!\nJoin Code: ${joinCode}`);

//     setEmail("");
//     setRole("employee");
//   };

//   const handleCopy = async () => {
//   const text = `
//     Join WorkFlow Company

//     Link: ${inviteData.joinLink}

//     Join Code: ${inviteData.joinCode}
//     `;

//     await navigator.clipboard.writeText(text);

//     alert("Invitation copied");
//     };

//     const handleWhatsAppShare = () => {
//         const message = `
//     Join WorkFlow Company

//     Link: ${inviteData.joinLink}

//     Join Code: ${inviteData.joinCode}
//     `;

//     const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;

//     window.open(whatsappUrl, "_blank");
//     };

//   return (
//     <Sidebar>
//       <div className="max-w-3xl mx-auto py-8">

//         {/* HEADER */}
//         <div className="mb-8">
//           <h1 className="text-3xl font-bold text-[#17357b]">
//             Invite Users
//           </h1>

//           <p className="text-gray-500 mt-2">
//             Invite employees and managers into company
//           </p>
//         </div>

//         {/* FORM */}
//         <form
//           onSubmit={handleInvite}
//           className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 space-y-6"
//         >

//           {/* EMAIL */}
//           <div>
//             <label className="text-sm font-semibold text-gray-700">
//               User Email
//             </label>

//             <input
//               type="email"
//               required
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="employee@company.com"
//               className="w-full mt-2 h-12 px-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-300"
//             />
//           </div>

//          {/* ROLE */}
//             <div>
//             <label className="text-sm font-semibold text-gray-700">
//                 Role
//             </label>

//             <select
//                 value={role}
//                 onChange={(e) => setRole(e.target.value)}
//                 className="w-full mt-2 h-12 px-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-300"
//             >
//                 <option value="employee">
//                 Employee
//                 </option>

//                 <option value="manager">
//                 Manager
//                 </option>

//                 <option value="admin">
//                 Admin
//                 </option>
//             </select>
//             </div>

//             {/* COMPANY */}
//             <div>
//             <label className="text-sm font-semibold text-gray-700">
//                 Select Company
//             </label>

//             <select
//                 required
//                 value={selectedCompany}
//                 onChange={(e) => setSelectedCompany(e.target.value)}
//                 className="w-full mt-2 h-12 px-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-300"
//             >
//                 <option value="">
//                 Choose Company
//                 </option>

//                 {companies.map((company) => (
//                 <option
//                     key={company.id}
//                     value={String(company.id)}
//                 >
//                     {company.companyName}
//                 </option>
//                 ))}
//             </select>
//             </div>

//           {/* BUTTON */}
//           <button
//             type="submit"
//             className="w-full h-12 bg-[#17357b] text-white rounded-xl font-semibold"
//           >
//             Send Invitation
//           </button>
//         </form>
//         {showModal && inviteData && (
//         <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">

//             <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl">

//             <div className="text-center mb-6">
//                 <h2 className="text-2xl font-bold text-[#17357b]">
//                 Invitation Created
//                 </h2>

//                 <p className="text-gray-500 mt-2">
//                 Share this invitation with the user
//                 </p>
//             </div>

//             {/* EMAIL */}
//             <div className="space-y-4">

//                 <div className="bg-gray-50 rounded-2xl p-4">
//                 <p className="text-xs text-gray-500 mb-1">
//                     EMAIL
//                 </p>

//                 <p className="font-semibold">
//                     {inviteData.email}
//                 </p>
//                 </div>

//                 {/* JOIN CODE */}
//                 <div className="bg-gray-50 rounded-2xl p-4">
//                 <p className="text-xs text-gray-500 mb-1">
//                     JOIN CODE
//                 </p>

//                 <p className="font-bold text-[#17357b] tracking-widest text-lg">
//                     {inviteData.joinCode}
//                 </p>
//                 </div>

//                 {/* LINK */}
//                 <div className="bg-gray-50 rounded-2xl p-4 break-all">
//                 <p className="text-xs text-gray-500 mb-1">
//                     JOIN LINK
//                 </p>

//                 <p className="text-sm font-medium">
//                     {inviteData.joinLink}
//                 </p>
//                 </div>

//             </div>

//             {/* BUTTONS */}
//             <div className="grid grid-cols-2 gap-3 mt-6">

//                 <button
//                 onClick={handleCopy}
//                 className="h-12 rounded-2xl bg-[#17357b] text-white font-semibold"
//                 >
//                 Copy Link
//                 </button>

//                 <button
//                 onClick={handleWhatsAppShare}
//                 className="h-12 rounded-2xl bg-green-500 text-white font-semibold"
//                 >
//                 WhatsApp
//                 </button>

//             </div>

//             {/* CLOSE */}
//             <button
//                 onClick={() => setShowModal(false)}
//                 className="w-full mt-4 h-11 rounded-2xl border border-gray-200 font-semibold"
//             >
//                 Close
//             </button>

//             </div>
//         </div>
//         )}
//       </div>
//     </Sidebar>
//   );
// }

import { useState, useEffect } from "react";
import Sidebar from "../components/layout/Sidebar";

export default function InviteUsers() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("employee");
  const [selectedCompany, setSelectedCompany] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [inviteData, setInviteData] = useState(null);

  // ✅ FIX 1: Read companies via state + useEffect so it's always fresh
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    // Key is "workflow_company" (singular) — also checks plural as fallback
    const raw =
      localStorage.getItem("workflow_company") ||
      localStorage.getItem("workflow_companies");
    if (!raw) return;
    const parsed = JSON.parse(raw);
    // Normalise: single object → wrap in array, array → use as-is
    setCompanies(Array.isArray(parsed) ? parsed : [parsed]);
  }, []);

  const generateJoinCode = () => {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  };

  const handleInvite = (e) => {
    e.preventDefault();

    // ✅ FIX 2: Re-read from localStorage at submit time to always have latest data
    const raw2 =
      localStorage.getItem("workflow_company") ||
      localStorage.getItem("workflow_companies");
    const freshCompanies = raw2
      ? Array.isArray(JSON.parse(raw2)) ? JSON.parse(raw2) : [JSON.parse(raw2)]
      : [];

    // ✅ FIX 3: Use String() on both sides to avoid type mismatch (number vs string)
    const company = freshCompanies.find(
      (item) => String(item.id) === String(selectedCompany)
    );

    if (!company) {
      alert("Selected company not found. Please try again.");
      return;
    }

    const invitations =
      JSON.parse(localStorage.getItem("workflow_invitations")) || [];

    const joinCode = generateJoinCode();

    const newInvite = {
      id: Date.now(),
      companyId: company.id,
      companyName: company.companyName,
      email,
      role,
      joinCode,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    invitations.push(newInvite);

    localStorage.setItem("workflow_invitations", JSON.stringify(invitations));

    const joinLink = `${window.location.origin}/join-company`;

    setInviteData({
      email,
      role,
      joinCode,
      joinLink,
    });

    setShowModal(true);

    setEmail("");
    setRole("employee");
    setSelectedCompany("");
  };

  const handleCopy = async () => {
    const text = `Join WorkFlow Company\n\nLink: ${inviteData.joinLink}\n\nJoin Code: ${inviteData.joinCode}`;
    await navigator.clipboard.writeText(text);
    alert("Invitation copied");
  };

  const handleWhatsAppShare = () => {
    const message = `Join WorkFlow Company\n\nLink: ${inviteData.joinLink}\n\nJoin Code: ${inviteData.joinCode}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <Sidebar>
      <div className="max-w-3xl mx-auto py-8">

        {/* HEADER */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#17357b]">
            Invite Users
          </h1>
          <p className="text-gray-500 mt-2">
            Invite employees and managers into company
          </p>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleInvite}
          className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 space-y-6"
        >

          {/* EMAIL */}
          <div>
            <label className="text-sm font-semibold text-gray-700">
              User Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="employee@company.com"
              className="w-full mt-2 h-12 px-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>

          {/* ROLE */}
          <div>
            <label className="text-sm font-semibold text-gray-700">
              Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full mt-2 h-12 px-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-300"
            >
              <option value="employee">Employee</option>
              <option value="manager">Manager</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {/* COMPANY */}
          <div>
            <label className="text-sm font-semibold text-gray-700">
              Select Company
            </label>
            <select
              required
              value={selectedCompany}
              onChange={(e) => setSelectedCompany(e.target.value)}
              className="w-full mt-2 h-12 px-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-300"
            >
              <option value="">Choose Company</option>
              {companies.length === 0 ? (
                <option disabled value="">
                  No companies found
                </option>
              ) : (
                companies.map((company) => (
                  <option key={company.id} value={String(company.id)}>
                    {company.companyName}
                  </option>
                ))
              )}
            </select>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full h-12 bg-[#17357b] text-white rounded-xl font-semibold hover:bg-[#1a3f8f] transition"
          >
            Send Invitation
          </button>
        </form>

        {/* MODAL */}
        {showModal && inviteData && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
            <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl">

              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-[#17357b]">
                  Invitation Created
                </h2>
                <p className="text-gray-500 mt-2">
                  Share this invitation with the user
                </p>
              </div>

              <div className="space-y-4">

                {/* EMAIL */}
                <div className="bg-gray-50 rounded-2xl p-4">
                  <p className="text-xs text-gray-500 mb-1">EMAIL</p>
                  <p className="font-semibold">{inviteData.email}</p>
                </div>

                {/* JOIN CODE */}
                <div className="bg-gray-50 rounded-2xl p-4">
                  <p className="text-xs text-gray-500 mb-1">JOIN CODE</p>
                  <p className="font-bold text-[#17357b] tracking-widest text-lg">
                    {inviteData.joinCode}
                  </p>
                </div>

                {/* LINK */}
                <div className="bg-gray-50 rounded-2xl p-4 break-all">
                  <p className="text-xs text-gray-500 mb-1">JOIN LINK</p>
                  <p className="text-sm font-medium">{inviteData.joinLink}</p>
                </div>

              </div>

              {/* BUTTONS */}
              <div className="grid grid-cols-2 gap-3 mt-6">
                <button
                  onClick={handleCopy}
                  className="h-12 rounded-2xl bg-[#17357b] text-white font-semibold hover:bg-[#1a3f8f] transition"
                >
                  Copy Link
                </button>
                <button
                  onClick={handleWhatsAppShare}
                  className="h-12 rounded-2xl bg-green-500 text-white font-semibold hover:bg-green-600 transition"
                >
                  WhatsApp
                </button>
              </div>

              {/* CLOSE */}
              <button
                onClick={() => setShowModal(false)}
                className="w-full mt-4 h-11 rounded-2xl border border-gray-200 font-semibold hover:bg-gray-50 transition"
              >
                Close
              </button>

            </div>
          </div>
        )}
      </div>
    </Sidebar>
  );
}
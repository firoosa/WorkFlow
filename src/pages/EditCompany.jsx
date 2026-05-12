// import { useState, useEffect } from "react";
// import { X } from "lucide-react";

// export default function EditCompany({ company, onClose, onSave }) {
//   const [formData, setFormData] = useState({
//     companyName: "",
//     companyEmail: "",
//     industry: "",
//     size: "",
//     description: "",
//   });

//   useEffect(() => {
//     if (company) {
//       setFormData({
//         companyName: company.companyName || "",
//         companyEmail: company.companyEmail || "",
//         industry: company.industry || "",
//         size: company.size || "",
//         description: company.description || "",
//       });
//     }
//   }, [company]);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const allCompanies = JSON.parse(localStorage.getItem("workflow_companies")) || [];

//     const updated = allCompanies.map((c) =>
//       c.id === company.id ? { ...c, ...formData } : c
//     );

//     localStorage.setItem("workflow_companies", JSON.stringify(updated));
//     onSave(updated);
//     onClose();
//   };

//   if (!company) return null;

//   return (
//     // BACKDROP
//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
//       onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
//     >
//       {/* MODAL */}
//       <div className="bg-white w-full max-w-lg rounded-[24px] shadow-2xl overflow-hidden">

//         {/* HEADER */}
//         <div className="bg-[#17357b] px-6 py-5 flex items-center justify-between">
//           <div>
//             <h2 className="text-[18px] font-semibold text-white">Edit Company</h2>
//             <p className="text-white/60 text-[13px] mt-0.5">Update company details</p>
//           </div>
//           <button
//             onClick={onClose}
//             className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center text-white active:bg-white/25 transition"
//           >
//             <X size={18} />
//           </button>
//         </div>

//         {/* FORM */}
//         <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">

//           {/* COMPANY NAME */}
//           <div>
//             <label className="text-[13px] font-semibold text-gray-700">
//               Company Name
//             </label>
//             <input
//               type="text"
//               name="companyName"
//               required
//               value={formData.companyName}
//               onChange={handleChange}
//               placeholder="Enter company name"
//               className="w-full mt-2 h-12 px-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-300 text-[14px]"
//             />
//           </div>

//           {/* COMPANY EMAIL */}
//           <div>
//             <label className="text-[13px] font-semibold text-gray-700">
//               Company Email
//             </label>
//             <input
//               type="email"
//               name="companyEmail"
//               required
//               value={formData.companyEmail}
//               onChange={handleChange}
//               placeholder="company@example.com"
//               className="w-full mt-2 h-12 px-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-300 text-[14px]"
//             />
//           </div>

//           {/* INDUSTRY */}
//           <div>
//             <label className="text-[13px] font-semibold text-gray-700">
//               Industry
//             </label>
//             <select
//               name="industry"
//               value={formData.industry}
//               onChange={handleChange}
//               required
//               className="w-full mt-2 h-12 px-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-300 text-[14px]"
//             >
//               <option value="">Select Industry</option>
//               <option>Software</option>
//               <option>Marketing</option>
//               <option>Finance</option>
//               <option>Healthcare</option>
//               <option>Education</option>
//             </select>
//           </div>

//           {/* COMPANY SIZE */}
//           <div>
//             <label className="text-[13px] font-semibold text-gray-700">
//               Company Size
//             </label>
//             <select
//               name="size"
//               value={formData.size}
//               onChange={handleChange}
//               required
//               className="w-full mt-2 h-12 px-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-300 text-[14px]"
//             >
//               <option value="">Select Size</option>
//               <option>1 - 10</option>
//               <option>11 - 50</option>
//               <option>51 - 100</option>
//               <option>100+</option>
//             </select>
//           </div>

//           {/* DESCRIPTION */}
//           <div>
//             <label className="text-[13px] font-semibold text-gray-700">
//               Description
//             </label>
//             <textarea
//               name="description"
//               rows="4"
//               value={formData.description}
//               onChange={handleChange}
//               placeholder="Describe your company..."
//               className="w-full mt-2 p-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-300 resize-none text-[14px]"
//             />
//           </div>

//           {/* BUTTONS */}
//           <div className="flex gap-3 pt-2">
//             <button
//               type="button"
//               onClick={onClose}
//               className="flex-1 h-12 rounded-xl border border-gray-200 text-gray-600 font-semibold text-[14px] active:bg-gray-50 transition"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className="flex-1 h-12 rounded-xl bg-[#17357b] text-white font-semibold text-[14px] active:bg-[#1e43a0] transition"
//             >
//               Save Changes
//             </button>
//           </div>

//         </form>
//       </div>
//     </div>
//   );
// }


import { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function EditCompany({ company, onClose, onSave }) {
  const [formData, setFormData] = useState({
    companyName: "",
    companyEmail: "",
    industry: "",
    size: "",
    description: "",
  });

  useEffect(() => {
    if (company) {
      setFormData({
        companyName: company.companyName || "",
        companyEmail: company.companyEmail || "",
        industry: company.industry || "",
        size: company.size || "",
        description: company.description || "",
      });
    }
  }, [company]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const allCompanies = JSON.parse(localStorage.getItem("workflow_companies")) || [];
    const updated = allCompanies.map((c) =>
      c.id === company.id ? { ...c, ...formData } : c
    );

    localStorage.setItem("workflow_companies", JSON.stringify(updated));
    onSave(); // ✅ no argument — Dashboard re-reads localStorage itself
    onClose();
  };

  if (!company) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white w-full max-w-lg rounded-[24px] shadow-2xl overflow-hidden">

        {/* HEADER */}
        <div className="bg-[#17357b] px-6 py-5 flex items-center justify-between">
          <div>
            <h2 className="text-[18px] font-semibold text-white">Edit Company</h2>
            <p className="text-white/60 text-[13px] mt-0.5">Update company details</p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center text-white active:bg-white/25 transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">

          <div>
            <label className="text-[13px] font-semibold text-gray-700">Company Name</label>
            <input
              type="text"
              name="companyName"
              required
              value={formData.companyName}
              onChange={handleChange}
              placeholder="Enter company name"
              className="w-full mt-2 h-12 px-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-300 text-[14px]"
            />
          </div>

          <div>
            <label className="text-[13px] font-semibold text-gray-700">Company Email</label>
            <input
              type="email"
              name="companyEmail"
              required
              value={formData.companyEmail}
              onChange={handleChange}
              placeholder="company@example.com"
              className="w-full mt-2 h-12 px-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-300 text-[14px]"
            />
          </div>

          <div>
            <label className="text-[13px] font-semibold text-gray-700">Industry</label>
            <select
              name="industry"
              value={formData.industry}
              onChange={handleChange}
              required
              className="w-full mt-2 h-12 px-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-300 text-[14px]"
            >
              <option value="">Select Industry</option>
              <option>Software</option>
              <option>Marketing</option>
              <option>Finance</option>
              <option>Healthcare</option>
              <option>Education</option>
            </select>
          </div>

          <div>
            <label className="text-[13px] font-semibold text-gray-700">Company Size</label>
            <select
              name="size"
              value={formData.size}
              onChange={handleChange}
              required
              className="w-full mt-2 h-12 px-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-300 text-[14px]"
            >
              <option value="">Select Size</option>
              <option>1 - 10</option>
              <option>11 - 50</option>
              <option>51 - 100</option>
              <option>100+</option>
            </select>
          </div>

          <div>
            <label className="text-[13px] font-semibold text-gray-700">Description</label>
            <textarea
              name="description"
              rows="4"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your company..."
              className="w-full mt-2 p-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-300 resize-none text-[14px]"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-12 rounded-xl border border-gray-200 text-gray-600 font-semibold text-[14px] active:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 h-12 rounded-xl bg-[#17357b] text-white font-semibold text-[14px] active:bg-[#1e43a0] transition"
            >
              Save Changes
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
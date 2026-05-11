// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Sidebar from "../components/layout/Sidebar";

// export default function CreateCompany() {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     companyName: "",
//     companyEmail: "",
//     industry: "",
//     size: "",
//     description: "",
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleCreateCompany = (e) => {
//     e.preventDefault();

//     const companies =
//       JSON.parse(localStorage.getItem("workflow_companies")) || [];

//     const currentUser = JSON.parse(
//       localStorage.getItem("workflow_user")
//     );

//     const newCompany = {
//       id: Date.now(),
//       ownerId: currentUser.id,
//       ownerName: currentUser.name,

//       companyName: formData.companyName,
//       companyEmail: formData.companyEmail,
//       industry: formData.industry,
//       size: formData.size,
//       description: formData.description,

//       createdAt: new Date().toISOString(),

//       admins: [],
//       employees: [],
//       groups: [],
//     };

//     localStorage.setItem(
//       "workflow_company",
//       JSON.stringify(newCompany)
//     );

//     navigate("/dashboard");
//   };

//   return (
//     <Sidebar>
//       <div className="max-w-4xl mx-auto py-8">
        
//         {/* TOP */}
//         <div className="mb-8">
//           <h1 className="text-3xl font-bold text-[#17357b]">
//             Create Company
//           </h1>

//           <p className="text-gray-500 mt-2">
//             Setup your organization workspace
//           </p>
//         </div>

//         {/* FORM */}
//         <form
//           onSubmit={handleCreateCompany}
//           className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 space-y-6"
//         >

//           {/* COMPANY NAME */}
//           <div>
//             <label className="text-sm font-semibold text-gray-700">
//               Company Name
//             </label>

//             <input
//               type="text"
//               name="companyName"
//               required
//               value={formData.companyName}
//               onChange={handleChange}
//               placeholder="Enter company name"
//               className="w-full mt-2 h-12 px-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-300"
//             />
//           </div>

//           {/* COMPANY EMAIL */}
//           <div>
//             <label className="text-sm font-semibold text-gray-700">
//               Company Email
//             </label>

//             <input
//               type="email"
//               name="companyEmail"
//               required
//               value={formData.companyEmail}
//               onChange={handleChange}
//               placeholder="company@example.com"
//               className="w-full mt-2 h-12 px-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-300"
//             />
//           </div>

//           {/* INDUSTRY */}
//           <div>
//             <label className="text-sm font-semibold text-gray-700">
//               Industry
//             </label>

//             <select
//               name="industry"
//               value={formData.industry}
//               onChange={handleChange}
//               required
//               className="w-full mt-2 h-12 px-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-300"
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
//             <label className="text-sm font-semibold text-gray-700">
//               Company Size
//             </label>

//             <select
//               name="size"
//               value={formData.size}
//               onChange={handleChange}
//               required
//               className="w-full mt-2 h-12 px-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-300"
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
//             <label className="text-sm font-semibold text-gray-700">
//               Description
//             </label>

//             <textarea
//               name="description"
//               rows="5"
//               value={formData.description}
//               onChange={handleChange}
//               placeholder="Describe your company..."
//               className="w-full mt-2 p-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-300 resize-none"
//             />
//           </div>

//           {/* BUTTON */}
//           <button
//             type="submit"
//             className="w-full h-12 bg-[#17357b] text-white rounded-xl font-semibold hover:opacity-90 transition"
//           >
//             Create Company
//           </button>
//         </form>
//       </div>
//     </Sidebar>
//   );
// }


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";

export default function CreateCompany() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    companyName: "",
    companyEmail: "",
    industry: "",
    size: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCreateCompany = (e) => {
    e.preventDefault();

    const currentUser = JSON.parse(localStorage.getItem("workflow_user"));

    const newCompany = {
      id: Date.now(),
      ownerId: currentUser.id,
      ownerName: currentUser.name,

      companyName: formData.companyName,
      companyEmail: formData.companyEmail,
      industry: formData.industry,
      size: formData.size,
      description: formData.description,

      createdAt: new Date().toISOString(),

      admins: [],
      employees: [],
      groups: [],
    };

    // ✅ FIX: read existing array, push new company, save back
    const existing = JSON.parse(localStorage.getItem("workflow_companies")) || [];
    existing.push(newCompany);
    localStorage.setItem("workflow_companies", JSON.stringify(existing));

    navigate("/dashboard");
  };

  return (
    <Sidebar>
      <div className="max-w-4xl mx-auto py-8">

        {/* TOP */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#17357b]">
            Create Company
          </h1>

          <p className="text-gray-500 mt-2">
            Setup your organization workspace
          </p>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleCreateCompany}
          className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 space-y-6"
        >

          {/* COMPANY NAME */}
          <div>
            <label className="text-sm font-semibold text-gray-700">
              Company Name
            </label>

            <input
              type="text"
              name="companyName"
              required
              value={formData.companyName}
              onChange={handleChange}
              placeholder="Enter company name"
              className="w-full mt-2 h-12 px-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>

          {/* COMPANY EMAIL */}
          <div>
            <label className="text-sm font-semibold text-gray-700">
              Company Email
            </label>

            <input
              type="email"
              name="companyEmail"
              required
              value={formData.companyEmail}
              onChange={handleChange}
              placeholder="company@example.com"
              className="w-full mt-2 h-12 px-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>

          {/* INDUSTRY */}
          <div>
            <label className="text-sm font-semibold text-gray-700">
              Industry
            </label>

            <select
              name="industry"
              value={formData.industry}
              onChange={handleChange}
              required
              className="w-full mt-2 h-12 px-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-300"
            >
              <option value="">Select Industry</option>
              <option>Software</option>
              <option>Marketing</option>
              <option>Finance</option>
              <option>Healthcare</option>
              <option>Education</option>
            </select>
          </div>

          {/* COMPANY SIZE */}
          <div>
            <label className="text-sm font-semibold text-gray-700">
              Company Size
            </label>

            <select
              name="size"
              value={formData.size}
              onChange={handleChange}
              required
              className="w-full mt-2 h-12 px-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-300"
            >
              <option value="">Select Size</option>
              <option>1 - 10</option>
              <option>11 - 50</option>
              <option>51 - 100</option>
              <option>100+</option>
            </select>
          </div>

          {/* DESCRIPTION */}
          <div>
            <label className="text-sm font-semibold text-gray-700">
              Description
            </label>

            <textarea
              name="description"
              rows="5"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your company..."
              className="w-full mt-2 p-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-300 resize-none"
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full h-12 bg-[#17357b] text-white rounded-xl font-semibold hover:opacity-90 transition"
          >
            Create Company
          </button>
        </form>
      </div>
    </Sidebar>
  );
}
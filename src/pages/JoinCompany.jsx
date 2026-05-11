// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function JoinCompany() {

//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [joinCode, setJoinCode] = useState("");

//   const handleJoin = (e) => {
//     e.preventDefault();

//     // GET INVITATIONS
//     const invitations =
//       JSON.parse(localStorage.getItem("workflow_invitations")) || [];

//     // FIND MATCHING INVITATION
//     const invitation = invitations.find(
//       (item) =>
//         item.email === email &&
//         item.joinCode === joinCode &&
//         item.status === "pending"
//     );

//     // INVALID
//     if (!invitation) {
//       alert("Invalid invitation");
//       return;
//     }

//     // GET COMPANIES
//     const companies =
//       JSON.parse(localStorage.getItem("workflow_companies")) || [];

//     // FIND COMPANY
//     const companyIndex = companies.findIndex(
//       (item) => item.id === invitation.companyId
//     );

//     if (companyIndex === -1) {
//       alert("Company not found");
//       return;
//     }

//     // CREATE USER
//     const newUser = {
//       id: Date.now(),

//       name: email.split("@")[0],

//       email: invitation.email,

//       role: invitation.role,

//       companyId: invitation.companyId,

//       companyName: invitation.companyName,
//     };

//     // ADD USER TO COMPANY
//     companies[companyIndex].employees.push(newUser);

//     // SAVE UPDATED COMPANIES
//     localStorage.setItem(
//       "workflow_companies",
//       JSON.stringify(companies)
//     );

//     // MARK INVITATION ACCEPTED
//     invitation.status = "accepted";

//     localStorage.setItem(
//       "workflow_invitations",
//       JSON.stringify(invitations)
//     );

//     // LOGIN USER
//     localStorage.setItem(
//       "workflow_user",
//       JSON.stringify(newUser)
//     );

//     alert("Joined company successfully");

//     navigate("/dashboard");
//   };

//   return (
//     <div className="min-h-screen bg-[#f4f7fb] flex items-center justify-center p-4">

//       <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">

//         {/* TITLE */}
//         <div className="text-center mb-8">
//           <h1 className="text-3xl font-bold text-[#17357b]">
//             Join Company
//           </h1>

//           <p className="text-gray-500 mt-2">
//             Enter invitation details
//           </p>
//         </div>

//         {/* FORM */}
//         <form
//           onSubmit={handleJoin}
//           className="space-y-5"
//         >

//           {/* EMAIL */}
//           <div>
//             <label className="text-sm font-semibold text-gray-700">
//               Email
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

//           {/* JOIN CODE */}
//           <div>
//             <label className="text-sm font-semibold text-gray-700">
//               Join Code
//             </label>

//             <input
//               type="text"
//               required
//               value={joinCode}
//               onChange={(e) => setJoinCode(e.target.value)}
//               placeholder="ABC123"
//               className="w-full mt-2 h-12 px-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-300 uppercase"
//             />
//           </div>

//           {/* BUTTON */}
//           <button
//             type="submit"
//             className="w-full h-12 rounded-xl bg-[#17357b] text-white font-semibold"
//           >
//             Join Company
//           </button>

//         </form>
//       </div>
//     </div>
//   );
// }


import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function JoinCompany() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    // password: "",
    joinCode: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,

      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    /* ---------------------------------- */
    /* GET INVITATIONS */
    /* ---------------------------------- */

    const invitations =
      JSON.parse(
        localStorage.getItem("workflow_invitations")
      ) || [];

    /* ---------------------------------- */
    /* FIND INVITATION */
    /* ---------------------------------- */

    const invitation = invitations.find(
      (item) =>
        item.email === formData.email &&
        item.joinCode === formData.joinCode
    );

    /* ---------------------------------- */
    /* INVITATION NOT FOUND */
    /* ---------------------------------- */

    if (!invitation) {
      alert("Invalid invitation or join code");

      return;
    }

    /* ---------------------------------- */
    /* GET USERS */
    /* ---------------------------------- */

    const users =
      JSON.parse(
        localStorage.getItem("workflow_users")
      ) || [];

    /* ---------------------------------- */
    /* CHECK USER ALREADY EXISTS */
    /* ---------------------------------- */

    const alreadyExists = users.find(
      (item) => item.email === formData.email
    );

    if (alreadyExists) {
      alert("User already exists. Please login.");

      navigate("/");

      return;
    }

    /* ---------------------------------- */
    /* GET COMPANIES */
    /* ---------------------------------- */

    const companies =
      JSON.parse(
        localStorage.getItem("workflow_companies")
      ) || [];

    /* ---------------------------------- */
    /* FIND COMPANY */
    /* ---------------------------------- */

    const company = companies.find(
      (item) => item.id === invitation.companyId
    );

    /* ---------------------------------- */
    /* CREATE USER */
    /* ---------------------------------- */

    const newUser = {
      id: Date.now(),

      name: formData.name,

      email: formData.email,

      // password: formData.password,

      role: invitation.role,

      companyId: company.id,

      companyName: company.companyName,

      joinedAt: new Date().toISOString(),
    };

    /* ---------------------------------- */
    /* SAVE USER */
    /* ---------------------------------- */

    users.push(newUser);

    localStorage.setItem(
      "workflow_users",
      JSON.stringify(users)
    );

    /* ---------------------------------- */
    /* SAVE LOGGED USER */
    /* ---------------------------------- */

    localStorage.setItem(
      "workflow_user",
      JSON.stringify(newUser)
    );

    /* ---------------------------------- */
    /* ADD USER TO COMPANY */
    /* ---------------------------------- */

    const updatedCompanies = companies.map((item) => {
      if (item.id === company.id) {
        return {
          ...item,

          employees: [
            ...(item.employees || []),

            {
              id: newUser.id,

              name: newUser.name,

              email: newUser.email,

              role: newUser.role,
            },
          ],
        };
      }

      return item;
    });

    localStorage.setItem(
      "workflow_companies",
      JSON.stringify(updatedCompanies)
    );

    /* ---------------------------------- */
    /* UPDATE INVITATION STATUS */
    /* ---------------------------------- */

    const updatedInvitations = invitations.map((item) => {
      if (item.id === invitation.id) {
        return {
          ...item,

          status: "accepted",
        };
      }

      return item;
    });

    localStorage.setItem(
      "workflow_invitations",
      JSON.stringify(updatedInvitations)
    );

    /* ---------------------------------- */
    /* SUCCESS */
    /* ---------------------------------- */

    alert("Company joined successfully");

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#f4f7ff] flex items-center justify-center p-4">

      <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl border border-gray-100 p-8">

        {/* HEADER */}

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#17357b]">
            Join Company
          </h1>

          <p className="text-gray-500 mt-3">
            Create your account and join workspace
          </p>
        </div>

        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* NAME */}

          <div>
            <label className="text-sm font-semibold text-gray-700">
              Full Name
            </label>

            <input
              type="text"
              required
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter full name"
              className="w-full mt-2 h-12 px-4 rounded-2xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>

          {/* EMAIL */}

          <div>
            <label className="text-sm font-semibold text-gray-700">
              Email
            </label>

            <input
              type="email"
              required
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
              className="w-full mt-2 h-12 px-4 rounded-2xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>

          {/* PASSWORD */}

          {/* <div>
            <label className="text-sm font-semibold text-gray-700">
              Password
            </label>

            <input
              type="password"
              required
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create password"
              className="w-full mt-2 h-12 px-4 rounded-2xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div> */}

          {/* JOIN CODE */}

          <div>
            <label className="text-sm font-semibold text-gray-700">
              Join Code
            </label>

            <input
              type="text"
              required
              name="joinCode"
              value={formData.joinCode}
              onChange={handleChange}
              placeholder="Enter join code"
              className="w-full mt-2 h-12 px-4 rounded-2xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-300 uppercase"
            />
          </div>

          {/* BUTTON */}

          <button
            type="submit"
            className="w-full h-12 rounded-2xl bg-[#17357b] text-white font-semibold hover:opacity-90 transition"
          >
            Join Company
          </button>

        </form>

      </div>
    </div>
  );
}
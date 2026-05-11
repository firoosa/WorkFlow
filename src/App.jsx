// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import ProtectedRoute from "./routes/ProtectedRoute";
// import Login from "./pages/Login";
// import OTP from "./pages/OTP";
// import Dashboard from "./pages/Dashboard";
// import Chat from "./pages/Chat";
// import Profile from "./pages/Profile";

// function App() {
//   return (
//       <Routes>
//         <Route path="/" element={<Login />} />
//         <Route path="/otp" element={<OTP />} />
//         <Route
//           path="/dashboard"
//           element={
//             <ProtectedRoute>
//               <Dashboard />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/chat"
//           element={
//             <ProtectedRoute>
//               <Chat />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/profile"
//           element={
//             <ProtectedRoute>
//               <Profile />
//             </ProtectedRoute>
//           }
//         />
//       </Routes>
//   );
// }

// export default App;

import AppRoutes from "./routes/AppRoutes";
import { useEffect } from "react";
import { initializeUsers } from "./utils/storage";
import CreateCompany from "./pages/CreateCompany";
import InviteUsers from "./pages/InviteUsers";

export default function App() {
  useEffect(() => {
    initializeUsers();
  }, []);
  return <AppRoutes />;
}
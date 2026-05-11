import { Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import OTP from "../pages/OTP";
import Profile from "../pages/Profile";
import Chat from "../pages/Chat";
import Dashboard from "../pages/Dashboard";
import ProtectedRoute from "./ProtectedRoute";
import CreateCompany from "../pages/CreateCompany";
import InviteUsers from "../pages/InviteUsers";
import JoinCompany from "../pages/JoinCompany";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/"  element={<Login />} />
      <Route path="/otp" element={<OTP />} />
      {/* <Route path="/dashboard" element={<Dashboard />} /> */}
      <Route
        path="/dashboard"
        element={
            <ProtectedRoute>
            <Dashboard />
            </ProtectedRoute>
        }
        />
      <Route path="/chat"  element={<Chat />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/create-company" element={<CreateCompany />} />
      <Route path="/invite-users" element={<InviteUsers />} />
      <Route path="/join-company"element={<JoinCompany />}/>
    </Routes>
  );
}
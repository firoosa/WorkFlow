import { Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import OTP from "../pages/OTP";
import Profile from "../pages/Profile";
import Tasks from "../pages/Tasks";
import Dashboard from "../pages/Dashboard";
import ProtectedRoute from "./ProtectedRoute";
import CreateCompany from "../pages/CreateCompany";
import InviteUsers from "../pages/InviteUsers";
import JoinCompany from "../pages/JoinCompany";
import ManageMembers from "../pages/ManageMembers";
import Groups from "../pages/Groups";
import GroupChat from "../pages/GroupChat";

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
      <Route path="/tasks"  element={<Tasks />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/create-company" element={<CreateCompany />} />
      <Route path="/invite-users" element={<InviteUsers />} />
      <Route path="/join-company"element={<JoinCompany />}/>
      <Route path="/manage-members" element={<ManageMembers />} />
      <Route path="/groups" element={<Groups />} />
      <Route path="/group-chat/:groupId" element={<GroupChat />} />
    </Routes>
  );
}
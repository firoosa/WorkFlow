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
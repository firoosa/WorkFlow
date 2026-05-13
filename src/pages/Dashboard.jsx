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
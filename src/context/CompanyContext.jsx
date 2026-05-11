import {
  createContext,
  useContext,
  useState,
} from "react";

import companiesData from "../data/companies";

const CompanyContext = createContext();

export function CompanyProvider({
  children,
}) {

  const [companies, setCompanies] =
    useState(companiesData);

  const createCompany = (company) => {
    setCompanies((prev) => [
      ...prev,
      company,
    ]);
  };

  return (
    <CompanyContext.Provider
      value={{
        companies,
        createCompany,
      }}
    >
      {children}
    </CompanyContext.Provider>
  );
}

export const useCompany = () =>
  useContext(CompanyContext);
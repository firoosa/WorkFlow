export function getVisibleCompanies(companies, currentUser) {
  if (currentUser.role === "owner") {
    return companies;
  }

  if (currentUser.role === "admin" || currentUser.role === "manager") {
    return companies.filter(
      (company) => company.id === currentUser.companyId
    );
  }

  return [];
}
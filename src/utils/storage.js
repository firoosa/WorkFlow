import { defaultUsers } from "../data/defaultUsers";

export const initializeUsers = () => {
  const users = localStorage.getItem("workflow_users");

  if (!users) {
    localStorage.setItem(
      "workflow_users",
      JSON.stringify(defaultUsers)
    );
  }
};

export const getUsers = () => {
  return (
    JSON.parse(localStorage.getItem("workflow_users")) || []
  );
};

export const saveUsers = (users) => {
  localStorage.setItem(
    "workflow_users",
    JSON.stringify(users)
  );
};
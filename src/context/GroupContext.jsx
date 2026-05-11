import {
  createContext,
  useContext,
  useState,
} from "react";

import groupsData from "../data/groups";

const GroupContext = createContext();

export function GroupProvider({
  children,
}) {

  const [groups, setGroups] =
    useState(groupsData);

  const createGroup = (group) => {
    setGroups((prev) => [
      ...prev,
      group,
    ]);
  };

  return (
    <GroupContext.Provider
      value={{
        groups,
        createGroup,
      }}
    >
      {children}
    </GroupContext.Provider>
  );
}

export const useGroups = () =>
  useContext(GroupContext);
const groups = [
  {
    id: 1,
    name: "Engineering",
    companyId: 1,
    managerIds: [2, 3],
    parentGroupId: null,
  },

  {
    id: 2,
    name: "Frontend Team",
    companyId: 1,
    managerIds: [3],
    parentGroupId: 1,
  },

  {
    id: 3,
    name: "HR",
    companyId: 1,
    managerIds: [2],
    parentGroupId: null,
  },
];

export default groups;
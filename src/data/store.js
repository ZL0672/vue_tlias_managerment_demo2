const STORAGE_KEYS = {
  departments: "tlias-demo-departments",
  employees: "tlias-demo-employees",
};

const initialDepartments = [
  { id: 1, name: "教研部", updateTime: "2026-10-12 09:30:00" },
  { id: 2, name: "教学部", updateTime: "2026-10-12 09:30:00" },
  { id: 3, name: "学工部", updateTime: "2026-10-12 09:30:00" },
  { id: 4, name: "咨询部", updateTime: "2026-10-12 09:30:00" },
  { id: 5, name: "人事部", updateTime: "2026-10-12 09:30:00" },
];

const initialEmployees = [
  {
    id: 1,
    username: "linxiaoyu",
    name: "林晓雨",
    gender: 2,
    phone: "13800001001",
    job: 2,
    salary: 12000,
    deptId: 1,
    entryDate: "2022-03-15",
    exprList: [],
  },
  {
    id: 2,
    username: "zhangchen",
    name: "张晨",
    gender: 1,
    phone: "13900001002",
    job: 1,
    salary: 9000,
    deptId: 2,
    entryDate: "2021-08-02",
    exprList: [],
  },
  {
    id: 3,
    username: "wangjing",
    name: "王静",
    gender: 2,
    phone: "13700001003",
    job: 3,
    salary: 11000,
    deptId: 3,
    entryDate: "2023-01-10",
    exprList: [],
  },
  {
    id: 4,
    username: "chenhao",
    name: "陈浩",
    gender: 1,
    phone: "13600001004",
    job: 4,
    salary: 15000,
    deptId: 1,
    entryDate: "2020-06-18",
    exprList: [],
  },
  {
    id: 5,
    username: "zhaomin",
    name: "赵敏",
    gender: 2,
    phone: "13500001005",
    job: 5,
    salary: 10000,
    deptId: 4,
    entryDate: "2022-11-21",
    exprList: [],
  },
  {
    id: 6,
    username: "liuyang",
    name: "刘洋",
    gender: 1,
    phone: "15800001006",
    job: 2,
    salary: 12500,
    deptId: 2,
    entryDate: "2024-02-05",
    exprList: [],
  },
  {
    id: 7,
    username: "sunlei",
    name: "孙磊",
    gender: 1,
    phone: "15700001007",
    job: 6,
    salary: 8500,
    deptId: 5,
    entryDate: "2023-07-12",
    exprList: [],
  },
  {
    id: 8,
    username: "zhouyi",
    name: "周怡",
    gender: 2,
    phone: "15000001008",
    job: 1,
    salary: 9200,
    deptId: 3,
    entryDate: "2024-05-20",
    exprList: [],
  },
].map((employee, index) => ({
  ...employee,
  image: "",
  updateTime: `2026-10-${String(12 - index).padStart(2, "0")} 09:30:00`,
}));

function readCollection(key, initialValue) {
  const saved = localStorage.getItem(key);
  if (saved === null) {
    localStorage.setItem(key, JSON.stringify(initialValue));
    return structuredClone(initialValue);
  }

  try {
    return JSON.parse(saved);
  } catch (error) {
    throw new Error(
      `本地演示数据无法读取（${key}），请清理浏览器中的项目数据后重试。`,
      { cause: error }
    );
  }
}

function saveCollection(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function currentTimestamp() {
  const date = new Date();
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate()
  )} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(
    date.getSeconds()
  )}`;
}

export function getDepartments() {
  return readCollection(STORAGE_KEYS.departments, initialDepartments);
}

export function saveDepartment(department) {
  const departments = getDepartments();
  const duplicate = departments.some(
    (item) =>
      item.name.trim().toLocaleLowerCase() ===
        department.name.trim().toLocaleLowerCase() && item.id !== department.id
  );
  if (duplicate) {
    throw new Error("部门名称已存在，请使用其他名称。");
  }

  const now = currentTimestamp();
  if (department.id) {
    const index = departments.findIndex((item) => item.id === department.id);
    if (index < 0) throw new Error("找不到要修改的部门，请刷新后重试。");
    departments[index] = { ...department, updateTime: now };
  } else {
    departments.unshift({
      ...department,
      id: Math.max(0, ...departments.map((item) => item.id)) + 1,
      updateTime: now,
    });
  }

  saveCollection(STORAGE_KEYS.departments, departments);
}

export function deleteDepartment(id) {
  saveCollection(
    STORAGE_KEYS.departments,
    getDepartments().filter((department) => department.id !== id)
  );
}

export function getEmployees() {
  return readCollection(STORAGE_KEYS.employees, initialEmployees);
}

export function queryEmployees({
  name = "",
  gender = "",
  begin = "",
  end = "",
  page = 1,
  pageSize = 10,
} = {}) {
  const departmentNames = new Map(
    getDepartments().map((department) => [department.id, department.name])
  );
  const filtered = getEmployees()
    .filter((employee) => employee.name.includes(name.trim()))
    .filter((employee) => !gender || String(employee.gender) === String(gender))
    .filter((employee) => !begin || employee.entryDate >= begin)
    .filter((employee) => !end || employee.entryDate <= end)
    .map((employee) => ({
      ...employee,
      deptName: departmentNames.get(employee.deptId) || "未分配",
      jobName:
        ["其他", "班主任", "讲师", "学工主管", "教研主管", "咨询师", "其他"][
          employee.job
        ] || "其他",
    }));

  const start = (page - 1) * pageSize;
  return {
    rows: filtered.slice(start, start + pageSize),
    total: filtered.length,
  };
}

export function getEmployee(id) {
  return getEmployees().find((employee) => employee.id === id);
}

export function saveEmployee(employee) {
  const employees = getEmployees();
  const now = currentTimestamp();
  const normalized = {
    ...employee,
    salary: employee.salary === "" ? "" : Number(employee.salary),
    exprList: (employee.exprList || []).map(({ exprDate, ...experience }) => ({
      ...experience,
      begin: exprDate?.[0] || experience.begin || "",
      end: exprDate?.[1] || experience.end || "",
    })),
    updateTime: now,
  };

  if (employee.id) {
    const index = employees.findIndex((item) => item.id === employee.id);
    if (index < 0) throw new Error("找不到要修改的员工，请刷新后重试。");
    employees[index] = normalized;
  } else {
    employees.unshift({
      ...normalized,
      id: Math.max(0, ...employees.map((item) => item.id)) + 1,
    });
  }

  saveCollection(STORAGE_KEYS.employees, employees);
}

export function deleteEmployees(ids) {
  const selectedIds = new Set(ids);
  saveCollection(
    STORAGE_KEYS.employees,
    getEmployees().filter((employee) => !selectedIds.has(employee.id))
  );
}

export function getEmployeeStatistics() {
  const employees = getEmployees();
  const jobs = [
    { value: 1, name: "班主任" },
    { value: 2, name: "讲师" },
    { value: 3, name: "学工主管" },
    { value: 4, name: "教研主管" },
    { value: 5, name: "咨询师" },
    { value: 6, name: "其他" },
  ];

  return {
    jobs: jobs.map(({ value, name }) => ({
      name,
      value: employees.filter((employee) => Number(employee.job) === value)
        .length,
    })),
    genders: [
      {
        name: "男",
        value: employees.filter((employee) => Number(employee.gender) === 1)
          .length,
      },
      {
        name: "女",
        value: employees.filter((employee) => Number(employee.gender) === 2)
          .length,
      },
    ],
  };
}

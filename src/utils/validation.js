export const departmentRules = {
  name: [
    { required: true, message: "部门名称是必填项", trigger: "blur" },
    {
      min: 2,
      max: 10,
      message: "部门名称长度应为 2 到 10 个字符",
      trigger: "blur",
    },
  ],
};

export const employeeRules = {
  username: [
    { required: true, message: "请输入用户名", trigger: "blur" },
    {
      min: 2,
      max: 20,
      message: "用户名长度应为 2 到 20 个字符",
      trigger: "blur",
    },
  ],
  name: [
    { required: true, message: "请输入姓名", trigger: "blur" },
    {
      min: 2,
      max: 10,
      message: "姓名长度应为 2 到 10 个字符",
      trigger: "blur",
    },
  ],
  gender: [{ required: true, message: "请选择性别", trigger: "change" }],
  phone: [
    { required: true, message: "请输入手机号", trigger: "blur" },
    {
      pattern: /^1[3-9]\d{9}$/,
      message: "请输入有效的手机号",
      trigger: "blur",
    },
  ],
  salary: [
    {
      validator: (_rule, value, callback) => {
        if (
          value === "" ||
          value === null ||
          value === undefined ||
          (Number.isFinite(Number(value)) && Number(value) >= 0)
        ) {
          callback();
        } else {
          callback(new Error("薪资必须是大于或等于 0 的数字"));
        }
      },
      trigger: "blur",
    },
  ],
};

export function validateExperiences(experiences) {
  for (const [index, experience] of experiences.entries()) {
    const hasAnyValue =
      experience.company || experience.job || experience.exprDate?.length;
    if (!hasAnyValue) continue;
    if (!experience.company?.trim() || !experience.job?.trim()) {
      return `请完整填写第 ${index + 1} 条工作经历的公司和职位。`;
    }
    if (experience.exprDate?.length !== 2) {
      return `请补全第 ${index + 1} 条工作经历的起止日期。`;
    }
    if (experience.exprDate[0] > experience.exprDate[1]) {
      return `第 ${index + 1} 条工作经历的结束日期不能早于开始日期。`;
    }
  }
  return "";
}

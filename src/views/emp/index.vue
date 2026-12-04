<script setup>
import { ref, watch, onMounted } from "vue";
import {
  deleteEmployees,
  getDepartments,
  getEmployee,
  queryEmployees,
  saveEmployee,
} from "@/data/store";
import { employeeRules, validateExperiences } from "@/utils/validation";
import { ElMessage, ElMessageBox } from "element-plus";

//元数据
//职位列表数据，model绑定到新增/修改员工的表单中，也便于复用
const jobs = ref([
  { name: "班主任", value: 1 },
  { name: "讲师", value: 2 },
  { name: "学工主管", value: 3 },
  { name: "教研主管", value: 4 },
  { name: "咨询师", value: 5 },
  { name: "其他", value: 6 },
]);
//性别列表数据
const genders = ref([
  { name: "男", value: 1 },
  { name: "女", value: 2 },
]);
//部门列表数据
const depts = ref([]);

//搜索表单对象，封装到搜索栏中，因为字段比较多，所以封装成一个对象，传值时需要把date属性自动拆分成begin和end两个字段，
//date变化后，将日期区间拆分为begin和end两个筛选字段
const searchEmp = ref({ name: "", gender: "", date: [], begin: "", end: "" });

//watch：侦听一个或多个响应式数据的变化，并在数据源变化时自动执行回调函数
//这里就是侦听searchEmp的date属性，以实现动态绑定，new是新的值，old是旧的值
watch(
  () => searchEmp.value.date,
  (newVal) => {
    if ((newVal || []).length == 2) {
      //判断数组长度
      searchEmp.value.begin = newVal[0];
      searchEmp.value.end = newVal[1];
    } else {
      searchEmp.value.begin = "";
      searchEmp.value.end = "";
    }
  }
);

//钩子函数
onMounted(() => {
  search(); //查询员工列表数据
  queryAllDepts(); //查询所有部门列表数据
});

//查询所有部门数据
const queryAllDepts = () => {
  depts.value = getDepartments();
};

//根据条件和分页信息筛选本地员工数据
const search = () => {
  const result = queryEmployees({
    name: searchEmp.value.name,
    gender: searchEmp.value.gender,
    begin: searchEmp.value.begin,
    end: searchEmp.value.end,
    page: currentPage.value,
    pageSize: pageSize.value,
  });
  empList.value = result.rows;
  total.value = result.total;
};

//清空，绑定到清空按钮上
const clear = () => {
  searchEmp.value = { name: "", gender: "", date: [], begin: "", end: "" };
  currentPage.value = 1;
  search(); //清空后重新查询
};

//员工列表数据
const empList = ref([]);

//分页条部分
//分页条所用数据模型
const currentPage = ref(1); //页码
const pageSize = ref(10); //每页展示记录数
const background = ref(true); //背景色
const total = ref(0); //总记录数

//每页展示记录数变化
const handleSizeChange = () => {
  search();
};
//页码变化时触发，数据模型会自动将新数据绑定给search函数
const handleCurrentChange = () => {
  search();
};

//分页条部分结束

//新增员工页面，包括基本信息和员工的工作经历信息两部分
const addEmp = () => {
  dialogVisible.value = true; //显示弹窗
  dialogTitle.value = "新增员工";
  //打开页面清空原来数据
  employee.value = {
    username: "",
    name: "",
    gender: "",
    phone: "",
    job: "",
    salary: "",
    deptId: "",
    entryDate: "",
    image: "",
    exprList: [],
  };
  //重置表单的校验规则-提示信息
  if (empFormRef.value) {
    empFormRef.value.resetFields();
  }
};

//新增/修改表单，这个数据模型就是用来绑定、封装表单的数据的
const employee = ref({
  username: "",
  name: "",
  gender: "",
  phone: "",
  job: "",
  salary: "",
  deptId: "",
  entryDate: "",
  image: "",
  exprList: [],
});

// 控制弹窗
const dialogVisible = ref(false);
const dialogTitle = ref("新增员工");

//添加工作经历，这样就往employee对象的exprList数组中添加一个新的工作经历对象，绑定到表单中，且都是空的
//这样在下面的表单部分就可以双向绑定到数据模型employee的对应属性了
const addExprItem = () => {
  employee.value.exprList.push({
    company: "",
    job: "",
    begin: "",
    end: "",
    exprDate: [],
  });
};
//删除工作经历
const delExprItem = (index) => {
  employee.value.exprList.splice(index, 1);
};

//将工作经历日期区间拆分为begin和end两个字段，便于本地保存
watch(
  () => employee.value.exprList,
  () => {
    if (employee.value.exprList && employee.value.exprList.length > 0) {
      employee.value.exprList.forEach((expr) => {
        const exprDate = expr.exprDate || [];
        expr.begin = exprDate[0] || "";
        expr.end = exprDate[1] || "";
      });
    }
  },
  { deep: true }
); //深度侦听，表示侦听对象的所有属性，包括嵌套属性，默认是浅层侦听，只侦听对象的第一层属性
//普通监听仅仅监听数组本身是否变化，而不看其中的内部元素变化，嵌套属性要用深度监听

const save = async () => {
  if (!empFormRef.value) return;
  try {
    await empFormRef.value.validate();
    const experienceError = validateExperiences(employee.value.exprList);
    if (experienceError) {
      ElMessage.warning(experienceError);
      return;
    }
    saveEmployee(employee.value);
    ElMessage.success("保存成功");
    dialogVisible.value = false;
    search();
  } catch (error) {
    if (error instanceof Error) {
      ElMessage.error(error.message);
    }
  }
};
//表单引用
const empFormRef = ref();

const edit = (id) => {
  const savedEmployee = getEmployee(id);
  if (!savedEmployee) {
    ElMessage.error("找不到该员工，请刷新后重试");
    return;
  }
  dialogVisible.value = true;
  dialogTitle.value = "修改员工";
  employee.value = {
    ...savedEmployee,
    exprList: (savedEmployee.exprList || []).map((expr) => ({
      ...expr,
      exprDate: [expr.begin, expr.end].filter(Boolean),
    })),
  };
};

const deleteById = (id) => {
  ElMessageBox.confirm("您确认删除该员工吗?", "提示", {
    confirmButtonText: "确认",
    cancelButtonText: "取消",
    type: "warning",
  })
    .then(() => {
      deleteEmployees([id]);
      ElMessage.success("删除成功");
      search();
    })
    .catch((error) => {
      if (error !== "cancel" && error !== "close") {
        ElMessage.error("删除员工失败");
      }
    });
};
//记录勾选的员工的id
const selectedIds = ref([]);
//复选框勾选发生变化时触发 - selection: 当前选中的记录 (数组)
const handleSelectionChange = (selection) => {
  selectedIds.value = selection.map((item) => item.id);
};

//批量删除，传的是selection中勾选的员工的id数组
const deleteByIds = () => {
  if (!selectedIds.value.length) {
    ElMessage.info("您没有选择任何要删除的数据");
    return;
  }
  ElMessageBox.confirm("您确认删除该员工吗?", "提示", {
    confirmButtonText: "确认",
    cancelButtonText: "取消",
    type: "warning",
  })
    .then(() => {
      deleteEmployees(selectedIds.value);
      selectedIds.value = [];
      ElMessage.success("删除成功");
      search();
    })
    .catch((error) => {
      if (error !== "cancel" && error !== "close") {
        ElMessage.error("批量删除失败");
      }
    });
};
</script>

<template>
  <h1>员工管理</h1>

  <!-- 搜索栏 -->
  <div class="container">
    <el-form :inline="true" :model="searchEmp" class="demo-form-inline">
      <el-form-item label="姓名"
        ><!--表单项-->
        <el-input v-model="searchEmp.name" placeholder="请输入员工姓名" />
      </el-form-item>

      <el-form-item label="性别">
        <el-select v-model="searchEmp.gender" placeholder="请选择">
          <el-option label="男" value="1" />
          <el-option label="女" value="2" />
        </el-select>
      </el-form-item>

      <!-- range-separator是分隔日期符 -->
      <el-form-item label="入职时间">
        <el-date-picker
          v-model="searchEmp.date"
          type="daterange"
          range-separator="到"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="YYYY-MM-DD"
        />
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="search">查询</el-button>
        <el-button type="info" @click="clear">清空</el-button>
      </el-form-item>
    </el-form>
  </div>

  <!-- 功能按钮 -->
  <div class="container">
    <el-button type="primary" @click="addEmp">+ 新增员工</el-button>
    <el-button type="danger" @click="deleteByIds">- 批量删除</el-button>
  </div>

  <!-- 员工数据展示表格 -->
  <div class="container">
    <!--绑定复选框的勾选事件-->
    <div class="table-wrap">
      <el-table
        :data="empList"
        border
        style="width: 100%"
        @selection-change="handleSelectionChange"
      >
        <el-table-column
          type="selection"
          width="55"
          align="center"
        /><!-- type="selection"表示复选框列 -->
        <el-table-column prop="name" label="姓名" width="120" align="center" />
        <el-table-column label="性别" width="120" align="center">
          <template #default="scope"
            ><!--#default="scope"表示整行的数据域对象-->
            {{ scope.row.gender == 1 ? "男" : "女" }}
          </template>
        </el-table-column>
        <el-table-column label="头像" width="120" align="center">
          <template #default="scope">
            <img
              v-if="scope.row.image"
              :src="scope.row.image"
              height="30px"
              alt="员工头像"
            />
            <span v-else>{{ scope.row.name.slice(0, 1) }}</span>
          </template>
        </el-table-column>
        <el-table-column
          prop="deptName"
          label="所属部门"
          width="120"
          align="center"
        />
        <el-table-column prop="job" label="职位" width="120" align="center">
          <template #default="scope">
            <span v-if="scope.row.job == 1">班主任</span>
            <span v-else-if="scope.row.job == 2">讲师</span>
            <span v-else-if="scope.row.job == 3">学工主管</span>
            <span v-else-if="scope.row.job == 4">教研主管</span>
            <span v-else-if="scope.row.job == 5">咨询师</span>
            <span v-else>其他</span>
          </template>
        </el-table-column>
        <el-table-column
          prop="entryDate"
          label="入职日期"
          width="180"
          align="center"
        />
        <el-table-column
          prop="updateTime"
          label="最后操作时间"
          width="200"
          align="center"
        />
        <el-table-column label="操作" align="center">
          <template #default="scope">
            <el-button type="primary" size="small" @click="edit(scope.row.id)"
              ><el-icon><EditPen /></el-icon> 编辑</el-button
            >
            <el-button
              type="danger"
              size="small"
              @click="deleteById(scope.row.id)"
              ><el-icon><Delete /></el-icon> 删除</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>

  <!-- 分页条 -->
  <div class="container">
    <el-pagination
      v-model:current-page="currentPage"
      v-model:page-size="pageSize"
      :page-sizes="[5, 10, 20, 30, 50, 75, 100]"
      :background="background"
      layout="total, sizes, prev, pager, next, jumper"
      :total="total"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
  </div>

  <!-- 新增员工/修改员工的对话框 -->
  <!--双向绑定到dialogVisible，通过addEmp的新增员工按钮实现boolean的变化以控制弹窗的显示和隐藏-->
  <el-dialog v-model="dialogVisible" :title="dialogTitle">
    <el-form
      :model="employee"
      :rules="employeeRules"
      ref="empFormRef"
      label-width="80px"
      class="employee-dialog"
    >
      <!-- 基本信息 -->
      <!-- 第一行 -->
      <!--layout布局，24分栏，col的span表示占据的列数，这里的12即为本行的均分-->
      <el-row :gutter="20"
        ><!--gutter为列间距-->
        <el-col :span="12"
          ><!--绑定校验规则，prop与rules属性同名-->
          <el-form-item label="用户名" prop="username">
            <el-input
              v-model="employee.username"
              placeholder="请输入员工用户名，2-20个字"
            ></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="姓名" prop="name">
            <el-input
              v-model="employee.name"
              placeholder="请输入员工姓名，2-10个字"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 第二行 -->
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="性别" prop="gender">
            <el-select
              v-model="employee.gender"
              placeholder="请选择性别"
              style="width: 100%"
            >
              <el-option
                v-for="g in genders"
                :key="g.value"
                :label="g.name"
                :value="g.value"
              ></el-option>
            </el-select>
            <!--key仅作为唯一标识符-->
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="手机号" prop="phone">
            <el-input
              v-model="employee.phone"
              placeholder="请输入员工手机号"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 第三行 -->
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="职位">
            <el-select
              v-model="employee.job"
              placeholder="请选择职位"
              style="width: 100%"
            >
              <el-option
                v-for="j in jobs"
                :key="j.value"
                :label="j.name"
                :value="j.value"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="薪资">
            <el-input
              v-model="employee.salary"
              placeholder="请输入员工薪资"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 第四行 -->
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="所属部门">
            <el-select
              v-model="employee.deptId"
              placeholder="请选择部门"
              style="width: 100%"
            >
              <el-option
                v-for="d in depts"
                :key="d.id"
                :label="d.name"
                :value="d.id"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="入职日期">
            <el-date-picker
              v-model="employee.entryDate"
              type="date"
              style="width: 100%"
              placeholder="选择日期"
              format="YYYY-MM-DD"
              value-format="YYYY-MM-DD"
            ></el-date-picker>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 工作经历 -->
      <!-- 第五行 -->
      <el-row :gutter="10">
        <el-col :span="24">
          <el-form-item label="工作经历">
            <el-button type="success" size="small" @click="addExprItem"
              >+ 添加工作经历</el-button
            >
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 第六行 ...  工作经历 -->
      <!--一个工作经历对象循环渲染出工作经历列表,并将输入的数据绑定到对应数据模型中-->
      <!--即一个对象的一个元素渲染出一列，多个对象则多行-->
      <el-row
        :gutter="3"
        v-for="(expr, index) in employee.exprList"
        :key="index"
      >
        <el-col :span="10">
          <el-form-item size="small" label="时间" label-width="80px">
            <el-date-picker
              type="daterange"
              v-model="expr.exprDate"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              format="YYYY-MM-DD"
              value-format="YYYY-MM-DD"
            ></el-date-picker>
          </el-form-item>
        </el-col>

        <el-col :span="6">
          <el-form-item size="small" label="公司" label-width="60px">
            <el-input
              placeholder="请输入公司名称"
              v-model="expr.company"
            ></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="6">
          <el-form-item size="small" label="职位" label-width="60px">
            <el-input placeholder="请输入职位" v-model="expr.job"></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="2">
          <el-form-item size="small" label-width="0px">
            <el-button type="danger" @click="delExprItem(index)"
              >- 删除</el-button
            > </el-form-item
          ><!--通过传递索引index给函数判断删除第几行-->
        </el-col>
      </el-row>
    </el-form>

    <!-- 底部按钮 -->
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="save">保存</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<style scoped>
.container {
  margin: 10px 0px;
}

.table-wrap {
  width: 100%;
  overflow-x: auto;
}

.table-wrap :deep(.el-table) {
  min-width: 900px;
}

@media (max-width: 700px) {
  .demo-form-inline :deep(.el-form-item) {
    margin-right: 10px;
  }

  .employee-dialog :deep(.el-col) {
    max-width: 100%;
    flex: 0 0 100%;
  }
}
</style>

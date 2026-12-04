<script setup>
import { ref, onMounted } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import { deleteDepartment, getDepartments, saveDepartment } from "@/data/store";
import { departmentRules } from "@/utils/validation";

const deptList = ref([]);
const dialogFormVisible = ref(false);
const formTitle = ref("");
const dept = ref({ name: "" });
const deptFormRef = ref();

const search = () => {
  deptList.value = getDepartments();
};

onMounted(search);

const addDept = () => {
  dialogFormVisible.value = true;
  formTitle.value = "新增部门";
  dept.value = { name: "" };
  deptFormRef.value?.resetFields();
};

const save = async () => {
  if (!deptFormRef.value) return;
  try {
    await deptFormRef.value.validate();
    saveDepartment(dept.value);
    ElMessage.success("操作成功");
    dialogFormVisible.value = false;
    search();
  } catch (error) {
    if (error instanceof Error) ElMessage.error(error.message);
  }
};

const edit = (id) => {
  formTitle.value = "修改部门";
  deptFormRef.value?.resetFields();
  const department = getDepartments().find((item) => item.id === id);
  if (!department) {
    ElMessage.error("找不到该部门，请刷新后重试");
    return;
  }
  dialogFormVisible.value = true;
  dept.value = { ...department };
};

const delById = (id) => {
  ElMessageBox.confirm("您确认删除该部门吗?", "提示", {
    confirmButtonText: "确认",
    cancelButtonText: "取消",
    type: "warning",
  })
    .then(() => {
      deleteDepartment(id);
      ElMessage.success("删除成功");
      search();
    })
    .catch((error) => {
      if (error === "cancel" || error === "close") {
        ElMessage.info("您已取消删除");
      } else {
        ElMessage.error("删除部门失败");
      }
    });
};
</script>

<template>
  <h1>部门管理</h1>
  <div class="container">
    <el-button type="primary" @click="addDept"> + 新增部门</el-button>
  </div>

  <div class="table-wrap">
    <el-table :data="deptList" border style="width: 100%">
      <el-table-column type="index" label="序号" width="100" align="center" />
      <el-table-column
        prop="name"
        label="部门名称"
        width="300"
        align="center"
      />
      <el-table-column
        prop="updateTime"
        label="最后操作时间"
        width="350"
        align="center"
      />
      <el-table-column label="操作" align="center">
        <template #default="scope">
          <el-button type="primary" size="small" @click="edit(scope.row.id)">
            <el-icon><EditPen /></el-icon> 编辑
          </el-button>
          <el-button type="danger" size="small" @click="delById(scope.row.id)">
            <el-icon><Delete /></el-icon> 删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>

  <el-dialog v-model="dialogFormVisible" :title="formTitle" width="500">
    <el-form ref="deptFormRef" :model="dept" :rules="departmentRules">
      <el-form-item label="部门名称" label-width="80px" prop="name">
        <el-input v-model="dept.name" />
      </el-form-item>
    </el-form>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="save">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style scoped>
.container {
  margin: 15px 0px;
}

.table-wrap {
  width: 100%;
  overflow-x: auto;
}

.table-wrap :deep(.el-table) {
  min-width: 760px;
}
</style>

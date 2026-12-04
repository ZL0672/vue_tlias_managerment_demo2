<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";

const isMobile = ref(false);
const mediaQuery = window.matchMedia("(max-width: 720px)");
const updateLayout = (event) => {
  isMobile.value = event.matches;
};

onMounted(() => {
  updateLayout(mediaQuery);
  mediaQuery.addEventListener("change", updateLayout);
});

onBeforeUnmount(() => {
  mediaQuery.removeEventListener("change", updateLayout);
});
</script>

<template>
  <el-container class="app-layout" direction="vertical">
    <el-header class="header">
      <span class="title">Tlias智能学习辅助系统</span>
    </el-header>

    <el-container class="page-body">
      <el-aside class="aside">
        <el-menu
          class="side-menu"
          :mode="isMobile ? 'horizontal' : 'vertical'"
          router
          :default-active="$route.path"
        >
          <el-menu-item index="/index">
            <el-icon><Promotion /></el-icon>
            首页
          </el-menu-item>

          <el-sub-menu index="/system">
            <template #title>
              <el-icon><Tools /></el-icon>
              系统信息管理
            </template>
            <el-menu-item index="/dept">
              <el-icon><HelpFilled /></el-icon>
              部门管理
            </el-menu-item>
            <el-menu-item index="/emp">
              <el-icon><Avatar /></el-icon>
              员工管理
            </el-menu-item>
          </el-sub-menu>

          <el-sub-menu index="/report">
            <template #title>
              <el-icon><Histogram /></el-icon>
              数据统计管理
            </template>
            <el-menu-item index="/empReport">
              <el-icon><InfoFilled /></el-icon>
              员工信息统计
            </el-menu-item>
          </el-sub-menu>
        </el-menu>
      </el-aside>

      <el-main class="main-content">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<style scoped>
.app-layout {
  display: flex;
  min-height: 100vh;
  flex-direction: column;
}

.header {
  display: flex;
  height: 70px;
  flex: 0 0 70px;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  background-image: linear-gradient(
    to right,
    #00547d,
    #007fa4,
    #00aaa0,
    #00d072,
    #a8eb12
  );
}

.title {
  color: white;
  font-family: KaiTi, "楷体", serif;
  font-size: clamp(22px, 3.2vw, 40px);
  font-weight: 700;
}

.header-note {
  color: rgba(255, 255, 255, 0.92);
  font-size: 0.85rem;
}

.page-body {
  display: flex;
  min-height: 0;
  flex: 1;
}

.aside {
  width: 220px;
  flex: 0 0 220px;
  border-right: 1px solid #ccc;
  background: #fff;
}

.side-menu {
  border-right: 0;
}

.main-content {
  min-width: 0;
  flex: 1;
  padding: 24px;
  overflow-x: hidden;
  background: #f7f8fa;
}

@media (max-width: 720px) {
  .header {
    height: auto;
    min-height: 64px;
    flex-basis: auto;
    gap: 12px;
    padding: 10px 16px;
  }

  .header-note {
    max-width: 140px;
    text-align: right;
  }

  .page-body {
    flex-direction: column;
  }

  .aside {
    width: 100%;
    flex-basis: auto;
    border-right: 0;
    border-bottom: 1px solid #ccc;
  }

  .side-menu {
    display: flex;
    flex-wrap: wrap;
  }

  .main-content {
    padding: 16px 12px;
  }
}
</style>

import { createRouter, createWebHashHistory } from "vue-router";
import IndexView from "@/views/index/index.vue";
import DeptView from "@/views/dept/index.vue";
import EmpView from "@/views/emp/index.vue";
import EmpReportView from "@/views/report/emp.vue";
import LayoutView from "@/views/layout/index.vue";

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      component: LayoutView,
      redirect: "/index",
      children: [
        { path: "index", name: "index", component: IndexView },
        { path: "dept", name: "dept", component: DeptView },
        { path: "emp", name: "emp", component: EmpView },
        { path: "empReport", name: "empReport", component: EmpReportView },
      ],
    },
    { path: "/:pathMatch(.*)*", redirect: "/index" },
  ],
});

export default router;

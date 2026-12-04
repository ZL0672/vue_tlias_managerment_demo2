//项目入口
import { createApp } from "vue";
import App from "./App.vue"; //根组件
import router from "./router"; //路由配置文件
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
import zhCn from "element-plus/es/locale/lang/zh-cn";
import * as ElementPlusIconsVue from "@element-plus/icons-vue";

import "./assets/main.css";

const app = createApp(App); //创建应用实例，且传入了App组件作为根组件，也就是APP.vue组件

app.use(router); //使用路由
app.use(ElementPlus, { locale: zhCn }); //使用ElementPlus组件库，并设置语言为中文

//循环使用app.component()方法将每个图标组件注册为全局组件，这样在整个应用中都可以使用这些图标组件。
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component);
}

app.mount("#app"); //挂载到index.html的id为app的div上

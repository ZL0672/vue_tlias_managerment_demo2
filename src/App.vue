<!-- 定义js，控制模版部分的数据和行为 -->
<script setup></script>

<!-- 模板部分，控制的是页面的结构 html-->
<template>
  <!-- 动态路由组件，根据路由规则的匹配，在页面上动态渲染不同的组件，适用于登录 -->
  <router-view></router-view>
</template>

<!-- 样式部分，控制的是页面的外观 css-->
<style scoped></style>

<!-- index.html 提供挂载容器
        ↓ 加载
src/main.js 创建并启动 Vue 应用
        ↓ 把 App.vue 设为根组件
App.vue 决定应用显示什么
        ↓
<router-view> 根据当前路由显示对应页面 -->

# Tlias 智能学习辅助系统（纯前端课程设计）

Vue 3 + Element Plus + ECharts 构建的响应式管理网站。项目使用本地演示数据，不需要后端服务；数据保存在当前浏览器的 `localStorage` 中。

## 本地运行

```sh
npm ci
npm run dev
```

## 构建与检查

```sh
npm run lint
npm run build
npm run preview
```

## 功能

- 首页概览、背景音乐播放/暂停
- 部门与员工数据的查询、新增、编辑和删除
- 员工条件筛选、分页、批量删除
- 基于本地员工数据的 ECharts 统计图表
- 移动端响应式 Flex 页面框架

## GitHub Pages

将项目推送到 GitHub 仓库并启用 Actions。`.github/workflows/deploy.yml` 会在推送到 `main` 或手动触发时构建并发布。Vite 会根据 Actions 的 `GITHUB_REPOSITORY` 自动使用仓库子路径；Vue Router 使用 hash 路由，支持静态托管和直接刷新。

部署地址：https://zl0672.github.io/vue_tlias_managerment_demo2/

背景音乐文件位于 `public/audio/二十二(伴奏).mp3`。将网站公开发布前，请确认该音频允许公开传播；如无相应许可，请换用可公开使用的音乐文件。

完整课程设计说明见 [课程设计报告.md](./课程设计报告.md)。

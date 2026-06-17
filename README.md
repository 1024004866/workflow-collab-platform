# 流程协作管理平台

一个基于 React + TypeScript 的中后台流程协作平台 Demo，面向企业采购、请假、报销等审批场景，包含审批任务、流程配置表单、数据看板等核心页面。项目主要用于练习 React 工程化、状态管理、表单校验、路由组织和 Ant Design 中后台页面开发。

## 技术栈

- React 19 + TypeScript
- Vite
- Ant Design
- React Router
- Zustand
- Redux Toolkit
- React Context API
- localStorage 数据持久化

## 功能模块

### 审批任务中心

- 新增、编辑、删除审批任务
- 切换任务处理状态
- 统计已处理任务数量
- 支持 Zustand、Context API、Redux Toolkit 三种状态管理方案切换
- 使用 localStorage 模拟前端数据持久化

### 流程配置表单

- 基于 Ant Design Form 实现流程基础信息配置
- 支持流程名称、申请人信息、流程类型、优先级、审批节点、有效期等字段
- 封装手机号、流程名称、必填项等校验规则
- 模拟企业审批流程配置提交

### 数据看板

- 展示本周审批任务、平均审批耗时、审批通过率等指标
- 使用进度条和表格展示节点效率与流程状态
- 模拟管理端流程效率分析场景

## 本地运行

```bash
npm install
npm run dev
```

构建生产版本：

```bash
npm run build
```

预览生产构建：

```bash
npm run preview
```

## 项目亮点

- 使用 TypeScript 定义表单数据、任务数据和状态管理类型，减少运行时字段错误。
- 使用 Zustand、Context API 和 Redux Toolkit 实现同一业务场景下的状态管理方案对比。
- 使用 Ant Design 快速搭建中后台页面，覆盖任务列表、表单校验、统计卡片、表格等常见业务组件。
- 使用 React Router 组织多页面结构，为后续扩展权限路由、动态菜单和懒加载预留基础。
- 使用 localStorage 模拟接口数据持久化，便于在没有后端服务的情况下完成前端业务闭环。

## 面试可讲点

- 为什么中后台项目适合使用 Ant Design。
- Zustand、Context API 和 Redux Toolkit 的差异。
- 表单校验如何封装，如何处理复杂业务字段。
- 前端没有真实后端时，如何使用 Mock / localStorage 完成开发闭环。
- 后续如何扩展成权限路由、Axios 请求封装、流程设计器和 ECharts 看板。

## 说明

本项目为前端学习与作品集项目，适合用于展示 React 中后台开发基础能力。后端接口目前使用前端本地数据模拟，后续可接入真实接口、权限系统和流程设计器。

# Qiankun 微前端项目

这是一个基于 Qiankun 的微前端演示项目，包含一个基于 jQuery 的传统 Web 应用作为主应用，和一个基于 React 和 Rsbuild 的现代应用作为子应用。

## 项目结构

```
qiankun/
├── jQuery/          # jQuery 主应用 (运行在 3000 端口)
│   ├── index.html
│   ├── js/
│   │   └── main.js
│   ├── server.js
│   └── package.json
└── React/          # React 子应用 (运行在 3001 端口)
    ├── src/
    │   ├── index.tsx
    │   ├── App.tsx
    │   ├── App.css
    │   └── index.css
    ├── public/
    │   └── index.html
    ├── rsbuild.config.ts
    ├── tsconfig.json
    └── package.json
```

## 运行项目

### 1. 安装依赖

首先，为两个项目安装依赖：

```bash
# 安装 jQuery 主应用依赖
cd jQuery
npm install

# 安装 React 子应用依赖
cd ../React
npm install
```

### 2. 启动应用

需要同时启动两个应用：

```bash
# 启动 jQuery 主应用 (在第一个终端)
cd jQuery
npm start

# 启动 React 子应用 (在第二个终端)
cd React
npm run dev
```

### 3. 访问应用

在浏览器中访问 `http://localhost:3000`，你将看到 jQuery 主应用。点击 "React 子应用" 标签页，可以加载并查看 React 子应用。

## 功能特性

### 主应用 (jQuery)
- 传统的 jQuery Web 应用
- 集成 Qiankun 微前端框架
- 提供标签页切换功能
- 与子应用进行通信

### 子应用 (React)
- 基于 React 18 和 TypeScript
- 使用 Rsbuild 作为构建工具
- 支持独立运行和微前端环境
- 与主应用进行双向通信

### 通信机制
- 主应用可以通过 `qiankun.setGlobalState()` 向子应用发送数据
- 子应用可以通过 `qiankun.onGlobalStateChange()` 监听状态变化
- 子应用也可以通过 `qiankun.setGlobalState()` 向主应用发送消息

## 技术栈

### 主应用
- jQuery 3.6.0
- Qiankun 2.10.16
- Node.js (用于简单的 HTTP 服务器)

### 子应用
- React 18
- TypeScript
- Rsbuild
- Qiankun 2.10.16 (简化实现)

## 实现说明

由于跨域限制，本示例使用了一个简化的 Qiankun 实现，通过 iframe 方式加载子应用。在实际生产环境中，建议使用完整的 Qiankun 库以获得更好的微前端体验。

## 注意事项

1. 确保两个应用同时运行，否则无法正常加载子应用
2. 主应用运行在 3000 端口，子应用运行在 3001 端口
3. 如果遇到跨域问题，检查 Rsbuild 配置中的 CORS 设置
4. 在生产环境中，需要配置适当的资源路径和 CORS 策略
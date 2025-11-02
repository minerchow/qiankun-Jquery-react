import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

export default defineConfig({
  plugins: [pluginReact()],
  server: {
    port: 3001,
    // 配置开发服务器允许跨域
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
    // 配置历史模式路由支持
    historyApiFallback: true,
  },
  output: {
    // 配置微前端相关的输出
    assetPrefix: '//localhost:3001',
    // 确保资源路径正确
    publicPath: '//localhost:3001/',
    // 配置输出格式，确保兼容性
    polyfill: 'entry',
  },
  source: {
    // 配置入口文件
    entry: {
      index: './src/index.tsx',
    },
    // 配置别名
    alias: {
      '@': './src',
    },
  },
  html: {
    // 禁用默认的HTML生成，因为我们将作为微应用运行
    template: './public/index.html',
  },
  // 配置开发环境下的跨域
  dev: {
    client: {
      overlay: false,
    },
  },
  // 配置模块解析
  resolve: {
    // 确保模块解析正确
    extensions: ['.ts', '.tsx', '.js', '.jsx', '.json'],
  },
  // 配置构建优化
  performance: {
    // 移除console.log
    removeConsole: false,
  },
  // 添加对微前端的支持
  tools: {
    devServer: {
      // 配置开发服务器支持路由
      historyApiFallback: {
        index: '/index.html',
        rewrites: [
          { from: /^\/page1/, to: '/index.html' },
          { from: /^\/page2/, to: '/index.html' },
        ],
      },
    },
  },
});
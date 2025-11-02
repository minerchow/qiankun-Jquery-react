import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';
import { getBasenameByPath } from './routeConfig';

// 监听来自父应用的消息
window.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'QIANKUN_ENV' && event.data.data) {
    console.log('接收到Qiankun环境信息:', event.data.data);
    // 设置全局变量
    (window as any).__POWERED_BY_QIANKUN__ = event.data.data.__POWERED_BY_QIANKUN__;
    (window as any).props = event.data.data.props;
    
    // 如果应用已经渲染，重新渲染以更新状态
    if ((window as any).__REACT_ROOT__) {
      (window as any).__REACT_ROOT__.render(
        <BrowserRouter basename={event.data.data.props?.basename || '/'}>
          <App {...event.data.data.props} />
        </BrowserRouter>
      );
    }
  }
});

// 微应用生命周期函数
let root: ReactDOM.Root | null = null;

export async function bootstrap() {
  console.log('React子应用 bootstrap');
}

export async function mount(props: any) {
  console.log('React子应用 mount', props);
  const { container } = props;
  const dom = container ? container.querySelector('#root') : document.querySelector('#root');
  
  if (!dom) {
    console.error('找不到根节点');
    return;
  }
  
  root = ReactDOM.createRoot(dom);
  // 保存root引用，以便后续更新
  (window as any).__REACT_ROOT__ = root;
  
  // 获取当前路径，决定basename
  const pathname = window.location.pathname;
  let basename = '/';
  
  // 如果是微应用环境，根据路径设置basename
  if ((window as any).__POWERED_BY_QIANKUN__) {
    basename = getBasenameByPath(pathname);
  }
  
  root.render(
    <BrowserRouter basename={basename}>
      <App {...props} />
    </BrowserRouter>
  );
}

export async function unmount(props: any) {
  console.log('React子应用 unmount', props);
  if (root) {
    root.unmount();
    root = null;
    (window as any).__REACT_ROOT__ = null;
  }
}

// 独立运行时
if (!(window as any).__POWERED_BY_QIANKUN__) {
  const root = ReactDOM.createRoot(document.getElementById('root')!);
  (window as any).__REACT_ROOT__ = root;
  root.render(
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}
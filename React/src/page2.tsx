import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

// 定义全局状态类型
interface GlobalState {
  user?: {
    name: string;
    role: string;
  };
  theme?: string;
  from?: string;
  message?: string;
  timestamp?: number;
}

// 扩展Window接口
declare global {
  interface Window {
    __POWERED_BY_QIANKUN__?: boolean;
    __QIANKUN_GLOBAL_STATE__?: GlobalState;
    props?: any;
  }
}

// Page2组件
function Page2() {
  const location = useLocation();
  const [message, setMessage] = useState('');
  const [globalState, setGlobalState] = useState<any>({});
  
  useEffect(() => {
    // 获取从父应用传递的状态
    if (window.__POWERED_BY_QIANKUN__ && window.__QIANKUN_GLOBAL_STATE__) {
      setGlobalState(window.__QIANKUN_GLOBAL_STATE__);
    }
    
    // 监听来自父应用的消息
    const handleMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === 'QIANKUN_GLOBAL_STATE_CHANGE' && event.data.data) {
        console.log('Page2监听到状态变化:', event.data.data);
        setGlobalState(event.data.data);
        window.__QIANKUN_GLOBAL_STATE__ = event.data.data;
      }
    };
    
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);
  
  const sendMessageToParent = () => {
    if (window.__POWERED_BY_QIANKUN__) {
      // 使用postMessage向父应用发送消息
      window.parent.postMessage({
        type: 'QIANKUN_SET_GLOBAL_STATE',
        data: {
          from: 'react-app-page2',
          message: `来自React子应用Page2的消息: ${new Date().toLocaleTimeString()}`,
          timestamp: Date.now()
        }
      }, '*');
      setMessage('消息已发送到父应用');
    } else {
      setMessage('当前不在qiankun环境中运行');
    }
  };
  
  return (
    <div className="page">
      <h2>React子应用 - Page2</h2>
      <p>当前路径: {location.pathname}</p>
      
      <div className="card">
        <h3>从父应用接收的数据</h3>
        <pre>{JSON.stringify(globalState, null, 2)}</pre>
      </div>
      
      <div className="card">
        <h3>向父应用发送消息</h3>
        <button onClick={sendMessageToParent} className="button">
          发送消息到父应用
        </button>
        {message && <p className="message">{message}</p>}
      </div>
      
      <div className="navigation">
        <Link to="/page1">跳转到Page1</Link>
      </div>
    </div>
  );
}

export default Page2;
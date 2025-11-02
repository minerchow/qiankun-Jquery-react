import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Page1 from './page1';
import Page2 from './page2';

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

interface AppProps {
  mainAppData?: {
    name: string;
    version: string;
  };
}

function App(props: AppProps) {
  const [message, setMessage] = useState('');
  const [globalState, setGlobalState] = useState<any>({});

  useEffect(() => {
    // 如果是在qiankun环境中运行
    if (window.__POWERED_BY_QIANKUN__) {
      // 初始化全局状态
      if (window.__QIANKUN_GLOBAL_STATE__) {
        setGlobalState(window.__QIANKUN_GLOBAL_STATE__);
      }

      // 监听来自父应用的消息
      const handleMessage = (event: MessageEvent) => {
        if (event.data && event.data.type === 'QIANKUN_GLOBAL_STATE_CHANGE' && event.data.data) {
          console.log('React子应用监听到状态变化:', event.data.data);
          setGlobalState(event.data.data);
          window.__QIANKUN_GLOBAL_STATE__ = event.data.data;
        }
      };

      window.addEventListener('message', handleMessage);
      
      return () => {
        window.removeEventListener('message', handleMessage);
      };
    }
  }, []);

  const sendMessage = () => {
    if (window.__POWERED_BY_QIANKUN__) {
      // 使用postMessage向父应用发送消息
      window.parent.postMessage({
        type: 'QIANKUN_SET_GLOBAL_STATE',
        data: {
          from: 'react-app',
          message: `来自React子应用的消息: ${new Date().toLocaleTimeString()}`,
          timestamp: Date.now()
        }
      }, '*');
      
      setMessage('消息已发送到主应用');
    } else {
      setMessage('当前不在qiankun环境中运行');
    }
  };

  return (
      <div className="app">
        <header className="app-header">
          <h1>React 子应用</h1>
          <p>这是一个基于React和Rsbuild的微前端子应用</p>
        </header>
        
        <nav className="app-nav">
          <Link to="/page1">Page1</Link>
          <Link to="/page2">Page2</Link>
        </nav>
        
        <main className="app-main">
          <Routes>
            <Route path="/" element={
              <div>
                <section className="card">
                  <h2>子应用信息</h2>
                  <p>当前运行环境: {window.__POWERED_BY_QIANKUN__ ? 'Qiankun微前端' : '独立运行'}</p>
                  <p>构建工具: Rsbuild</p>
                  <p>框架: React 18</p>
                  {props.mainAppData && (
                    <div>
                      <p>主应用名称: {props.mainAppData.name}</p>
                      <p>主应用版本: {props.mainAppData.version}</p>
                    </div>
                  )}
                </section>

                <section className="card">
                  <h2>与主应用通信</h2>
                  <div className="communication">
                    <button onClick={sendMessage} className="button">
                      发送消息到主应用
                    </button>
                    {message && <p className="message">{message}</p>}
                  </div>
                </section>

                <section className="card">
                  <h2>接收到的全局状态</h2>
                  <pre className="state-display">
                    {JSON.stringify(globalState, null, 2)}
                  </pre>
                </section>
              </div>
            } />
            <Route path="/page1" element={<Page1 />} />
            <Route path="/page2" element={<Page2 />} />
          </Routes>
        </main>
      </div>
  );
}

export default App;
// 本地Qiankun模拟实现
(function() {
    // 模拟Qiankun API
    window.qiankun = {
        // 注册微应用
        registerMicroApps: function(apps) {
            console.log('注册微应用:', apps);
            window.qiankunApps = apps;
        },
        
        // 启动Qiankun
        start: function(options) {
            console.log('启动Qiankun:', options);
            
            // 查找当前路由匹配的微应用
            const currentPath = window.location.pathname;
            const matchedApp = window.qiankunApps.find(app => currentPath.includes(app.activeRule));
            
            if (matchedApp) {
                console.log('加载微应用:', matchedApp.name);
                this.loadMicroApp(matchedApp);
            }
        },
        
        // 加载单个微应用
        loadMicroApp: function(app) {
            const container = document.querySelector(app.container);
            if (!container) {
                console.error('找不到容器:', app.container);
                return;
            }
            
            // 创建iframe来加载微应用
            const iframe = document.createElement('iframe');
            iframe.src = app.entry;
            iframe.style.width = '100%';
            iframe.style.height = '500px';
            iframe.style.border = 'none';
            
            // 清空容器并添加iframe
            container.innerHTML = '';
            container.appendChild(iframe);
            
            // 设置全局变量，让子应用知道它在Qiankun环境中运行
            iframe.onload = function() {
                try {
                    // 使用postMessage API发送Qiankun环境信息
                    iframe.contentWindow.postMessage({
                        type: 'QIANKUN_ENV',
                        data: {
                            __POWERED_BY_QIANKUN__: true,
                            props: app.props || {}
                        }
                    }, '*');
                    
                    // 发送当前全局状态
                    iframe.contentWindow.postMessage({
                        type: 'QIANKUN_GLOBAL_STATE_CHANGE',
                        data: window.qiankun.globalState.state
                    }, '*');
                    
                    console.log('已发送Qiankun环境信息和全局状态');
                } catch (e) {
                    console.error('发送Qiankun环境信息失败:', e);
                }
            };
            
            // 监听iframe加载错误
            iframe.onerror = function() {
                console.error('加载微应用失败:', app.entry);
                container.innerHTML = `<div style="padding: 20px; color: red;">加载微应用失败: ${app.entry}</div>`;
            };
        },
        
        // 全局状态管理
        globalState: {
            state: {},
            listeners: []
        },
        
        // 设置全局状态
        setGlobalState: function(state) {
            const prevState = {...this.globalState.state};
            this.globalState.state = {...this.globalState.state, ...state};
            
            // 通知所有监听器
            this.globalState.listeners.forEach(listener => {
                listener(this.globalState.state, prevState);
            });
            
            // 通知所有iframe中的子应用
            const iframes = document.querySelectorAll('iframe');
            iframes.forEach(iframe => {
                try {
                    iframe.contentWindow.postMessage({
                        type: 'QIANKUN_GLOBAL_STATE_CHANGE',
                        data: this.globalState.state
                    }, '*');
                } catch (e) {
                    console.error('向子应用发送状态更新失败:', e);
                }
            });
        },
        
        // 监听全局状态变化
        onGlobalStateChange: function(listener) {
            this.globalState.listeners.push(listener);
            
            // 立即调用一次，获取当前状态
            listener(this.globalState.state, {});
        },
        
        // 错误处理
        addErrorHandler: function(handler) {
            window.qiankunErrorHandler = handler;
        }
    };
    
    // 监听来自子应用的消息
    window.addEventListener('message', function(event) {
        if (event.data && event.data.type === 'QIANKUN_SET_GLOBAL_STATE') {
            console.log('收到子应用的状态更新请求:', event.data.data);
            window.qiankun.setGlobalState(event.data.data);
        }
    });
})();
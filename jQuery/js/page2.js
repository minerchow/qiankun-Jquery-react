// 等待Qiankun加载完成
function waitForQiankun(callback) {
    if (typeof window.qiankun !== 'undefined') {
        callback();
    } else {
        setTimeout(() => waitForQiankun(callback), 100);
    }
}

$(document).ready(function() {
    // 发送消息到Page2
    $('#send-to-page2').on('click', function() {
        const message = $('#message-to-page2').val();
        if (message) {
            sendToReactAppPage2(message);
            $('#message-to-page2').val('');
        }
    });
    
    // 启动初始化
    waitForQiankun(() => {
        // 注册微应用
        registerMicroApps();
        
        // 设置全局状态监听
        setupGlobalStateListener();
        
        // 加载React子应用Page2
        loadReactAppPage2();
    });
});

// 注册微应用
function registerMicroApps() {
    window.qiankun.registerMicroApps([
        {
            name: 'react-app-page2',
            entry: '//localhost:3001/page2',
            container: '#react-app-container-page2',
            activeRule: '/page2',
            props: {
                // 传递给子应用的数据
                mainAppData: {
                    name: 'jQuery主应用',
                    version: '1.0.0',
                    page: 'page2'
                }
            }
        }
    ]);
    
    // 添加错误处理
    window.qiankun.addErrorHandler((error) => {
        console.error('微应用加载错误:', error);
        const container2 = document.querySelector('#react-app-container-page2');
        
        if (container2 && error.message.includes('page2')) {
            container2.innerHTML = `<div style="color: red; padding: 20px;">加载子应用Page2失败: ${error.message}</div>`;
        }
    });
}

// 加载React子应用Page2
function loadReactAppPage2() {
    console.log('正在加载React子应用Page2...');
    
    // 查找Page2微应用
    const reactApp = window.qiankunApps.find(app => app.name === 'react-app-page2');
    if (reactApp) {
        console.log('加载React微应用Page2:', reactApp.name);
        window.qiankun.loadMicroApp(reactApp);
        
        // 设置初始状态
        window.qiankun.setGlobalState({
            from: 'main-app-page2',
            message: '欢迎来到页面2',
            timestamp: Date.now()
        });
    } else {
        console.error('找不到React微应用Page2');
    }
}

// 主应用与子应用Page2通信
function sendToReactAppPage2(message) {
    window.qiankun.setGlobalState({
        from: 'main-app-page2',
        message: message,
        timestamp: Date.now()
    });
}

// 设置全局状态监听
function setupGlobalStateListener() {
    // 监听全局状态变化
    window.qiankun.onGlobalStateChange((state, prev) => {
        console.log('主应用监听到状态变化:', state, prev);
        
        // 处理来自React子应用Page2的消息
        if (state.from === 'react-app-page2' && state.message) {
            console.log('收到来自React子应用Page2的消息:', state.message);
            $('#message-from-page2').text(`收到消息: ${state.message} (${new Date().toLocaleTimeString()})`);
        }
    });
}
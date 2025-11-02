// 等待Qiankun加载完成
function waitForQiankun(callback) {
    if (typeof window.qiankun !== 'undefined') {
        callback();
    } else {
        setTimeout(() => waitForQiankun(callback), 100);
    }
}

$(document).ready(function() {
    // 发送消息到Page1
    $('#send-to-page1').on('click', function() {
        const message = $('#message-to-page1').val();
        if (message) {
            sendToReactAppPage1(message);
            $('#message-to-page1').val('');
        }
    });
    
    // 启动初始化
    waitForQiankun(() => {
        // 注册微应用
        registerMicroApps();
        
        // 设置全局状态监听
        setupGlobalStateListener();
        
        // 加载React子应用Page1
        loadReactAppPage1();
    });
});

// 注册微应用
function registerMicroApps() {
    window.qiankun.registerMicroApps([
        {
            name: 'react-app-page1',
            entry: '//localhost:3001/page1',
            container: '#react-app-container-page1',
            activeRule: '/page1',
            props: {
                // 传递给子应用的数据
                mainAppData: {
                    name: 'jQuery主应用',
                    version: '1.0.0',
                    page: 'page1'
                }
            }
        }
    ]);
    
    // 添加错误处理
    window.qiankun.addErrorHandler((error) => {
        console.error('微应用加载错误:', error);
        const container1 = document.querySelector('#react-app-container-page1');
        
        if (container1 && error.message.includes('page1')) {
            container1.innerHTML = `<div style="color: red; padding: 20px;">加载子应用Page1失败: ${error.message}</div>`;
        }
    });
}

// 加载React子应用Page1
function loadReactAppPage1() {
    console.log('正在加载React子应用Page1...');
    
    // 查找Page1微应用
    const reactApp = window.qiankunApps.find(app => app.name === 'react-app-page1');
    if (reactApp) {
        console.log('加载React微应用Page1:', reactApp.name);
        window.qiankun.loadMicroApp(reactApp);
        
        // 设置初始状态
        window.qiankun.setGlobalState({
            from: 'main-app-page1',
            message: '欢迎来到页面1',
            timestamp: Date.now()
        });
    } else {
        console.error('找不到React微应用Page1');
    }
}

// 主应用与子应用Page1通信
function sendToReactAppPage1(message) {
    window.qiankun.setGlobalState({
        from: 'main-app-page1',
        message: message,
        timestamp: Date.now()
    });
}

// 设置全局状态监听
function setupGlobalStateListener() {
    // 监听全局状态变化
    window.qiankun.onGlobalStateChange((state, prev) => {
        console.log('主应用监听到状态变化:', state, prev);
        
        // 处理来自React子应用Page1的消息
        if (state.from === 'react-app-page1' && state.message) {
            console.log('收到来自React子应用Page1的消息:', state.message);
            $('#message-from-page1').text(`收到消息: ${state.message} (${new Date().toLocaleTimeString()})`);
        }
    });
}
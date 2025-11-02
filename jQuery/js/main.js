// 等待Qiankun加载完成
function waitForQiankun(callback) {
    if (typeof window.qiankun !== 'undefined') {
        callback();
    } else {
        setTimeout(() => waitForQiankun(callback), 100);
    }
}

$(document).ready(function() {
    // 标签页切换功能
    $('.tab-link').on('click', function(e) {
        e.preventDefault();
        
        // 移除所有活动状态
        $('.tab-link').removeClass('active');
        $('.tab-pane').hide();
        
        // 添加当前活动状态
        $(this).addClass('active');
        const tabId = $(this).data('tab');
        $(`#${tabId}`).show();
    });
    
    // 启动初始化
    waitForQiankun(() => {
        // 设置全局变量，供子应用使用
        window.__POWERED_BY_QIANKUN__ = true;
        
        console.log('Qiankun主应用初始化完成');
        console.log('页面1和页面2已分离为独立页面，请通过导航链接访问');
    });
});
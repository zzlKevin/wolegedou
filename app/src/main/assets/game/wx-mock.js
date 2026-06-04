window.wx = {};

wx.env = {
    USER_DATA_PATH: "/wxfile/user_data"
};

// 1. 模拟获取系统信息
wx.getSystemInfoSync = function() {
    return {
        brand: "Android",
        model: "WebView",
        pixelRatio: window.devicePixelRatio,
        screenWidth: window.innerWidth,
        screenHeight: window.innerHeight,
        windowWidth: window.innerWidth,
        windowHeight: window.innerHeight,
        language: navigator.language,
        system: "Android",
        platform: "android",
        SDKVersion: "2.0.0"
    };
};

// 2. 核心：模拟创建 Canvas（Cocos 初始化渲染必需）
let mainCanvas = null;
wx.createCanvas = function() {
    if (!mainCanvas) {
        mainCanvas = document.createElement('canvas');
        mainCanvas.style.width = '100%';
        mainCanvas.style.height = '100%';
        mainCanvas.style.display = 'block';
        document.body.appendChild(mainCanvas);
        
        mainCanvas.width = window.innerWidth * window.devicePixelRatio;
        mainCanvas.height = window.innerHeight * window.devicePixelRatio;
    }
    return mainCanvas;
};

// 3. 核心：模拟创建 Image（Cocos 加载图片资源必需）
wx.createImage = function() {
    return new Image();
};

// 4. 核心：模拟触摸事件（将浏览器事件转发给 Cocos）
function wrapTouch(touch) {
    return {
        identifier: touch.identifier,
        clientX: touch.clientX,
        clientY: touch.clientY,
        pageX: touch.pageX,
        pageY: touch.pageY
    };
}

const touchStartCallbacks = [];
const touchMoveCallbacks = [];
const touchEndCallbacks = [];

wx.onTouchStart = function(callback) { touchStartCallbacks.push(callback); };
wx.offTouchStart = function() {};
wx.onTouchMove = function(callback) { touchMoveCallbacks.push(callback); };
wx.offTouchMove = function() {};
wx.onTouchEnd = function(callback) { touchEndCallbacks.push(callback); };
wx.offTouchEnd = function() {};

document.addEventListener('touchstart', function(e) {
    e.preventDefault(); // 阻止默认滚动等行为
    const touches = Array.from(e.touches).map(wrapTouch);
    const changedTouches = Array.from(e.changedTouches).map(wrapTouch);
    touchStartCallbacks.forEach(cb => cb({touches, changedTouches, timeStamp: e.timeStamp}));
}, {passive: false});

document.addEventListener('touchmove', function(e) {
    e.preventDefault();
    const touches = Array.from(e.touches).map(wrapTouch);
    const changedTouches = Array.from(e.changedTouches).map(wrapTouch);
    touchMoveCallbacks.forEach(cb => cb({touches, changedTouches, timeStamp: e.timeStamp}));
}, {passive: false});

document.addEventListener('touchend', function(e) {
    const touches = Array.from(e.touches).map(wrapTouch);
    const changedTouches = Array.from(e.changedTouches).map(wrapTouch);
    touchEndCallbacks.forEach(cb => cb({touches, changedTouches, timeStamp: e.timeStamp}));
}, false);

// 5. 模拟文件系统（防止 cc.assetManager 初始化报错导致崩溃）
const fsMock = {
    readFileSync: function() { return null; },
    writeFileSync: function() {},
    mkdirSync: function() {},
    accessSync: function() { throw new Error('no such file'); },
    unlinkSync: function() {},
    readdirSync: function() { return []; }
};
wx.getFileSystemManager = function() {
    return fsMock;
};

// 6. 模拟网络等其他 API（静默失败，防止游戏因未捕获异常卡死）
wx.request = function(obj) { if(obj.fail) obj.fail({errMsg: "request:fail"}); };
wx.downloadFile = function(obj) { if(obj.fail) obj.fail({errMsg: "downloadFile:fail"}); };
wx.showToast = function() {};
wx.hideToast = function() {};
wx.showModal = function(obj) { if(obj.fail) obj.fail(); };
wx.showLoading = function() {};
wx.hideLoading = function() {};

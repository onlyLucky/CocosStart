import { _decorator, Component, director, game, sys, log, Game,find} from 'cc';
const { ccclass, property } = _decorator;

/**
 * 游戏主入口
 * 挂载在第一个场景的 Canvas 节点上，或作为常驻节点
 */
@ccclass('Main')
export class Main extends Component {
    /** 单例实例 */
    static instance: Main = null;

    onLoad() {
        // 防止重复创建
        if (Main.instance) {
            this.node.destroy();
            return;
        }

        Main.instance = this;

        // 设置为常驻节点（切换场景时不销毁）
        director.addPersistRootNode(this.node);

        // 全局初始化
        this.initGame();
    }

    start() {
        log('[GameEntry] 游戏主入口启动');
    }

    update(deltaTime: number) {
        
    }

    /**
     * 游戏初始化
     */
    private initGame() {
        // 1. 平台检测
        this.checkPlatform();

        // 2. 加载用户数据
        this.loadUserData();

        // 3. 初始化音频
        // AudioManager.instance.init();

        // 4. 初始化网络
        // NetworkManager.instance.connect();

        // 5. 跳转到主场景（如果不是当前场景）
        // director.loadScene('MainScene');

        this.onBtnTap();
        
    }
    

    /**
     * 平台检测
     */
    private checkPlatform() {
        if (sys.platform === sys.Platform.WECHAT_GAME) {
            log('[GameEntry] 微信平台');
        } else if (sys.platform === sys.Platform.DESKTOP_BROWSER) {
            log('[GameEntry] 桌面浏览器');
        } else if (sys.platform === sys.Platform.ANDROID) {
            log('[GameEntry] Android');
        } else if (sys.platform === sys.Platform.IOS) {
            log('[GameEntry] iOS');
        }
    }

    /**
     * 加载本地存储数据
     */
    private loadUserData() {
        const userData = localStorage.getItem('user_data');
        if (userData) {
            log('[GameEntry] 用户数据:', JSON.parse(userData));
        } else {
            log('[GameEntry] 新用户');
        }
    }

    /**
     * 全局事件监听
     */
    onEnable() {
        game.on(Game.EVENT_HIDE, this.onGameHide, this);
        game.on(Game.EVENT_SHOW, this.onGameShow, this);
    }

    onDisable() {
        game.off(Game.EVENT_HIDE, this.onGameHide, this);
        game.off(Game.EVENT_SHOW, this.onGameShow, this);
    }

    private onGameHide() {
        log('[GameEntry] 游戏进入后台');
        // 暂停音乐、保存数据等
    }

    private onGameShow() {
        log('[GameEntry] 游戏回到前台');
    }

    onBtnTap(){
        const ChangeBtn = find('Canvas/Layout/Change');
        const ReturnBtn = find('Canvas/Layout/Return');
        ChangeBtn.on('click', this.onClickChangeBtn, this);
        ReturnBtn.on('click', this.onClickReturnBtn, this);

    }

    private onClickChangeBtn(){
        log('[GameEntry] 点击了切换按钮');
        director.loadScene('Generator');
    }

    private onClickReturnBtn(){
        log('[GameEntry] 点击了返回按钮');
        director.loadScene('Main');
    }
}


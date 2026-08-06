// AppLifecycle.ts
import { _decorator, Component, game, Game, sys } from 'cc';
const { ccclass } = _decorator;

@ccclass('AppLifecycle')
export class AppLifecycle extends Component {
    onLoad() {
        console.log("[AppLifecycle] onLoad ==============");
        // 游戏显示（从后台切回前台）
        game.on(Game.EVENT_SHOW, this.onGameShow, this);

        // 游戏隐藏（切到后台）
        game.on(Game.EVENT_HIDE, this.onGameHide, this);

        // 游戏即将重启（微信小游戏从后台恢复时可能触发）
        game.on(Game.EVENT_RESTART, this.onGameRestart, this);
    }

    onGameShow() {
        console.log('[AppLifecycle] 游戏回到前台');
        // 恢复游戏逻辑
        // 重新连接 WebSocket
        // 恢复背景音乐
        // 同步服务器时间
    }

    onGameHide() {
        console.log('[AppLifecycle] 游戏进入后台');
        // 保存游戏进度
        // 暂停背景音乐
        // 断开 WebSocket（可选）
    }

    onGameRestart() {
        console.log('[AppLifecycle] 游戏即将重启');
        // 保存关键数据到本地存储
        sys.localStorage.setItem('emergencySave', JSON.stringify(this.getSaveData()));
    }

    getSaveData() {
        return {
            // 游戏进度数据
            score: 0,
            level: 1,
            // 其他重要数据
        };
    }

    onDestroy() {
        game.off(Game.EVENT_SHOW, this.onGameShow, this);
        game.off(Game.EVENT_HIDE, this.onGameHide, this);
        game.off(Game.EVENT_RESTART, this.onGameRestart, this);
    }
}
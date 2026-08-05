import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('SetTimeout')
export class SetTimeout extends Component {
    start() {
        console.log('[SetTimeout] 启动！=========');
        // 延迟执行（只执行一次）
        this.scheduleOnce(() => {
            console.log('1 秒后执行');
        }, 1);  // 单位：秒

        // 重复执行
        this.schedule(() => {
            console.log('每秒执行一次');
        }, 1);  // 间隔 1 秒

        // 带重复次数的定时器
        this.schedule(() => {
            console.log('执行 5 次后自动停止');
        }, 0.5, 4);  // 间隔 0.5 秒，重复 4 次（总共 5 次）

        // ===== 取消所有定时器 =====
        this.scheduleOnce(() => {
            this.unscheduleAllCallbacks();
            console.log('[SetTimeout] 所有定时器已取消！=========');
        }, 5);  // 单位：秒
        
    }

    update(deltaTime: number) {
        
    }
}


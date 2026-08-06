import { _decorator, Component, Node, tween, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('Coroutine')
export class Coroutine extends Component {
    start() {
        console.log('[Coroutine] 启动！=========');
        this.playSequence();

        tween(this.node)
            .to(0.5, { position: new Vec3(100, 0, 0) })   // 0.5 秒移动到 (100, 0)
            .to(0.5, { scale: new Vec3(1.5, 1.5, 1) })    // 再 0.5 秒放大
            .to(0.3, { scale: new Vec3(1, 1, 1), position: new Vec3(0, 360, 0) })         // 0.3 秒恢复
            .call(() => console.log('序列完成'))            // 完成回调
            .start();
    }

    update(deltaTime: number) {
        
    }

    // 使用 async/await 实现延时
    async playSequence() {
        console.log('第一步');
        await this.delay(1);  // 等待 1 秒
        console.log('第二步');
        await this.delay(0.5);
        console.log('第三步');
    }

    // 辅助延迟函数
    delay(seconds: number): Promise<void> {
        return new Promise(resolve => {
            this.scheduleOnce(() => resolve(), seconds);
        });
    }

    

}


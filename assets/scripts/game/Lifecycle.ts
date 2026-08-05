import { _decorator, Component } from 'cc';
const { ccclass } = _decorator;

@ccclass('Lifecycle')
export class Lifecycle extends Component {

    // 1. 最先调用，组件被加载时执行（只执行一次）
    //    此时场景中所有节点的 onLoad 不一定都执行完毕
    onLoad() {
        console.log('[Lifecycle] 1. onLoad: 组件加载');
    }

    // 2. onLoad 之后调用（只执行一次）
    //    此时所有节点的 onLoad 都已执行完毕，可以安全访问其他节点
    start() {
        console.log('[Lifecycle] 2. start: 开始');
    }

    // 3. 每帧调用，参数 deltaTime 是上一帧到当前帧的时间间隔（秒）
    update(deltaTime: number) {
        // 移动逻辑等
        this.node.setPosition(
            this.node.position.x + 100 * deltaTime,
            this.node.position.y,
            this.node.position.z
        );
    }

    // 4. 每帧在 update 之后调用
    lateUpdate(deltaTime: number) {
        // 适合在 update 之后做跟随、相机跟踪等
    }

    // 5. 组件被销毁时调用
    onDestroy() {
        console.log('[Lifecycle] 5. onDestroy: 组件销毁');
    }

    // 6. 组件被启用时（active 从 false 变为 true）
    onEnable() {
        console.log('[Lifecycle] 6. onEnable: 组件启用');
    }

    // 7. 组件被禁用时（active 从 true 变为 false）
    onDisable() {
        console.log('[Lifecycle] 7. onDisable: 组件禁用');
    }
}

import { _decorator, Component, director } from 'cc';
const { ccclass, property } = _decorator;

/**
 * 泛型单例基类 (MonoSingleton)
 * 注意：此类为泛型基类，Cocos Creator 编辑器无法识别泛型组件，
 * 因此此类本身不能直接挂载。必须通过继承此类的具体子类（如 DemoManager）来使用。
 */
export class MonoSingleton<T extends Component> extends Component {
    private static _instance: any = null;

    // 改为使用静态方法获取实例
    protected static getInstance<T extends Component>(this: { new (): T; _instance?: any }): T {
        return this._instance as T;
    }

    protected onLoad() {
        const ctor = this.constructor as any;
        // 修复: 判断单例是否已存在
        if (ctor._instance && ctor._instance !== this) {
            this.destroy();
            return;
        }
        // 存储当前实例
        ctor._instance = this;
        
        // 添加到持久节点列表
        director.addPersistRootNode(this.node);
    }
    
    // 提供一个静态方法用于销毁单例
    protected static destroyInstance<T>(this: { _instance?: any }): void {
        if (this._instance) {
            // ... 可选：销毁节点
            this._instance = null;
            // 从持久节点列表中移除
            if (this._instance && this._instance.node) {
                director.removePersistRootNode(this._instance.node);
            }
        }
    }
}

// ========================================================================
// 示例：如何使用 MonoSingleton 基类
// 下面的 DemoManager 是一个具体的、非泛型的子类，
// 它拥有 @ccclass 装饰器，因此可以被 Cocos 编辑器识别并拖入属性检查器。
// ========================================================================

@ccclass('DemoManager')
export class DemoManager extends MonoSingleton<DemoManager> {
    // 在此添加管理器的属性和方法
    public helloWorld(): void {
        console.log('Hello from DemoManager!');
    }
}

import { _decorator, Component,Sprite,Prefab, CCInteger,CCString } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('MyComponent')
export class MyComponent extends Component {
    // @property 装饰器：让属性在编辑器中可见可编辑

    @property
    isAlive: boolean = true;

    // 引用其他组件类型（在编辑器中可拖拽赋值）
    @property(Sprite)
    mySprite: Sprite = null;

    // 引用预制体/节点
    @property(Prefab)
    bulletPrefab: Prefab = null;

    // 引用节点
    @property(Node)
    targetNode: Node = null;

    // 带范围限制的数值
    @property({
        type: CCInteger,
        range: [0, 100, 1],
        slide: true
    })
    health: number = 100;

    // 下拉选项
    @property({ type: CCString })
    cname: string = 'default'; 

    // 工具提示
    @property({ tooltip: '移动速度，单位：像素/秒' })
    speed: number = 200;

    start() {
        // 初始化逻辑
    }

    update(deltaTime: number) {
        // 每帧执行
    }
}
/**
 * PrefabUsageDemo.ts - 预制体使用示例
 *
 * 演示在代码中操作预制体的完整流程：
 *   1. 引用预制体资源（@property(Prefab)）
 *   2. 实例化预制体（instantiate）
 *   3. 加入场景并设置位置/缩放
 *   4. 获取实例上的组件并修改属性
 *   5. 销毁实例
 *
 * 使用步骤：
 *   1. 把本脚本挂到场景任意节点（如 Canvas）
 *   2. 在属性检查器中把 Brick.prefab 拖到 brickPrefab 属性
 *   3. 把生成容器节点拖到 spawnParent（可留空，默认加到当前节点）
 *   4. 运行后点击屏幕即可生成砖块，再次点击已生成的砖块可销毁它
 */

import { _decorator, Component, Prefab, instantiate, Node, Vec3, Sprite, Color, UITransform, EventTouch } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('PrefabUsageDemo')
export class PrefabUsageDemo extends Component {

    /** 预制体资源：在编辑器里把 Brick.prefab 拖进来 */
    @property(Prefab)
    brickPrefab: Prefab = null;

    /** 生成砖块的容器节点（可选，留空则默认加到当前节点下） */
    @property(Node)
    spawnParent: Node = null;

    /** 已生成的砖块引用，用于演示"获取并操作实例" */
    private _bricks: Node[] = [];

    onLoad() {
        // 触摸事件：点击屏幕生成一块砖
        this.node.on(Node.EventType.TOUCH_START, this.onTouchStart, this);

        // 若未指定容器，则默认使用当前节点
        if (!this.spawnParent) {
            this.spawnParent = this.node;
        }
    }

    /**
     * 触摸处理：点击空白处生成砖块；点击已有砖块则销毁它
     */
    private onTouchStart(event: EventTouch) {
        const uiPos = event.getUILocation();

        // 先判断是否点到了已生成的砖块（命中则销毁）
        for (let i = this._bricks.length - 1; i >= 0; i--) {
            const brick = this._bricks[i];
            if (this.isPointInBrick(brick, uiPos.x, uiPos.y)) {
                this.destroyBrick(i);
                return;
            }
        }

        // 未命中已有砖块 → 在点击位置生成一块新砖
        this.spawnBrick(uiPos.x, uiPos.y);
    }

    /**
     * 实例化预制体并加入场景
     * @param x 世界 X 坐标
     * @param y 世界 Y 坐标
     */
    private spawnBrick(x: number, y: number) {
        // 1. 实例化预制体（克隆出一份节点）
        const brick = instantiate(this.brickPrefab);

        // 2. 加入场景，并设置位置
        // 注意：getUILocation() 返回的是【世界坐标】，而 setPosition() 设置的是
        // 【相对父节点的本地坐标】，二者坐标系不同。若父节点不在原点，用 setPosition
        // 会产生偏移。因此这里用 setWorldPosition 直接按世界坐标定位，保证出现在点击处。
        this.spawnParent.addChild(brick);
        brick.setWorldPosition(x, y, 0);

        // 3. 获取实例上的组件并修改属性（演示组件操作）
        // 注意：Brick.prefab 的根节点没有 Sprite，Sprite 在子节点 Bg 上，
        // 因此要用 getComponentInChildren 在子节点中查找，否则取不到、颜色不生效。
        const sprite = brick.getComponentInChildren(Sprite);
        if (sprite) {
            // 随机赋予一个颜色，方便区分不同实例
            sprite.color = new Color(
                Math.floor(Math.random() * 255),
                Math.floor(Math.random() * 255),
                Math.floor(Math.random() * 255),
                255
            );
        }

        // 4. 记录引用，便于后续销毁
        this._bricks.push(brick);

        console.log(`[PrefabDemo] 生成砖块，当前数量: ${this._bricks.length}`);
    }

    /**
     * 销毁指定下标的砖块
     */
    private destroyBrick(index: number) {
        const brick = this._bricks[index];
        brick.destroy();            // 触发 onDestroy，节点从场景移除
        this._bricks.splice(index, 1);

        console.log(`[PrefabDemo] 销毁砖块，剩余数量: ${this._bricks.length}`);
    }

    /**
     * 判断点是否落在砖块范围内（用于点击拾取）
     */
    private isPointInBrick(brick: Node, worldX: number, worldY: number): boolean {
        const uiTransform = brick.getComponent(UITransform);
        if (!uiTransform) return false;

        // 把世界坐标转换到砖块本地坐标（相对锚点）
        const local = uiTransform.convertToNodeSpaceAR(new Vec3(worldX, worldY, 0));
        const size = uiTransform.contentSize;
        const halfW = size.width / 2;
        const halfH = size.height / 2;
        // 判断点是否在砖块矩形内
        return (
            Math.abs(local.x) <= halfW &&
            Math.abs(local.y) <= halfH
        );
    }

    onDestroy() {
        this.node.off(Node.EventType.TOUCH_START, this.onTouchStart, this);
    }
}
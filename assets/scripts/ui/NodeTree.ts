/**
 * NodeTree.ts - 节点树操作演示脚本
 *
 * 演示如何通过代码动态创建、查找、移除节点。
 * 注意：动态创建的节点只存在于运行时内存中，不会被写入 .scene 场景文件，
 * 因此不会出现在编辑器的「层级管理器」面板里。
 */

import { _decorator, Component, Node, Label, UITransform, find } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('NodeTree')
export class NodeTree extends Component {

    /**
     * 生命周期：脚本启动时执行一次
     * 在此处演示节点的创建、查找、移除等常用 API
     */
    start() {
        console.log("node tree coming");

        // 动态创建一个新节点 —— 它只存在于运行时内存中，
        // 不会被写回 .scene 场景文件，
        // 因此不会出现在编辑器的「层级管理器」面板里。
        const newNode = new Node('MyNode');
        const EnemyNode = new Node('Enemy');

        // 空节点没有任何渲染组件，画面上看不到。
        // 给它挂上 UITransform 和 Label，才能在屏幕上显示出来。
        newNode.addComponent(UITransform);
        const label = newNode.addComponent(Label);
        label.string = 'I am a dynamic node';
        newNode.setPosition(0, 0, 0);

        // 将新节点作为子节点挂到当前脚本所绑定的节点（this.node）下。
        this.node.addChild(newNode);
        this.node.addChild(EnemyNode);

        // 验证节点确实被加入到了运行时节点树中。
        console.log('children of', this.node.name, ':',
            this.node.children.map(c => c.name));

        // ===== 以下为节点查找 / 移除 / 激活的常用 API（已注释，可按需启用）=====

        // 查找节点
        const child = this.node.getChildByName('Enemy');          // 按名称查找直接子节点
        const found = find('Canvas/Player');                       // 按路径查找（尽量避免，性能差）

        console.log(found)

        // 移除节点
        child.removeFromParent();  // 从父节点中移除
        child.destroy();           // 彻底销毁节点并释放内存

        // 激活状态
        child.active = false;  // 设为 false 可隐藏节点并暂停其逻辑
    }

    /**
     * 生命周期：每帧执行
     * @param deltaTime 距上一帧的时间增量（秒）
     */
    update(deltaTime: number) {
        // 本示例暂不需要每帧逻辑
    }
}

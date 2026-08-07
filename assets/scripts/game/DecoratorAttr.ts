import { _decorator, Component, Node, Sprite, Label } from 'cc';
const { ccclass, property, executeInEditMode, requireComponent, menu } = _decorator;

// 1. @ccclass: 声明组件类
// @ccclass('MyComponent')  // 注册名称（可选，默认类名）

// 2. @executeInEditMode: 在编辑器模式下也执行生命周期
/* @ccclass('DecoratorAttr')
@executeInEditMode        // 编辑器模式下也会运行 start/update
export class DecoratorAttr extends Component {
    start() {
        console.log('[DecoratorAttr] executeInEditMode start =========');
    }
    update(dt: number) {
        // 在编辑器中实时预览效果
        // console.log('[DecoratorAttr] update ==============');
    }
} */

// 3. @requireComponent: 自动添加依赖组件
/* @ccclass('DecoratorAttr')
@requireComponent(Sprite)  // 添加此脚本时自动添加 Sprite 组件
export class DecoratorAttr extends Component {
    start() {
        console.log('[DecoratorAttr] requireComponent start =========');
        console.log(this.getComponent(Sprite) ? 'Sprite存在' : 'Sprite缺失');
    }

} */

// 4. @menu: 在组件菜单中分组
@ccclass('DecoratorAttr')
@menu('Custom/UI/UIHelper')  // 在组件添加菜单中显示为 Custom > UI > UIHelper
export class DecoratorAttr extends Component {
    start() {
        console.log('[DecoratorAttr] menu start =========');
    }
}
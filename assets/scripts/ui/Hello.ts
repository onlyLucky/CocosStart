import { _decorator, Component, Label, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('Hello')
export class HelloWorld extends Component {
    @property(Label)
    label: Label = null;

    // 旋转角度
    private angle: number = 0;

    start() {
        console.log('Hello World 启动！');
        this.label.string = '欢迎来到 Cocos Creator！';
    }

    update(deltaTime: number) {
        // 让文字旋转
        this.angle += deltaTime * 30;
        this.label.node.setRotationFromEuler(0, 0, this.angle);
    }
}

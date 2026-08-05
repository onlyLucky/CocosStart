import { _decorator, Component, Node, EventTouch, Input, input, KeyCode, EventKeyboard, EventMouse } from 'cc';
import { GameEvent } from '../utils/GameEvent';

const { ccclass, property } = _decorator;

@ccclass('NodeEvent')
export class NodeEvent extends Component {
    start() {
        console.log('[NodeEvent] start =======');
        // 触摸事件
        this.node.on(Node.EventType.TOUCH_START, this.onTouchStart, this);
        this.node.on(Node.EventType.TOUCH_MOVE, this.onTouchMove, this);
        this.node.on(Node.EventType.TOUCH_END, this.onTouchEnd, this);
        this.node.on(Node.EventType.TOUCH_CANCEL, this.onTouchCancel, this);

        // 鼠标事件（PC端）
        this.node.on(Node.EventType.MOUSE_ENTER, this.onMouseEnter, this);
        this.node.on(Node.EventType.MOUSE_LEAVE, this.onMouseLeave, this);

        // 键盘事件（全局）
        input.on(Input.EventType.KEY_DOWN, this.onKeyDown, this);
        input.on(Input.EventType.KEY_UP, this.onKeyUp, this);

    }

    update(deltaTime: number) {
        
    }

    onTouchStart(event: EventTouch) {
        const worldPos = event.getUILocation();  // 世界坐标
        const localPos = event.getLocation();     // 屏幕坐标
        console.log('触摸开始', worldPos);
    }

    onTouchMove(event: EventTouch) {
        const delta = event.getDelta();  // 相对上一帧的位移
        const pos = this.node.position;
        this.node.setPosition(pos.x + delta.x, pos.y + delta.y);
    }

    onTouchEnd(event: EventTouch) {
        console.log('触摸结束');
    }

    onTouchCancel(event: EventTouch) {
        console.log('触摸取消');
    }

    onKeyDown(event: EventKeyboard) {
        switch (event.keyCode) {
            case KeyCode.ARROW_LEFT:
                console.log('左箭头');
                GameEvent.emit('ArrowLeft');
                break;
                break;
            case KeyCode.ARROW_RIGHT:
                console.log('右箭头');
                GameEvent.emit('ArrowRight');
                break;
            case KeyCode.SPACE:
                console.log('空格');
                GameEvent.emit('Space');
                break;
        }
    }

    onKeyUp(event: EventKeyboard) {
        switch (event.keyCode) {
            case KeyCode.ARROW_LEFT:
                console.log('左箭头松开');
                break;
            case KeyCode.ARROW_RIGHT:
                console.log('右箭头松开');
                break;
            case KeyCode.SPACE:
                console.log('空格松开');
                break;
        }
    }
    
    onMouseEnter(event: EventMouse) {
        console.log('鼠标进入');
    }

    onMouseLeave(event: EventMouse) {
        console.log('鼠标离开');
    }

    // 移除事件监听（重要！防止内存泄漏）
    onDestroy() {
        this.node.off(Node.EventType.TOUCH_START, this.onTouchStart, this);
        input.off(Input.EventType.KEY_DOWN, this.onKeyDown, this);
    }

    onTapTapBtn(event: Event, data: string) {
        console.log('TapTap 点击了按钮', event,data);
    }
}


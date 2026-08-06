import { _decorator, Component, Input, EventTouch, EventMouse, EventKeyboard, KeyCode, input, Node } from 'cc';
const { ccclass } = _decorator;

@ccclass('InputExample')
export class InputExample extends Component {

    onLoad() {
        console.log('[InputExample] onLoad =======');

        // ===== 节点事件绑定（使用枚举类型） =====
        this.node.on(Node.EventType.TOUCH_START, this.onTouchStart, this);
        this.node.on(Node.EventType.TOUCH_MOVE, this.onTouchMove, this);
        this.node.on(Node.EventType.TOUCH_END, this.onTouchEnd, this);
        this.node.on(Node.EventType.TOUCH_CANCEL, this.onTouchCancel, this);
        this.node.on(Node.EventType.MOUSE_ENTER, this.onMouseEnter, this);
        this.node.on(Node.EventType.MOUSE_LEAVE, this.onMouseLeave, this);
        this.node.on(Node.EventType.MOUSE_DOWN, this.onMouseDown, this);
        this.node.on(Node.EventType.MOUSE_UP, this.onMouseUp, this);
        this.node.on(Node.EventType.MOUSE_WHEEL, this.onMouseWheel, this);

        // ===== 全局输入事件（不依赖具体节点） =====
        input.on(Input.EventType.KEY_DOWN, this.onKeyDown, this);
        input.on(Input.EventType.KEY_UP, this.onKeyUp, this);
        input.on(Input.EventType.MOUSE_DOWN, this.onGlobalMouseDown, this);
        input.on(Input.EventType.TOUCH_START, this.onGlobalTouchStart, this);
    }

    // 触摸事件
    onTouchStart(event: EventTouch) {
        const uiLoc = event.getUILocation();   // UI 坐标
        const touchID = event.getID();         // 多点触摸 ID
        console.log(`触摸开始 ID:${touchID} (${uiLoc.x}, ${uiLoc.y})`);
    }
    onTouchMove(event: EventTouch) {
        const delta = event.getDelta(); // 位移增量
        const pos = this.node.position;
        this.node.setPosition(pos.x + delta.x, pos.y + delta.y);
    }
    onTouchEnd(event: EventTouch) { console.log('触摸结束'); }
    onTouchCancel(event: EventTouch) { console.log('触摸取消'); }

    // 鼠标事件
    onMouseEnter(event: EventMouse) { console.log('鼠标进入'); }
    onMouseLeave(event: EventMouse) { console.log('鼠标离开'); }
    onMouseDown(event: EventMouse) {
        const button = event.getButton(); // 0=左键 1=中键 2=右键
        console.log('鼠标按下 按键:', button);
    }
    onMouseUp(event: EventMouse) { console.log('鼠标抬起'); }
    onMouseWheel(event: EventMouse) {
        const scrollY = event.getScrollY();
        console.log('滚轮:', scrollY);
    }

    // 键盘事件
    onKeyDown(event: EventKeyboard) {
        switch (event.keyCode) {
            case KeyCode.SPACE:  console.log('空格'); break;
            case KeyCode.ENTER:  console.log('回车'); break;
            case KeyCode.ESCAPE: console.log('ESC');  break;
            case KeyCode.ARROW_UP:    console.log('上'); break;
            case KeyCode.ARROW_DOWN:  console.log('下'); break;
            case KeyCode.ARROW_LEFT:  console.log('左'); break;
            case KeyCode.ARROW_RIGHT: console.log('右'); break;
        }
    }
    onKeyUp(event: EventKeyboard) { console.log('按键抬起:', event.keyCode); }

    // 全局事件
    onGlobalMouseDown(event: EventMouse) {}
    onGlobalTouchStart(event: EventTouch) {}

    // 清理事件（防止内存泄漏）
    onDestroy() {
        this.node.off(Node.EventType.TOUCH_START, this.onTouchStart, this);
        this.node.off(Node.EventType.TOUCH_MOVE, this.onTouchMove, this);
        this.node.off(Node.EventType.TOUCH_END, this.onTouchEnd, this);
        this.node.off(Node.EventType.TOUCH_CANCEL, this.onTouchCancel, this);
        this.node.off(Node.EventType.MOUSE_ENTER, this.onMouseEnter, this);
        this.node.off(Node.EventType.MOUSE_LEAVE, this.onMouseLeave, this);
        this.node.off(Node.EventType.MOUSE_DOWN, this.onMouseDown, this);
        this.node.off(Node.EventType.MOUSE_UP, this.onMouseUp, this);
        this.node.off(Node.EventType.MOUSE_WHEEL, this.onMouseWheel, this);
        input.off(Input.EventType.KEY_DOWN, this.onKeyDown, this);
        input.off(Input.EventType.KEY_UP, this.onKeyUp, this);
    }
}
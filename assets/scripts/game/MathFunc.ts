import { _decorator, Component, Node, Vec3, math } from 'cc';
import { GameEvent } from '../utils/GameEvent';
const { ccclass, property } = _decorator;

// 向量运算
const v1 = new Vec3(1, 0, 0);
const v2 = new Vec3(0, 1, 0);
const sum = v1.add(v2);     // (1, 1, 0)
const dot = Vec3.dot(v1, v2);  // 点积

// 距离计算
const dist = Vec3.distance(v1, v2);

// 向量归一化
const dir = new Vec3(1, 1, 0).normalize();

// 随机数
const r = Math.random();                    // 0~1
const rInt = Math.floor(Math.random() * 10); // 0~9 整数
const rand = math.randomRangeInt(0, 10);    // 0~9 整数（内置方法）

// 插值
const a = 0;
const b = 1;
const lerped = math.lerp(a, b, 0.5);  // a 和 b 的中间值

// 角度与弧度
const radians = math.toRadian(180);  // PI
const degrees = math.toDegree(Math.PI);  // 180

// 角度转方向向量
const angle = 45 * Math.PI / 180;  // 转为弧度
const dirX = Math.cos(angle);
const dirY = Math.sin(angle);


@ccclass('MathFunc')
export class MathFunc extends Component {
    start() {
        console.log('[MathFunc] 启动！');
        console.log(sum);
        console.log(dot);
        console.log(dist);
        console.log(dir);
        console.log(r);
        console.log(rInt);
        console.log(rand);
        console.log(lerped);
        console.log(radians);
        console.log(degrees);
        console.log(dirX);
        console.log(dirY);

    }

    update(deltaTime: number) {
        
    }

    onLoad() {
        console.log('[MathFunc] onLoad');
        GameEvent.on('ArrowLeft', this.onArrowLeft, this);
        GameEvent.on('ArrowRight', this.onArrowRight, this);
        GameEvent.on('Space', this.onSpace, this);
    }

    onArrowLeft() {
        console.log('[MathFunc] receive ArrowLeft');
    }

    onArrowRight() {
        console.log('[MathFunc] receive ArrowRight');
    }

    onSpace() {
        console.log('[MathFunc] receive Space');
    }

    onDestroy() {
        console.log('[MathFunc] onDestroy');
        GameEvent.off('ArrowLeft', this.onArrowLeft, this);
        GameEvent.off('ArrowRight', this.onArrowRight, this);
        GameEvent.off('Space', this.onSpace, this);
    }
}


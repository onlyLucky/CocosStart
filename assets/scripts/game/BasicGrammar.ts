import { _decorator, Component, Node, Sprite, UITransform, Label, Color, SpriteFrame, Texture2D, Rect, Animation } from 'cc';
const { ccclass, property } = _decorator;

let name: string = 'Player';
let score: number = 0;
let isAlive: boolean = true;
let items: number[] = [1, 2, 3];       // 数组
let player: { name: string, hp: number } = { name: 'Tom', hp: 100 };  // 对象
let anything: any = '可以是任何类型';     // 任意类型

// 函数类型
function add(a: number, b: number): number {
    return a + b;
}

// 可选参数
function greet(name: string, title?: string): string {
    return title ? `${title} ${name}` : name;
}

// 枚举
enum GameState {
    IDLE,
    PLAYING,
    PAUSED,
    OVER
}
let state: GameState = GameState.PLAYING;


interface PlayerData {
    name: string;
    level: number;
    inventory: string[];
}

const data: PlayerData = {
    name: 'Hero',
    level: 5,
    inventory: ['sword', 'shield']
};

class Enemy {
    private hp: number;
    public name: string;

    constructor(name: string, hp: number) {
        this.name = name;
        this.hp = hp;
    }

    takeDamage(amount: number): void {
        this.hp -= amount;
        if (this.hp <= 0) {
            this.die();
        }
    }

    private die(): void {

        console.log(`${this.name} 被消灭了`);
    }
}



@ccclass('BasicGrammar')
export class BasicGrammar extends Component {
    // 属性面板可见
    @property
    moveSpeed: number = 200;

    // 私有属性（面板不可见）
    private _direction: number = 1;

    // 获取同级组件
    private sprite: Sprite = null;

    start() {
        console.log('[BasicGrammar] start=======');
        console.log(add(1, 2));
        console.log(greet('Delta'));
        console.log(greet('Delta', 'Mr.'));
        console.log(state);
        console.log(GameState.PLAYING);
        console.log('[BasicGrammar] interface======');
        console.log(data.name);
        console.log(data.level);
        console.log(data.inventory);
        console.log('[BasicGrammar] class======');
        const enemy = new Enemy('Goblin', 50);
        enemy.takeDamage(20);
        enemy.takeDamage(30);
    }

    onLoad() {
        console.log('[BasicGrammar] onLoad=======');
        // 获取同级组件
        this.sprite = this.getComponent(Sprite);
        // 或获取子节点组件
        // this.sprite = this.node.getChildByName('Sprite').getComponent(Sprite);
        this.getNodeComponents();
    }

    update(deltaTime: number) {
        
    }

    getNodeComponents() {
        console.log('[BasicGrammar] getNodeComponents=======');
        // 1. 获取自身组件（最常用）
        this.getComponent(Sprite);
        // 等价写法：this.node.getComponent(Sprite);

        // 2. 获取父节点组件（父节点可能为 null，需判空）
        const parent = this.node.parent;
        if (parent) {
            parent.getComponent(UITransform);
        }

        // 3. 获取子节点组件（先按名字查子节点，再取组件；子节点不存在时返回 null，需判空）
        const labelNode = this.node.getChildByName('Label');
        if (labelNode) {
            labelNode.getComponent(Label);
        }

        // 4. 从子节点（含自身，递归向下）中查找第一个匹配的组件
        this.node.getComponentInChildren(Animation);

        // 5. 从父节点（含自身，递归向上）中查找第一个匹配的组件
        this.getComponentInParent(this.node, Sprite);

        // 6. 获取同节点上的所有同类型组件（返回数组）
        this.node.getComponents(Sprite);

        // 7. 从子节点（含自身，递归向下）获取所有同类型组件（返回数组）
        this.node.getComponentsInChildren(Animation);
    }

    getComponentInParent<T extends Component>(node: Node, type: new (...args: any[]) => T): T | null {
        let cur: Node | null = node;   // 含自身；若想从父节点开始找，改成 node.parent
        while (cur) {
            const comp = cur.getComponent(type);
            if (comp) return comp;
            cur = cur.parent;          // 逐级向上
        }
        return null;
    }
}


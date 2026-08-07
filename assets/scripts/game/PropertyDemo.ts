import { _decorator,Component, Node, Sprite, Label, CCFloat, CCInteger, CCString } from 'cc';
const { ccclass, property} = _decorator;

@ccclass('PropertyDemo')
export class PropertyDemo extends Component {

    // 基础类型
    @property                      // 默认类型为 number
    speed: number = 100;

    @property({ type: String })    // 显式指定字符串类型
    playerName: string = 'Hero';

    @property(Boolean)             // 简写形式
    isAlive: boolean = true;

    // 节点与组件引用
    @property(Node)
    targetNode: Node = null;

    @property(Sprite)
    icon: Sprite = null;

    @property(Label)
    titleLabel: Label = null;

    // 数组类型
    @property([Node])
    enemyList: Node[] = [];

    @property([Sprite])
    spriteList: Sprite[] = [];

    // 枚举
    @property({ type: CCFloat })   // 浮点数
    volume: number = 0.5;

    @property({ type: CCInteger }) // 整数
    maxHp: number = 100;

    // 滑动条（范围值）
    @property({
        type: CCFloat,
        slide: true,               // 显示为滑动条
        range: [0, 1, 0.01],       // [min, max, step]
    })
    opacity: number = 1;

    // 只读属性
    @property({ readonly: true })  // 编辑器中不可修改
    uItemId: string = 't10';

    // 属性分组
    @property({ group: { name: '战斗属性', id: '1' } })
    attack: number = 10;

    @property({ group: { name: '战斗属性', id: '1' } })
    defense: number = 5;

    // 自定义属性检查器
    @property({
        type: CCString,
        multiline: true,           // 多行文本输入
    })
    description: string = '';

    // 可见性控制
    @property({ visible: true })   // 是否在编辑器中显示
    debugMode: boolean = false;

    // 工具提示
    @property({ tooltip: '移动速度（像素/秒）' })
    moveSpeed: number = 300;
}
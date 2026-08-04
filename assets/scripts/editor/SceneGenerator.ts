/**
 * SceneGenerator.ts - 场景生成器
 *
 * 通过代码动态生成一套完整的游戏场景节点树（背景 / 玩家 / 敌人 / UI 层）。
 * 挂载到任意节点后，编辑器与运行时都会自动生成；也可在属性检查器中
 * 勾选「生成场景」按钮手动触发重建。
 *
 * 说明：动态生成的节点只存在于运行时内存中，不会被写入 .scene 文件。
 */

import { _decorator, Component, Node, UITransform, Sprite, Label, Color, SpriteFrame, Texture2D, Rect } from 'cc';

const { ccclass, property, executeInEditMode } = _decorator;

@ccclass('SceneGenerator')
@executeInEditMode(true)  // 允许脚本在编辑器模式下执行（用于实时预览生成结果）
export class SceneGenerator extends Component {

    @property({ tooltip: "点击生成完整场景" })
    private _generate: boolean = false;

    /**
     * 「生成场景」开关 —— 在属性检查器中勾选即触发一次场景生成。
     * 利用 getter/setter 把布尔属性改造成「点击即执行」的编辑器按钮。
     */
    @property({ type: 'Boolean' })
    get 生成场景() { return this._generate; }
    set 生成场景(value: boolean) {
        this._generate = value;
        if (value) {
            this.buildScene();
            // 生成后立即复位，保证下次勾选能再次触发
            setTimeout(() => this._generate = false, 100);
        }
    }

    /**
     * 生命周期：节点加载时执行
     * 无论在编辑器还是运行时都生成场景。
     * 因为代码创建的节点是运行时对象、不会被持久化到 .scene 文件，
     * 若只在编辑器生成，运行时场景会是空的（黑屏）。
     */
    onLoad() {
        this.buildScene();
    }

    /**
     * 生成完整场景节点树
     * 所有节点挂到专属子容器 SceneRoot 下，避免误删相机等兄弟节点。
     */
    buildScene() {
        // 使用专属子容器存放生成的节点，避免误删相机等兄弟节点
        // （删掉相机会导致画面全黑）。
        let root = this.node.getChildByName('SceneRoot');
        if (!root) {
            root = new Node('SceneRoot');
            const rootUit = root.addComponent(UITransform);
            rootUit.setContentSize(750, 1334);
            this.node.addChild(root);
        } else {
            // 已存在则清空旧内容后重建
            root.removeAllChildren();
        }

        // 1. Background（背景）
        const background = this.createSpriteNode('Background', 750, 1334, new Color(30, 30, 50));
        root.addChild(background);

        // 2. Player（玩家）—— 容器节点，用于挂载身体与武器
        const player = this.createContainerNode('Player', 0, -200, 100, 100);
        root.addChild(player);

        // Player -> Body（身体精灵）
        const body = this.createSpriteNode('Body', 80, 80, Color.GREEN);
        player.addChild(body);

        // Player -> Weapon（武器精灵）
        const weapon = this.createSpriteNode('Weapon', 40, 80, Color.GRAY);
        weapon.setPosition(50, 0);
        player.addChild(weapon);

        // 3. Enemy_1（敌人1）
        const enemy1 = this.createSpriteNode('Enemy_1', 60, 60, Color.RED);
        enemy1.setPosition(-200, 300);
        root.addChild(enemy1);

        // 4. Enemy_2（敌人2）
        const enemy2 = this.createSpriteNode('Enemy_2', 60, 60, new Color(200, 50, 50));
        enemy2.setPosition(200, 300);
        root.addChild(enemy2);

        // 5. UI_Layer（UI层）—— 容器节点，存放分数与暂停按钮
        const uiLayer = this.createContainerNode('UI_Layer', 0, 0, 750, 1334);
        root.addChild(uiLayer);

        // UI_Layer -> ScoreLabel（分数文本）
        const scoreLabel = this.createLabelNode('ScoreLabel', 'Score: 0', 36, 300, 50);
        scoreLabel.setPosition(0, 550);
        uiLayer.addChild(scoreLabel);

        // UI_Layer -> PauseButton（暂停按钮）
        const pauseButton = this.createSpriteNode('PauseButton', 80, 80, new Color(80, 80, 80));
        pauseButton.setPosition(300, 550);

        // PauseButton -> Text（按钮文字）
        const pauseText = this.createLabelNode('Text', '||', 32, 80, 80);
        pauseText.setPosition(0, 0);
        pauseButton.addChild(pauseText);

        uiLayer.addChild(pauseButton);

        console.log('[SceneGenerator] 场景生成完成！');
        this.refreshEditor();
    }

    /**
     * 创建一个带纯色 Sprite 的节点
     * @param name   节点名称
     * @param width  宽度（像素）
     * @param height 高度（像素）
     * @param color  精灵颜色
     * @returns 创建好的节点
     */
    private createSpriteNode(name: string, width: number, height: number, color: Color): Node {
        const node = new Node(name);
        const uiTransform = node.addComponent(UITransform);
        uiTransform.setContentSize(width, height);   // 设置节点尺寸
        const sprite = node.addComponent(Sprite);
        sprite.color = color;                         // 通过 Sprite.color 染色
        this.setupPureColorSprite(sprite);            // 赋予纯色纹理
        return node;
    }

    /**
     * 创建一个容器节点（仅含 UITransform，无渲染组件）
     * @param name   节点名称
     * @param x      X 坐标
     * @param y      Y 坐标
     * @param width  宽度（像素）
     * @param height 高度（像素）
     * @returns 创建好的节点
     */
    private createContainerNode(name: string, x: number, y: number, width: number, height: number): Node {
        const node = new Node(name);
        node.setPosition(x, y);
        const uiTransform = node.addComponent(UITransform);
        uiTransform.setContentSize(width, height);
        return node;
    }

    /**
     * 创建一个带 Label 的文本节点
     * @param name     节点名称
     * @param text     显示文字
     * @param fontSize 字号
     * @param width    宽度（像素）
     * @param height   高度（像素）
     * @returns 创建好的节点
     */
    private createLabelNode(name: string, text: string, fontSize: number, width: number, height: number): Node {
        const node = new Node(name);
        const uiTransform = node.addComponent(UITransform);
        uiTransform.setContentSize(width, height);
        const label = node.addComponent(Label);
        label.string = text;
        label.fontSize = fontSize;
        label.color = Color.WHITE;
        label.horizontalAlign = Label.HorizontalAlign.CENTER;  // 水平居中
        label.verticalAlign = Label.VerticalAlign.CENTER;      // 垂直居中
        return node;
    }

    /**
     * 为 Sprite 设置一张 1x1 的纯色纹理
     * 纹理上传「白色」像素，最终颜色 = 白色纹理 × Sprite.color = Sprite.color。
     * 若纹理与 Sprite.color 使用同一颜色，颜色会被平方
     * （如 Color(30,30,50) 会变成 ~(3,3,10)，接近纯黑）。
     * @param sprite 目标精灵组件
     */
    private setupPureColorSprite(sprite: Sprite) {
        const texture = new Texture2D();
        texture.reset({
            width: 1,
            height: 1,
            format: Texture2D.PixelFormat.RGBA8888,
        });
        // 上传白色像素：最终颜色 = 白色纹理 × Sprite.color = Sprite.color
        // 若上传与 Sprite.color 相同的颜色，颜色会被平方
        // （如 Color(30,30,50) 会变成 ~(3,3,10)，接近纯黑）。
        texture.uploadData(new Uint8Array([255, 255, 255, 255]));
        const spriteFrame = new SpriteFrame();
        spriteFrame.texture = texture;
        spriteFrame.rect = new Rect(0, 0, 1, 1);  // 整体赋值 rect，确保 UV 正确更新
        sprite.spriteFrame = spriteFrame;
    }

    /**
     * 刷新编辑器视图，使生成的节点立即在编辑器中可见
     */
    private refreshEditor() {
        const cce = (globalThis as any).cce;
        if (cce && cce.Engine) {
            cce.Engine.repaintInEditMode();
        }
    }
}

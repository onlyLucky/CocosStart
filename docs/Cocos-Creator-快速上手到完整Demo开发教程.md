# Cocos Creator 快速上手到完整 Demo 开发教程

> 面向初学者，从零开始掌握 Cocos Creator 3.x，包含所有核心知识点、Shader 创意效果，并最终完成一个完整小游戏 Demo。

---

## 目录

- [Cocos Creator 快速上手到完整 Demo 开发教程](#cocos-creator-快速上手到完整-demo-开发教程)
  - [目录](#目录)
  - [第一章：快速上手](#第一章快速上手)
    - [1.1 Cocos Creator 是什么](#11-cocos-creator-是什么)
    - [1.2 安装与创建项目](#12-安装与创建项目)
      - [安装 Cocos Dashboard](#安装-cocos-dashboard)
      - [创建项目](#创建项目)
    - [1.3 编辑器界面概览](#13-编辑器界面概览)
    - [1.4 第一个场景：Hello World](#14-第一个场景hello-world)
    - [1.5 项目结构最佳实践](#15-项目结构最佳实践)
    - [1.6 编辑器高级技巧](#16-编辑器高级技巧)
    - [1.7 构建发布高级配置](#17-构建发布高级配置)
    - [本章小技巧](#本章小技巧)
  - [第二章：核心概念](#第二章核心概念)
    - [2.1 节点树（Node Tree）](#21-节点树node-tree)
    - [2.2 组件系统（Component）](#22-组件系统component)
    - [2.3 场景（Scene）](#23-场景scene)
    - [2.4 预制体（Prefab）](#24-预制体prefab)
    - [2.5 坐标系统与锚点](#25-坐标系统与锚点)
      - [Canvas 坐标系](#canvas-坐标系)
      - [锚点（Anchor）](#锚点anchor)
    - [2.6 渲染排序与层级](#26-渲染排序与层级)
    - [2.7 渲染管线简介](#27-渲染管线简介)
    - [2.8 性能监控与调试面板](#28-性能监控与调试面板)
    - [2.9 场景管理高级技巧](#29-场景管理高级技巧)
    - [本章小技巧](#本章小技巧-1)
  - [第三章：脚本编程](#第三章脚本编程)
    - [3.1 TypeScript 快速入门](#31-typescript-快速入门)
    - [3.2 组件脚本基础](#32-组件脚本基础)
    - [3.3 生命周期回调](#33-生命周期回调)
    - [3.4 常用 API 速查](#34-常用-api-速查)
      - [节点变换](#节点变换)
      - [数学工具](#数学工具)
    - [3.5 事件系统](#35-事件系统)
      - [节点事件](#节点事件)
      - [全局事件总线（EventTarget）](#全局事件总线eventtarget)
      - [事件绑定的多种方式](#事件绑定的多种方式)
        - [1. `on` / `once` / `off` / `targetOff` —— 监听与移除](#1-on--once--off--targetoff--监听与移除)
        - [2. `emit` / `dispatchEvent` —— 触发自定义事件](#2-emit--dispatchevent--触发自定义事件)
        - [3. 事件冒泡与捕获（核心概念）](#3-事件冒泡与捕获核心概念)
        - [4. 在编辑器中绑定事件（Button 可视化绑定）](#4-在编辑器中绑定事件button-可视化绑定)
    - [3.6 定时器与延迟调用](#36-定时器与延迟调用)
    - [3.7 协程（Coroutine）](#37-协程coroutine)
    - [3.8 事件系统完整参考](#38-事件系统完整参考)
      - [节点系统事件（Node.EventType）](#节点系统事件nodeeventtype)
      - [全局输入事件（Input.EventType）](#全局输入事件inputeventtype)
      - [事件绑定完整示例](#事件绑定完整示例)
    - [3.9 手势识别系统](#39-手势识别系统)
    - [3.10 统一输入管理器（跨平台输入兼容）](#310-统一输入管理器跨平台输入兼容)
    - [3.11 键盘按键完整对照表](#311-键盘按键完整对照表)
    - [3.12 系统事件与生命周期](#312-系统事件与生命周期)
    - [3.13 装饰器模式与高级属性](#313-装饰器模式与高级属性)
    - [3.14 模块化与代码组织](#314-模块化与代码组织)
    - [3.15 代码调试与错误处理](#315-代码调试与错误处理)
    - [本章小技巧](#本章小技巧-2)
  - [第四章：UI 系统](#第四章ui-系统)
    - [4.1 UI 组件概览](#41-ui-组件概览)
    - [4.2 Sprite 精灵](#42-sprite-精灵)
    - [4.3 Label 文本](#43-label-文本)
    - [4.4 Button 按钮](#44-button-按钮)
    - [4.5 Layout 布局](#45-layout-布局)
    - [4.6 ScrollView 滚动视图](#46-scrollview-滚动视图)
    - [4.7 EditBox 输入框](#47-editbox-输入框)
    - [4.8 ProgressBar 进度条](#48-progressbar-进度条)
    - [4.9 Widget 自适应对齐](#49-widget-自适应对齐)
    - [4.10 Mask 遮罩](#410-mask-遮罩)
    - [4.11 屏幕适配与设备兼容](#411-屏幕适配与设备兼容)
      - [4.11.1 Canvas 适配（推荐用于 2D 游戏）](#4111-canvas-适配推荐用于-2d-游戏)
      - [4.11.2 代码动态适配](#4112-代码动态适配)
      - [4.11.3 不同尺寸屏幕分级适配](#4113-不同尺寸屏幕分级适配)
      - [4.11.4 Safe Area（刘海屏/挖孔屏适配）](#4114-safe-area刘海屏挖孔屏适配)
      - [4.11.5 横竖屏适配](#4115-横竖屏适配)
      - [4.11.6 比例式布局（不依赖固定像素）](#4116-比例式布局不依赖固定像素)
    - [4.12 Graphics 组件 —— 自定义绘制](#412-graphics-组件--自定义绘制)
    - [4.13 RichText 富文本](#413-richtext-富文本)
    - [4.14 自动图集（Auto Atlas）](#414-自动图集auto-atlas)
    - [4.15 UI 过渡与动效组件](#415-ui-过渡与动效组件)
    - [本章小技巧](#本章小技巧-3)
  - [第五章：动画系统](#第五章动画系统)
    - [5.1 关键帧动画编辑器](#51-关键帧动画编辑器)
    - [5.2 Tween 缓动动画（代码）](#52-tween-缓动动画代码)
    - [5.3 Spine 骨骼动画](#53-spine-骨骼动画)
    - [5.4 粒子系统](#54-粒子系统)
    - [5.5 动画事件与帧事件](#55-动画事件与帧事件)
    - [5.6 动画混合与过渡](#56-动画混合与过渡)
    - [5.7 序列帧动画](#57-序列帧动画)
    - [5.8 DragonBones 龙骨动画](#58-dragonbones-龙骨动画)
    - [5.9 动画性能优化](#59-动画性能优化)
    - [5.10 常见动画效果实战](#510-常见动画效果实战)
    - [5.11 动画状态机（Animation Controller）](#511-动画状态机animation-controller)
    - [本章小技巧](#本章小技巧-4)
  - [第六章：物理、音频与资源管理](#第六章物理音频与资源管理)
    - [6.1 2D 物理系统](#61-2d-物理系统)
    - [6.2 碰撞检测](#62-碰撞检测)
    - [6.3 音频系统](#63-音频系统)
    - [6.4 资源动态加载](#64-资源动态加载)
    - [6.5 Asset Bundle 分包](#65-asset-bundle-分包)
    - [6.6 本地存储](#66-本地存储)
    - [6.7 对象池（Object Pool）](#67-对象池object-pool)
    - [6.8 网络通信](#68-网络通信)
    - [6.9 射线检测（Raycast）](#69-射线检测raycast)
    - [6.10 关节系统（Joint）](#610-关节系统joint)
    - [6.11 物理调试与可视化](#611-物理调试与可视化)
    - [6.12 音频高级功能](#612-音频高级功能)
    - [6.13 资源加载进度管理](#613-资源加载进度管理)
    - [6.14 配置表与数据驱动](#614-配置表与数据驱动)
    - [本章小技巧](#本章小技巧-5)
  - [第七章：Shader 编程与创意效果](#第七章shader-编程与创意效果)
    - [7.1 Shader 基础概念](#71-shader-基础概念)
    - [7.2 内置材质与 Effect](#72-内置材质与-effect)
    - [7.3 自定义 Shader 语法（GLSL）](#73-自定义-shader-语法glsl)
    - [7.4 创意效果一：溶解效果](#74-创意效果一溶解效果)
    - [7.5 创意效果二：水面波纹效果](#75-创意效果二水面波纹效果)
    - [7.6 创意效果三：扫光/流光效果](#76-创意效果三扫光流光效果)
    - [7.7 创意效果四：模糊与毛玻璃效果](#77-创意效果四模糊与毛玻璃效果)
    - [7.8 创意效果五：全屏后处理特效](#78-创意效果五全屏后处理特效)
    - [7.9 Shader 调试技巧](#79-shader-调试技巧)
    - [7.10 创意效果六：马赛克/像素化效果](#710-创意效果六马赛克像素化效果)
    - [7.11 创意效果七：描边效果](#711-创意效果七描边效果)
    - [7.12 创意效果八：色相/饱和度/明度调整](#712-创意效果八色相饱和度明度调整)
    - [本章小技巧](#本章小技巧-6)
  - [第八章：3D 开发基础](#第八章3d-开发基础)
    - [8.1 3D 场景与节点](#81-3d-场景与节点)
      - [2D vs 3D 节点的区别](#2d-vs-3d-节点的区别)
      - [3D 坐标系](#3d-坐标系)
    - [8.2 模型导入与 Mesh](#82-模型导入与-mesh)
      - [导入 3D 模型](#导入-3d-模型)
      - [MeshRenderer 和 MeshFilter](#meshrenderer-和-meshfilter)
      - [程序化创建 Mesh](#程序化创建-mesh)
    - [8.3 3D 相机](#83-3d-相机)
      - [创建和配置相机](#创建和配置相机)
      - [相机控制脚本](#相机控制脚本)
      - [多相机渲染](#多相机渲染)
    - [8.4 光照系统](#84-光照系统)
      - [光源类型对比](#光源类型对比)
      - [创建和配置光源](#创建和配置光源)
      - [光照代码示例](#光照代码示例)
      - [环境光设置](#环境光设置)
      - [阴影设置](#阴影设置)
    - [8.5 材质系统](#85-材质系统)
      - [内置材质类型](#内置材质类型)
      - [创建和使用材质](#创建和使用材质)
      - [PBR 材质核心属性](#pbr-材质核心属性)
      - [代码动态修改材质](#代码动态修改材质)
    - [8.6 天空盒](#86-天空盒)
      - [设置天空盒](#设置天空盒)
      - [创建程序化天空盒](#创建程序化天空盒)
    - [8.7 3D 物理与碰撞](#87-3d-物理与碰撞)
      - [启用 3D 物理](#启用-3d-物理)
      - [3D 刚体 (RigidBody)](#3d-刚体-rigidbody)
      - [3D 碰撞体](#3d-碰撞体)
      - [射线检测](#射线检测)
    - [8.8 简单 3D 示例：旋转立方体](#88-简单-3d-示例旋转立方体)
    - [8.9 3D 拾取与射线检测](#89-3d-拾取与射线检测)
    - [8.10 3D 粒子系统](#810-3d-粒子系统)
    - [8.11 LOD 与性能优化](#811-lod-与性能优化)
    - [本章小技巧](#本章小技巧-7)
  - [第九章：硬件能力与平台 API](#第九章硬件能力与平台-api)
    - [9.1 平台能力总览](#91-平台能力总览)
    - [9.2 麦克风（录音）](#92-麦克风录音)
      - [Web 平台](#web-平台)
      - [微信小游戏平台](#微信小游戏平台)
    - [9.3 摄像头](#93-摄像头)
      - [Web 平台](#web-平台-1)
      - [微信小游戏平台](#微信小游戏平台-1)
    - [9.4 NFC](#94-nfc)
      - [Web 平台](#web-平台-2)
      - [微信小游戏平台](#微信小游戏平台-2)
    - [9.5 蓝牙](#95-蓝牙)
      - [Web 平台](#web-平台-3)
      - [微信小游戏平台](#微信小游戏平台-3)
    - [9.6 统一平台适配层](#96-统一平台适配层)
    - [9.7 陀螺仪与加速度计](#97-陀螺仪与加速度计)
    - [9.8 震动反馈](#98-震动反馈)
    - [9.9 剪贴板与系统分享](#99-剪贴板与系统分享)
    - [本章小技巧](#本章小技巧-8)
  - [第十章：完整 Demo 开发 ——「星空消除」](#第十章完整-demo-开发-星空消除)
    - [10.1 Demo 策划案](#101-demo-策划案)
    - [10.2 项目搭建与资源准备](#102-项目搭建与资源准备)
    - [10.3 开始界面](#103-开始界面)
    - [10.4 游戏主界面与棋盘](#104-游戏主界面与棋盘)
    - [10.5 消除逻辑核心实现](#105-消除逻辑核心实现)
    - [10.6 分数与连击系统](#106-分数与连击系统)
    - [10.7 特效与动画](#107-特效与动画)
    - [10.8 音效与震动反馈](#108-音效与震动反馈)
    - [10.9 结束界面与结算](#109-结束界面与结算)
    - [10.10 构建发布](#1010-构建发布)
    - [10.11 性能优化要点](#1011-性能优化要点)
    - [10.12 微信小游戏常用 API](#1012-微信小游戏常用-api)
    - [10.13 完整项目架构设计模式](#1013-完整项目架构设计模式)
    - [10.14 数据持久化与存档系统](#1014-数据持久化与存档系统)
    - [本章小技巧](#本章小技巧-9)
  - [附录：常用快捷键与调试技巧](#附录常用快捷键与调试技巧)
    - [编辑器快捷键](#编辑器快捷键)
    - [调试技巧](#调试技巧)
  - [附录：游戏开发资源大全](#附录游戏开发资源大全)
    - [一、2D 图片与精灵（Sprite）](#一2d-图片与精灵sprite)
    - [二、3D 模型](#二3d-模型)
    - [三、纹理与材质（Texture \& Material）](#三纹理与材质texture--material)
    - [四、音频与音效（Audio \& SFX）](#四音频与音效audio--sfx)
    - [五、背景音乐（BGM）](#五背景音乐bgm)
    - [六、UI 素材与图标](#六ui-素材与图标)
    - [七、字体（Font）](#七字体font)
    - [八、游戏开发工具与生成器](#八游戏开发工具与生成器)
    - [九、灵感与学习参考](#九灵感与学习参考)
    - [十、资源使用注意事项](#十资源使用注意事项)
  - [总结](#总结)

---

## 第一章：快速上手

### 1.1 Cocos Creator 是什么

Cocos Creator 是 Cocos 引擎家族中的**一体化游戏开发编辑器**，基于 Cocos2d-x 底层，提供了完整的可视化编辑环境和脚本开发能力。它的核心特点：

- **免费开源**：MIT 协议，商业使用无需付费
- **跨平台发布**：一套代码可发布到 Web、iOS、Android、微信小游戏、抖音小游戏、鸿蒙等平台
- **组件化架构**：所有功能以"组件"形式挂载到节点上，灵活组合
- **TypeScript 脚本**：使用 TypeScript 编写逻辑，类型安全、开发体验好
- **强大的编辑器**：可视化场景编辑、动画编辑、粒子编辑、UI 编辑一站式完成

**适用场景**：2D 休闲游戏、中度游戏、小游戏、H5 游戏、交互应用等。

### 1.2 安装与创建项目

#### 安装 Cocos Dashboard

1. 访问官网 [cocos.com](https://www.cocos.com) 下载 **Cocos Dashboard**
2. 安装并启动 Dashboard
3. 在 Dashboard 中下载 Cocos Creator 版本（推荐 3.8.x LTS 长期支持版）

#### 创建项目

1. 点击 Dashboard 中的「新建项目」
2. 选择模板：
   - **空白项目（Empty）**：适合从零开始
   - **Hello World**：带基础示例代码
3. 填写项目名称和路径
4. 点击「创建并打开」

### 1.3 编辑器界面概览

打开项目后，你会看到以下主要区域：

```
+--------------------------------------------------+
|  顶部菜单栏（文件/编辑/节点/组件/项目/扩展/面板/帮助）     |
+--------+---------------------------+-------------+
| 层级    |                           |  属性检查器   |
| 管理器  |                           |  (Inspector) |
| (Node  |     场景编辑器（Scene）      |              |
|  Tree) |                           |  显示选中     |
|        |     可视化摆放、拖拽、       |  节点的所有   |
| 显示    |     预览游戏画面            |  属性和组件   |
| 场景中  |                           |              |
| 所有    |                           |  可修改      |
| 节点    |                           |  属性值      |
|        |                           |              |
+--------+---------------------------+-------------+
|  资源管理器（Assets）：显示项目所有资源文件            |
+--------------------------------------------------+
|  控制台（Console）：显示日志、警告、错误               |
+--------------------------------------------------+
```

**关键面板说明**：

| 面板 | 功能 |
|------|------|
| **层级管理器** | 树状显示场景中所有节点，可拖拽调整父子关系 |
| **场景编辑器** | 可视化编辑界面，支持拖拽、缩放、旋转节点 |
| **属性检查器** | 查看和修改选中节点的属性、组件参数 |
| **资源管理器** | 管理所有图片、音频、脚本、预制体等资源 |
| **控制台** | 查看运行日志和调试信息 |

### 1.4 第一个场景：Hello World

让我们创建一个简单的 Hello World 来熟悉基本操作：

**步骤 1：创建 Label 节点**

1. 在层级管理器中，右键点击 `Canvas` 节点
2. 选择「创建」 -> 「2D 对象」 -> 「Label」
3. 选中新创建的 Label 节点

**步骤 2：修改 Label 属性**

在属性检查器中修改 Label 组件属性：
- `String` 改为 `Hello Cocos Creator!`
- `Font Size` 设为 `48`
- `Color` 选择一个颜色

**步骤 3：创建脚本**

1. 在资源管理器中右键 `assets` 文件夹
2. 选择「创建」 -> 「TypeScript」
3. 命名为 `HelloWorld`
4. 双击打开，编写以下代码：

```typescript
import { _decorator, Component, Label, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('HelloWorld')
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
```

**步骤 4：挂载脚本**

1. 将 `HelloWorld.ts` 拖拽到 Label 节点上
2. 将 Label 节点拖拽到脚本组件的 `label` 属性框中

**步骤 5：运行预览**

点击编辑器顶部的「播放」按钮，即可在浏览器中预览效果 —— 文字会在屏幕上旋转。

### 1.5 项目结构最佳实践

一个规范的 Cocos Creator 项目目录结构如下：

```
assets/
├── scenes/            # 场景文件（.scene）
│   ├── main.scene     # 主场景/启动场景
│   ├── game.scene     # 游戏场景
│   └── loading.scene  # 加载场景
├── scripts/           # 脚本文件
│   ├── manager/       # 管理器类（单例）
│   │   ├── GameManager.ts
│   │   ├── AudioManager.ts
│   │   └── EventManager.ts
│   ├── ui/            # UI 相关脚本
│   │   ├── MainMenu.ts
│   │   └── HUD.ts
│   ├── game/          # 游戏逻辑
│   │   ├── Player.ts
│   │   └── Enemy.ts
│   └── utils/         # 工具类
│       ├── MathUtils.ts
│       └── ObjectPool.ts
├── prefabs/           # 预制体
│   ├── ui/            # UI 预制体
│   └── game/          # 游戏对象预制体
├── textures/          # 图片资源
│   ├── ui/
│   ├── characters/
│   └── effects/
├── audio/             # 音频资源
│   ├── bgm/
│   └── sfx/
├── animations/        # 动画剪辑
├── materials/         # 材质/Effect
├── fonts/             # 字体文件
└── resources/         # 动态加载资源（必须在此目录下）
    ├── config/        # 配置文件（JSON/CSV）
    └── ...            # 其他需要动态加载的资源
```

> **预制体（Prefab）**：预制体是节点的**模板/蓝图**，将配置好的节点（挂载了脚本、设置了属性）拖入资源管理器即可生成。子弹、敌人、道具等需要重复生成的对象都应做成预制体，通过 `instantiate()` 批量实例化。详见 [2.4 预制体](#24-预制体prefab)。

**命名规范建议**：

| 类型 | 规范 | 示例 |
|------|------|------|
| 场景文件 | 小写+下划线 | `main.scene`, `game_level1.scene` |
| 脚本文件 | PascalCase | `PlayerController.ts`, `GameManager.ts` |
| 预制体 | PascalCase | `Enemy.prefab`, `Bullet.prefab` |
| 图片资源 | 小写+下划线 | `icon_coin.png`, `bg_main.png` |
| 音频资源 | 小写+下划线 | `bgm_theme.mp3`, `sfx_click.wav` |

**资源管理原则**：

1. **静态资源**（场景直接引用）放在 `assets/` 下对应目录
2. **动态资源**（代码加载）放在 `assets/resources/` 下
3. **大型资源包**使用 Asset Bundle 分包，放在 `assets/` 根目录下

### 1.6 编辑器高级技巧

**快捷键增强**：

| 快捷键（Windows） | 快捷键（Mac） | 功能 |
|--------|--------|------|
| `Ctrl+Shift+F` | `Cmd+Shift+F` | 对齐视图（将选中节点移动到场景视图中心） |
| `Ctrl+P` | `Cmd+P` | 运行预览（在浏览器/模拟器中运行项目） |
| `Ctrl+Shift+P` | `Cmd+Shift+P` | 刷新预览（刷新已打开的预览窗口） |
| `Ctrl+1~9` | `Cmd+1~9` | 切换编辑器布局 |
| `Ctrl+Shift+N` | `Cmd+Shift+N` | 新建节点（在选中节点下） |
| `Alt+Click` | `Option+Click` | 在层级管理器中点击节点，场景视图聚焦该节点 |

**编辑器布局自定义**：

1. 菜单栏 → 面板 → 自定义布局
2. 拖拽面板标签重新排列
3. 保存布局方案：菜单栏 → 布局 → 保存布局

**批量操作技巧**：

```typescript
// 在控制台中批量操作节点
// 选中多个节点后，在属性检查器中修改的值会应用到所有选中节点

// 节点搜索：在层级管理器顶部的搜索框中输入名称
// 支持正则表达式搜索，如：Enemy\d+ 匹配 Enemy1, Enemy2...
```

**预览调试**：

- **浏览器预览**：点击播放按钮，自动打开浏览器
- **模拟器预览**：菜单栏 → 项目 → 预览 → 选择模拟器类型
- **设备预览**：扫码在真机上预览（需在同一局域网）

### 1.7 构建发布高级配置

**构建面板关键设置**（菜单栏 → 项目 → 构建发布）：

| 配置项 | 说明 | 建议值 |
|--------|------|--------|
| 主包压缩类型 | 减小包体积 | 微信小游戏选「合并依赖」 |
| MD5 Cache | 文件名加 hash，解决缓存问题 | 开启 |
| 内联所有 SpriteFrame | 减少 DrawCall | 根据项目情况开启 |
| 打包自动图集 | 自动合并散图 | 开启 |
| 剔除未使用的资源 | 减小包体积 | 开启 |
| Source Map | 调试用，映射编译后代码 | 开发开启，发布关闭 |

**平台特定配置**：

```javascript
// build-templates/wechatgame/game.json（微信小游戏模板）
{
    "deviceOrientation": "portrait",     // 屏幕方向
    "showStatusBar": false,              // 隐藏状态栏
    "networkTimeout": {
        "request": 10000,
        "connectSocket": 10000
    },
    "workers": "workers",
    "subpackages": [                      // 分包配置
        {
            "name": "level1",
            "root": "assets/level1/"
        }
    ]
}
```

**多平台同时构建**：

1. 在构建面板中点击「新建构建任务」
2. 选择不同平台，分别配置
3. 点击「构建」可同时构建多个平台

### 本章小技巧

**1. 善用 Dashboard 版本管理**：Dashboard 支持同时安装多个 Creator 版本，建议保留一个 LTS 版本用于正式项目，同时安装最新版本尝鲜新功能。项目打开时 Dashboard 会自动匹配对应版本。

**2. 编辑器布局自定义**：拖动面板标签可自由组合工作区布局，布局完成后点击顶部菜单「面板 > 保存布局」可保存当前布局方案，方便在不同开发阶段（编码、UI 编辑、动画编辑）间快速切换。

**3. 场景预览快捷键**：在编辑器中按 `Ctrl+P`（Mac: `Cmd+P`）可运行预览，按 `Ctrl+Shift+P`（Mac: `Cmd+Shift+P`）可刷新已打开的预览窗口，无需重新编译。

**4. 构建模板复用**：在 `settings/` 目录下创建 `builder.json` 可预设构建配置，团队成员共享该文件可以保持一致的构建参数，避免每次手动配置。

**5. 创建项目时选对模板**：空白项目适合从零开发，Hello World 模板适合快速验证某个功能。如果做小游戏，可以先创建空白项目，再手动添加所需的最小依赖，避免模板自带冗余代码。

---

## 第二章：核心概念

### 2.1 节点树（Node Tree）

Cocos Creator 中，**一切皆节点**。场景由节点构成树状结构，类似 HTML 的 DOM 树。

```
场景 (Scene)
└── Canvas（画布根节点）
    ├── Background（背景）
    ├── Player（玩家）
    │   ├── Body（身体精灵）
    │   └── Weapon（武器精灵）
    ├── Enemy_1（敌人1）
    ├── Enemy_2（敌人2）
    └── UI_Layer（UI层）
        ├── ScoreLabel（分数文本）
        └── PauseButton（暂停按钮）
```

**关键特性**：

- **父子关系**：子节点跟随父节点移动、旋转、缩放
- **变换继承**：子节点的世界坐标 = 父节点世界坐标 + 自身本地坐标
- **激活状态**：`active` 属性控制节点是否可见和参与逻辑

**常用节点操作 API**：

```typescript
// 创建节点
const newNode = new Node('MyNode');
this.node.addChild(newNode);  // 添加为子节点

// 查找节点
const child = this.node.getChildByName('Enemy');
const found = find('Canvas/Player');  // 路径查找（尽量避免，性能差）

// 移除节点
child.removeFromParent();  // 从父节点移除
child.destroy();           // 销毁节点

// 激活状态
child.active = false;  // 隐藏节点
```

### 2.2 组件系统（Component）

组件是 Cocos Creator 的核心设计模式 —— **组合优于继承**。每个节点可以挂载多个组件，每个组件负责一个独立功能。

**常见内置组件**：

| 组件 | 功能 |
|------|------|
| `UITransform` | 控制节点大小（width/height） |
| `Sprite` | 显示图片 |
| `Label` | 显示文字 |
| `Button` | 按钮交互 |
| `Animation` | 关键帧动画 |
| `RigidBody2D` | 2D 刚体物理 |
| `BoxCollider2D` | 矩形碰撞体 |
| `AudioSource` | 音频播放 |

**添加组件**：选中节点，在属性检查器底部点击「添加组件」，选择对应组件。

**创建自定义组件**：

```typescript
import { _decorator, Component } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('MyComponent')
export class MyComponent extends Component {
    // @property 装饰器：让属性在编辑器中可见可编辑
    @property
    speed: number = 100;

    @property
    isAlive: boolean = true;

    start() {
        // 初始化逻辑
    }

    update(deltaTime: number) {
        // 每帧执行
    }
}
```

**`@property` 进阶用法**：

```typescript
// 引用其他组件类型（在编辑器中可拖拽赋值）
@property(Sprite)
mySprite: Sprite = null;

// 引用预制体/节点
@property(Prefab)
bulletPrefab: Prefab = null;

// 引用节点
@property(Node)
targetNode: Node = null;

// 带范围限制的数值
@property({
    type: CCInteger,
    range: [0, 100, 1],
    slide: true
})
health: number = 100;

// 下拉选项
@property({ type: CCString })
name: string = 'default';

// 工具提示
@property({ tooltip: '移动速度，单位：像素/秒' })
speed: number = 200;
```

### 2.3 场景（Scene）

场景是游戏中的一个独立界面或关卡。一个 Cocos Creator 项目可以有多个场景。

**场景操作**：

```typescript
import { director } from 'cc';

// 加载并切换场景
director.loadScene('GameScene');

// 预加载场景（不立即切换）
director.preloadScene('GameScene', () => {
    console.log('场景预加载完成');
});

// 获取当前场景
const currentScene = director.getScene();
```

**场景生命周期**：

```
场景加载 → onLoad → start → update（每帧） → onDestroy → 场景卸载
```

### 2.4 预制体（Prefab）

预制体是节点的**模板**，可以像蓝图一样被反复实例化使用。子弹、敌人、道具等需要重复生成的对象都应该做成预制体。

**创建预制体（编辑器拖拽，Cocos Creator 3.8.8）**：

1. **准备节点**：在层级管理器中创建并配置好一个节点（如 `Bullet`），给它挂载脚本组件、Sprite、设置好位置/缩放/锚点等属性
2. **拖拽到资源管理器**：选中该节点，直接拖到资源管理器的 `assets/prefabs/` 目录下
3. **生成预制体**：松开鼠标后，资源管理器出现一个**蓝色预制体图标**（`.prefab` 文件），即创建成功
4. **确认关联**：原层级管理器中的节点会变成蓝色，表示它已是该预制体的实例；删除该场景节点不影响 `.prefab` 文件
5. **重命名规范**：建议按 PascalCase 重命名，如 `Bullet.prefab`、`Enemy.prefab`

> **小技巧**：也可在资源管理器空白处右键 → 「创建」→「预制体」，生成一个空的 `.prefab`，再双击在编辑器中搭建内容。

**创建预制体（代码方式）**：

运行时通过 `instantiate()` 实例化预制体，前提是拿到预制体资源（`Prefab`）。两种拿资源的方式：

```typescript
import { _decorator, Component, Prefab, instantiate, resources } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('BulletManager')
export class BulletManager extends Component {
    // 方式一：最常用 —— 在编辑器里把 .prefab 资源拖到该属性上
    @property(Prefab)
    bulletPrefab: Prefab = null;

    // 方式二：运行时动态加载 —— 预制体必须放在 assets/resources/ 目录下
    loadPrefab() {
        resources.load('prefabs/bullet', Prefab, (err, prefab) => {
            if (err) {
                console.error('加载预制体失败', err);
                return;
            }
            this.bulletPrefab = prefab;
        });
    }

    fire() {
        // 实例化预制体
        const bullet = instantiate(this.bulletPrefab);
        bullet.setPosition(0, 200, 0);
        this.node.addChild(bullet);   // 加入场景
    }
}
```

**使用预制体**：

```typescript
import { _decorator, Component, Prefab, instantiate, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('BulletManager')
export class BulletManager extends Component {
    @property(Prefab)
    bulletPrefab: Prefab = null;

    @property(Node)
    bulletParent: Node = null;  // 生成的子弹的父节点

    fire() {
        // 实例化预制体
        const bullet = instantiate(this.bulletPrefab);
        // 设置位置
        bullet.setPosition(0, 200, 0);
        // 添加到场景
        this.bulletParent.addChild(bullet);
    }
}
```

### 2.5 坐标系统与锚点

#### Canvas 坐标系

Cocos Creator 的 Canvas 使用**设计分辨率**，默认 960x640。实际运行时引擎会自动适配。

- X 轴：向右为正
- Y 轴：向上为正
- 原点（0, 0）：Canvas 中心

#### 锚点（Anchor）

锚点（也叫**基准点**）决定节点的"基准点"位置，范围 (0, 0) 到 (1, 1)。**通俗理解：锚点就是节点上被你"捏住"的那一点**——定位、缩放、旋转都以它为参照。

想象节点是一张纸片，锚点就是纸片上被捏住的位置：

- 设置 `position`，其实是把**锚点**移动到目标坐标
- 缩放、旋转，也是围绕**锚点**进行的

锚点值是相对自身宽高的比例（不是像素），所以 `0.5` 永远表示"宽高的一半"：

```
(0, 1) 左上    (0.5, 1) 中上    (1, 1) 右上
(0, 0.5) 左中  (0.5, 0.5) 中心  (1, 0.5) 右中
(0, 0) 左下    (0.5, 0) 中下    (1, 0) 右下
```

**示例**：一个 100x100 的方块，设置 `position = (100, 0)`：

- 锚点 `(0.5, 0.5)`：方块**中心**落在 (100, 0)，方块占据 x 从 50 到 150
- 锚点 `(0, 0)`：方块**左下角**落在 (100, 0)，方块占据 x 从 100 到 200

**设置锚点**：

```typescript
const uiTransform = this.node.getComponent(UITransform);
uiTransform.setAnchorPoint(0.5, 0.5);  // 中心对齐
uiTransform.setAnchorPoint(0, 1);      // 左上角对齐
```

> **要点**：锚点 ≠ 节点位置。`position` 决定"锚点在哪里"，锚点决定"节点整体怎么贴到那个位置"。UI 节点默认锚点是 `(0.5, 0.5)`（中心），这也是为什么 Canvas 设计分辨率中心是 `(0,0)` 时，默认生成的节点都能居中显示。布局（Widget）、旋转、缩放、父子对齐都会参考锚点。

### 2.6 渲染排序与层级

**同级节点的渲染顺序**由 `siblingIndex` 决定，值越大越靠上（后渲染）。

```typescript
// 将节点移到最上层
node.setSiblingIndex(node.parent.children.length - 1);

// 移到最下层
node.setSiblingIndex(0);

// 移到指定节点下方
node.setSiblingIndex(targetNode.getSiblingIndex());
```

**不同父节点的渲染顺序**通过 `priority` 属性控制（仅对 Canvas 的子节点有效，如 UI 层）。

### 2.7 渲染管线简介

了解渲染管线有助于理解性能瓶颈和优化方向。

**Cocos Creator 3.x 渲染流程**：

```
场景遍历 → 视锥体裁剪 → 渲染排序 → 合批处理 → GPU 绘制
```

- **视锥体裁剪（Frustum Culling）**：自动剔除屏幕外的物体，不提交绘制
- **渲染排序**：按材质、深度、透明度排序，减少状态切换
- **合批处理（Batching）**：将相同材质的多个物体合并为一次 DrawCall

**DrawCall 优化原则**：

```typescript
// 1. 使用图集（SpriteAtlas）合并散图，相同图集的 Sprite 可合批
// 2. 相同材质的节点放在渲染树的相邻位置
// 3. 避免在合批节点之间插入不同材质的节点

// 查看 DrawCall 数量
import { director } from 'cc';
console.log('DrawCall:', director.root.device.numDrawCalls);
```

**渲染模式**：

| 模式 | 说明 | 适用场景 |
|------|------|----------|
| 前向渲染 | 每个物体逐个光源计算 | 光源少的场景 |
| 延迟渲染 | 先存几何信息再统一光照 | 大量动态光源 |

### 2.8 性能监控与调试面板

**内置 Profiler**：

```typescript
import { profiler } from 'cc';

// 显示性能面板（FPS、DrawCall、渲染耗时等）
profiler.showStats();

// 隐藏性能面板
profiler.hideStats();

// 性能面板显示内容：
// - FPS: 帧率（60 为流畅，低于 30 需优化）
// - Frame Time: 每帧耗时（ms），应低于 16.67ms
// - Draw Calls: 绘制调用次数（越低越好）
// - Vertices: 顶点数
// - Triangles: 三角形数
// - Logic: 逻辑耗时
// - Render: 渲染耗时
```

**自定义性能标记**：

```typescript
// 测量某段代码的耗时
const start = performance.now();
// ... 要测量的代码 ...
const end = performance.now();
console.log(`耗时: ${(end - start).toFixed(2)}ms`);

// Cocos 内置性能计数器
import { game } from 'cc';
console.log('总帧数:', game.totalFrameCount);
console.log('当前帧耗时:', game.deltaTime * 1000, 'ms');
```

**内存监控**：

```typescript
// 查看资源占用
import { assetManager } from 'cc';

// 查看已加载的资源数量
const assets = assetManager.assets;
console.log('已加载资源数:', assets.count);

// 强制垃圾回收（仅开发调试用）
if (typeof globalThis.gc === 'function') {
    globalThis.gc();
}
```

### 2.9 场景管理高级技巧

**场景切换与过渡**：

```typescript
import { director } from 'cc';

// 预加载场景（后台加载，不立即切换）
director.preloadScene('Game', (completedCount, totalCount) => {
    console.log(`加载进度: ${completedCount}/${totalCount}`);
}, (err) => {
    if (err) {
        console.error('场景预加载失败:', err);
        return;
    }
    console.log('场景已就绪，可随时切换');
});

// 使用加载场景实现平滑过渡
// 1. 创建一个 Loading 场景（显示进度条）
// 2. 先切换到 Loading 场景
// 3. 在 Loading 场景中加载目标场景
// 4. 加载完成后切换到目标场景

// LoadingScene.ts
async switchToScene(targetScene: string) {
    director.loadScene('Loading');  // 先进入加载界面

    // 等待一帧，确保 Loading 场景已显示
    await new Promise(resolve => this.scheduleOnce(resolve, 0));

    // 加载目标场景
    director.preloadScene(targetScene, (completed, total) => {
        this.progressBar.progress = completed / total;
    }, (err) => {
        if (!err) {
            director.loadScene(targetScene);
        }
    });
}
```

**常驻节点（跨场景不销毁）**：

```typescript
import { director, game } from 'cc';

// 添加常驻节点（场景切换时不销毁）
game.addPersistRootNode(this.node);

// 或在场景加载前设置自动常驻
director.addPersistRootNode(this.node);

// 注意：常驻节点不会被场景切换销毁，但只应有一个实例
// 通常用于 GameManager、AudioManager 等全局管理器
```

### 本章小技巧

**1. 节点树命名规范**：给节点取有意义的名字，避免默认的 `Node-001`、`Sprite-002`。推荐使用 PascalCase（如 `PlayerController`、`EnemySpawner`）或中文（如 `玩家节点`、`敌人容器`），方便在层级管理器中快速定位。

**2. 组件查找缓存**：在 `start()` 中缓存 `getComponent()` 的结果，避免在 `update()` 中重复调用。`getComponent()` 有性能开销，高频调用会影响帧率。

**3. 预制体变体技巧**：创建预制体变体后，修改原预制体的属性不会影响变体中已覆盖的属性。利用这个特性，可以为同一类对象创建不同外观的变体，同时保持逻辑脚本一致。

**4. 渲染排序调试**：当 UI 元素显示层级不对时，先检查节点在层级管理器中的顺序（同级节点下方渲染在上方），再检查 `priority` 属性值。可以使用 `cc.director.getScene().renderScene.debugRoot` 查看渲染树结构。

**5. 场景切换过渡**：使用 `director.loadScene()` 切换场景时，第二个参数可以传入回调函数，在回调中初始化新场景逻辑。避免在 `onLoad()` 中做过于复杂的初始化，防止场景切换卡顿。

---

## 第三章：脚本编程

### 3.1 TypeScript 快速入门

Cocos Creator 使用 TypeScript 作为脚本语言。如果你熟悉 JavaScript，TypeScript 就是**加了类型注解的 JS**。

**基础类型**：

```typescript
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
```

**接口（Interface）**：

```typescript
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
```

**类（Class）**：

```typescript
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
```

### 3.2 组件脚本基础

所有脚本都继承自 `Component`，使用 `@ccclass` 装饰器注册：

```typescript
import { _decorator, Component } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('PlayerController')
export class PlayerController extends Component {
    // 属性面板可见
    @property
    moveSpeed: number = 200;

    // 私有属性（面板不可见）
    private _direction: number = 1;

    // 获取同级组件
    private sprite: Sprite = null;

    onLoad() {
        this.sprite = this.getComponent(Sprite);
        // 或获取子节点组件
        // this.sprite = this.node.getChildByName('Sprite').getComponent(Sprite);
    }
}
```

**获取组件的多种方式**：

```typescript
// 1. 获取自身组件（最常用）
this.getComponent(Sprite);
// 等价写法：this.node.getComponent(Sprite);

// 2. 获取父节点组件
this.node.parent.getComponent(UITransform);

// 3. 获取子节点组件（先按名字查子节点，再取组件）
this.node.getChildByName('Label').getComponent(Label);

// 4. 从子节点（含自身，递归向下）中查找第一个匹配的组件
this.node.getComponentInChildren(Animation);

// 5. 从父节点（递归向上）中查找第一个匹配的组件
//    注意：Node.getComponentInParent() 是 Cocos Creator 4.x 才有的 API，
//    3.8.8 的 Node / Component 都没有这个方法，需要自行向上遍历：
import { Node, Component } from 'cc';

function getComponentInParent<T extends Component>(node: Node, type: new (...args: any[]) => T): T | null {
    let cur: Node | null = node;   // 含自身；若想从父节点开始找，改成 node.parent
    while (cur) {
        const comp = cur.getComponent(type);
        if (comp) return comp;
        cur = cur.parent;          // 逐级向上
    }
    return null;
}

// 用法：
const sprite = getComponentInParent(this.node, Sprite);

// 6. 获取同节点上的所有同类型组件（返回数组）
this.node.getComponents(Sprite);

// 7. 从子节点（含自身，递归向下）获取所有同类型组件（返回数组）
this.node.getComponentsInChildren(Animation);
```

**注意事项**：

1. **判空保护**：`getComponent()` 找不到组件时返回 `null`，直接调用其属性会报错。建议先判空：
   ```typescript
   const sprite = this.getComponent(Sprite);
   if (sprite) {
       // 安全使用
   }
   ```

2. **组件必须已挂载**：`getComponent()` 只能获取节点上已经添加的组件。若组件尚未挂载，会返回 `null`。

3. **递归查找有性能开销**：`getComponentInChildren` / `getComponentsInChildren` 以及向上遍历父节点都会遍历节点树，高频调用（如 `update()` 中）会影响性能。尽量在 `onLoad()` / `start()` 中一次性获取并缓存。

4. **命名查找的脆弱性**：`getChildByName('Label')` 依赖子节点名称，节点改名或层级调整后容易失效，需保持命名稳定。

5. **缓存结果**：在 `start()` 中缓存 `getComponent()` 的结果，避免在 `update()` 中重复调用，减少性能开销（同上文第 920 行“组件查找缓存”）。

6. **向上遍历的注意点**：上面的 `getComponentInParent` 辅助函数从当前节点开始查找（含自身）。若希望先找父节点再向上，把 `cur = node` 改为 `cur = node.parent` 即可。注意区分查找起点，避免拿到自身组件。

7. **泛型与字符串写法**：`getComponent` 支持传入组件类（`getComponent(Sprite)`）或类名字符串（`getComponent('Sprite')`）。类名写法适用于动态加载、字符串拼接的场景，但编译器无法做类型检查，易写错，推荐优先使用类。

### 3.3 生命周期回调

Cocos Creator 组件有严格的生命周期，理解顺序很重要：

```typescript
import { _decorator, Component } from 'cc';
const { ccclass } = _decorator;

@ccclass('LifecycleDemo')
export class LifecycleDemo extends Component {

    // 1. 最先调用，组件被加载时执行（只执行一次）
    //    此时场景中所有节点的 onLoad 不一定都执行完毕
    onLoad() {
        console.log('1. onLoad: 组件加载');
    }

    // 2. onLoad 之后调用（只执行一次）
    //    此时所有节点的 onLoad 都已执行完毕，可以安全访问其他节点
    start() {
        console.log('2. start: 开始');
    }

    // 3. 每帧调用，参数 deltaTime 是上一帧到当前帧的时间间隔（秒）
    update(deltaTime: number) {
        // 移动逻辑等
        this.node.setPosition(
            this.node.position.x + 100 * deltaTime,
            this.node.position.y,
            this.node.position.z
        );
    }

    // 4. 每帧在 update 之后调用
    lateUpdate(deltaTime: number) {
        // 适合在 update 之后做跟随、相机跟踪等
    }

    // 5. 组件被销毁时调用
    onDestroy() {
        console.log('5. onDestroy: 组件销毁');
    }

    // 6. 组件被启用时（active 从 false 变为 true）
    onEnable() {
        console.log('onEnable: 组件启用');
    }

    // 7. 组件被禁用时（active 从 true 变为 false）
    onDisable() {
        console.log('onDisable: 组件禁用');
    }
}
```

**完整生命周期顺序**：

```
组件首次激活：
  onLoad → onEnable → start → update（循环）→ lateUpdate（循环）

组件禁用再启用：
  onDisable → onEnable → update（恢复循环）

组件销毁：
  onDisable → onDestroy
```

### 3.4 常用 API 速查

#### 节点变换

```typescript
// 位置
this.node.setPosition(x, y, z);
this.node.position;  // Vec3 { x, y, z }
this.node.setPosition(100, 200);  // z 默认 0

// 旋转（欧拉角，度数）
this.node.setRotationFromEuler(0, 0, 45);  // 绕 Z 轴旋转 45 度
this.node.eulerAngles;  // Vec3

// 缩放
this.node.setScale(1.5, 1.5, 1);
this.node.scale;  // Vec3

// 不透明度(节点存在Sprite组件)
const sprite = this.node.getComponent(Sprite);
sprite.color = new Color(255, 255, 255, 128);  // RGBA，128 为半透明

// 一次性设置透明度(节点存在UIOpacity组件)
const uiOpacity = this.node.getComponent(UIOpacity);  // 需要先添加 UIOpacity 组件
uiOpacity.opacity = 128;  // 0-255
```

#### 数学工具

```typescript
import { Vec3, Vec2, math, tween, Quat } from 'cc';

// 向量运算
const v1 = new Vec3(1, 0, 0);
const v2 = new Vec3(0, 1, 0);
const sum = v1.add(v2);     // (1, 1, 0)
const dot = Vec3.dot(v1, v2);  // 点积

// 距离计算
const dist = Vec3.distance(posA, posB);

// 向量归一化
const dir = new Vec3(1, 1, 0).normalize();

// 随机数
const r = Math.random();                    // 0~1
const rInt = Math.floor(Math.random() * 10); // 0~9 整数
const rand = math.randomRangeInt(0, 10);    // 0~9 整数（内置方法）

// 插值
const lerped = math.lerp(a, b, 0.5);  // a 和 b 的中间值

// 角度与弧度
const radians = math.toRadian(180);  // PI
const degrees = math.toDegree(Math.PI);  // 180

// 角度转方向向量
const angle = 45 * Math.PI / 180;  // 转为弧度
const dirX = Math.cos(angle);
const dirY = Math.sin(angle);
```

### 3.5 事件系统

Cocos Creator 有两种事件机制：**节点事件**和**全局事件总线**。

#### 节点事件

```typescript
// 触摸事件
this.node.on(Node.EventType.TOUCH_START, this.onTouchStart, this);
this.node.on(Node.EventType.TOUCH_MOVE, this.onTouchMove, this);
this.node.on(Node.EventType.TOUCH_END, this.onTouchEnd, this);
this.node.on(Node.EventType.TOUCH_CANCEL, this.onTouchCancel, this);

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

// 鼠标事件（PC端）
this.node.on(Node.EventType.MOUSE_ENTER, this.onMouseEnter, this);
this.node.on(Node.EventType.MOUSE_LEAVE, this.onMouseLeave, this);

// 键盘事件（全局）
input.on(Input.EventType.KEY_DOWN, this.onKeyDown, this);
input.on(Input.EventType.KEY_UP, this.onKeyUp, this);

onKeyDown(event: EventKeyboard) {
    switch (event.keyCode) {
        case KeyCode.ARROW_LEFT:
            console.log('左箭头');
            break;
        case KeyCode.ARROW_RIGHT:
            console.log('右箭头');
            break;
        case KeyCode.SPACE:
            console.log('空格');
            break;
    }
}

// 移除事件监听（重要！防止内存泄漏）
onDestroy() {
    this.node.off(Node.EventType.TOUCH_START, this.onTouchStart, this);
    input.off(Input.EventType.KEY_DOWN, this.onKeyDown, this);
}
```

#### 全局事件总线（EventTarget）

用于跨组件、跨节点通信：

```typescript
import { EventTarget } from 'cc';

// 定义全局事件中心（放在单独文件中）
// GameEvent.ts
export const gameEvent = new EventTarget();

// --- 发送事件 ---
// Player.ts
import { gameEvent } from './GameEvent';
gameEvent.emit('score-changed', 100);  // 事件名 + 参数

// --- 监听事件 ---
// UIManager.ts
import { gameEvent } from './GameEvent';

onLoad() {
    gameEvent.on('score-changed', this.onScoreChanged, this);
}

onScoreChanged(score: number) {
    console.log('分数更新：', score);
    this.scoreLabel.string = score.toString();
}

onDestroy() {
    gameEvent.off('score-changed', this.onScoreChanged, this);
}
```

#### 事件绑定的多种方式

在 Cocos Creator 中，事件绑定（监听）主要有以下几种方式，选择哪种取决于你的场景：

| 方式 | 适用场景 |
|------|---------|
| `node.on()` | 绑定节点事件（默认不冒泡） |
| `input.on()` | 绑定全局输入事件（键盘/鼠标/触摸） |
| `node.on()` + 自定义事件 | 跨组件通信（向上/向下传递） |
| `EventTarget` 全局事件中心 | 跨场景、跨模块解耦通信 |
| `Button.clickEvents` | 在编辑器中可视化绑定按钮点击 |
| `node.emit()` / `node.dispatchEvent()` | 主动触发自定义事件 |

##### 1. `on` / `once` / `off` / `targetOff` —— 监听与移除

```typescript
import { _decorator, Component, Node } from 'cc';
const { ccclass } = _decorator;

@ccclass('EventBinding')
export class EventBinding extends Component {

    onLoad() {
        // on：持久监听（每次事件触发都会调用）
        this.node.on(Node.EventType.TOUCH_START, this.onTouch, this);

        // once：一次性监听（触发一次后自动移除，用于"只执行一次"的逻辑）
        this.node.once('game-start', this.onGameStart, this);

        // touch 事件即使只监听一次，也会被 Button 等组件正常消费
        this.node.once('tutorial-finished', () => {
            console.log('新手引导完成');
        });

        // 支持传递多个参数（事件名 + 额外参数）
        const param = { level: 1 };
        this.node.on('level-up', this.onLevelUp, this);
        this.node.emit('level-up', param);   // 触发时把参数传给回调
    }

    onTouch() { console.log('触摸'); }
    onGameStart() { console.log('游戏开始'); }
    onLevelUp(data: { level: number }) { console.log('升级到', data.level); }

    onDestroy() {
        // off：单个移除（必须与 on 传入相同的回调 + target）
        this.node.off(Node.EventType.TOUCH_START, this.onTouch, this);

        // targetOff：移除以 this 为 target 的所有监听（最省事，防止内存泄漏）
        this.node.targetOff(this);
    }
}
```

> **注意**：回调函数必须与 `on` 时是同一个函数引用，且 `this` 目标一致，`off` 才能正确移除。`targetOff(this)` 可以一键清理该组件注册的所有事件。

##### 2. `emit` / `dispatchEvent` —— 触发自定义事件

```typescript
// 方式一：emit —— 只通知"当前节点自身"注册的监听器（不传给子节点，也不向上冒泡）
this.node.emit('my-event', arg1, arg2);

// 方式二：dispatchEvent —— 主动派发并支持冒泡到父节点
import { EventCustom } from 'cc';
const evt = new EventCustom('my-event', true);  // 第二个参数 true = 允许冒泡
evt.detail = '自定义数据';
this.node.dispatchEvent(evt);

// 监听自定义事件
this.node.on('my-event', (arg1: any, arg2: any) => {
    console.log('收到自定义事件', arg1, arg2);
});
```

##### 3. 事件冒泡与捕获（核心概念）

节点事件默认会**从子节点向父节点冒泡**（bubbling）。`on` 默认监听**冒泡阶段**，若想监听捕获阶段需传第四个参数 `useCapture = true`。

```typescript
// 冒泡阶段（默认）：子节点触发 → 逐级向上传递给父节点
canvas.on('tap', this.onTap, this);   // 父节点也能收到子节点的 tap

// 捕获阶段：useCapture = true，从父节点向子节点传递
canvas.on('tap', this.onTapCapture, this, true);

// 在任意回调中停止事件继续传播
onTap(event: Event) {
    event.propagationStopped = true;   // 阻止冒泡到父节点
    // event.propagationImmediateStopped = true;  // 同时阻止同节点其他监听
}
```

**冒泡示意图**：

```
   Button（子）
      │ 触发事件
      ▼
    父节点1 ──► 父节点2 ──► ... ──► Canvas
      （逐级冒泡，可通过 propagationStopped 中断）
```

> **小结**：`emit` 只通知当前节点自身（用于同一节点上的多个脚本互相通信）；`dispatchEvent` 配合 `bubbles: true` 用于**向上冒泡**通知父节点；若需要**向下广播**给所有子节点，Cocos 没有内置 API，需手动遍历 `this.children` 后逐个 `emit`。三者（`on` / `emit` / `dispatchEvent`）配合可覆盖大多数场景。

##### 4. 在编辑器中绑定事件（Button 可视化绑定）

在属性检查器中选中 Button 节点，在 **Click Events** 列表中添加：

```
Click Events:
  [0]:
    Target: 拖入目标节点（挂载脚本的节点）
    Component: 选择脚本组件
    Handler: 选择要调用的方法
    CustomEventData: 传入的字符串参数（可选）
```

对应代码中即为 `Button.clickEvents`：

```typescript
import { Button, ComponentEvent } from 'cc';

// 通过代码添加编辑器式点击事件
btn.clickEvents.push(new ComponentEvent({
    target: this.node,
    component: 'MyComponent',
    handler: 'onBtnClick',
    customEventData: 'hello',
}));
```

**项目实战案例：给「TapTap」按钮绑定点击事件**

以项目中的 `TapTap` 按钮为例，完整流程如下：

**第 1 步：在脚本中写好回调方法**

回调方法形如 `方法名(event: Event, data: string)`，第一个参数是点击事件对象，第二个参数是你在编辑器里填的 `CustomEventData` 字符串：

```typescript
// scripts/game/NodeEvent.ts
onTapTapBtn(event: Event, data: string) {
    console.log('TapTap 点击了按钮', event, data);  // data = "hello"
}
```

**第 2 步：在属性检查器中选中 Button 节点的 `cc.Button` 组件**

在 **Click Events** 列表点击 `+` 号新增一项，然后依次填写：

| 字段 | 本项目实际填写 | 说明 |
|------|--------------|------|
| Target | 拖入挂载 `NodeEvent` 脚本的节点 | 事件回调所在的脚本节点 |
| Component | 选择 `NodeEvent` | 从该组件上找 `Handler` 方法 |
| Handler | 选择 `onTapTapBtn` | 下拉框里会列出该组件所有可用方法 |
| CustomEventData | 填 `hello` | 透传给回调的第二参数 `data` |

**第 3 步：运行预览，点击按钮**

控制台会打印 `TapTap 点击了按钮 [EventTouch] hello`，即 `event` 为点击事件、`data` 为填写的 `hello`。

> **经验**：`CustomEventData` 可实现"同一个按钮绑定多个不同数据"，例如关卡按钮 `1/2/3` 复用同一个回调，根据 `data` 区分进入第几关；`target` 与 `component` 必须和回调真实所在脚本一致，否则 `Handler` 下拉框为空、点击无效。

### 3.6 定时器与延迟调用

Cocos 3.8.8 中 `Component` 自带一套定时器，会随组件销毁自动清理，是首选方式。

```typescript
// ===== 方式一：Component 自带定时器（推荐） =====

// 延迟执行（只执行一次）
this.scheduleOnce(() => {
    console.log('1 秒后执行');
}, 1);  // 单位：秒

// 重复执行
this.schedule(() => {
    console.log('每秒执行一次');
}, 1);  // interval 间隔 1 秒

// 带重复次数的定时器：每 0.5 秒执行一次，重复 4 次（共执行 5 次）
this.schedule(() => {
    console.log('执行 5 次后自动停止');
}, 0.5, 4);

// ===== 单独取消某一个 schedule =====
// 注意：unschedule 必须传入"同一个函数引用"，所以不能写匿名函数，
// 要先把回调存成变量/成员方法，否则无法取消。
private _timerCb = () => {
    console.log('这个定时器之后会被单独取消');
};
this.schedule(this._timerCb, 1);   // 启动一个定时器
this.unschedule(this._timerCb);    // 只取消这一个，不影响其他定时器

// ===== 取消所有定时器 =====
this.unscheduleAllCallbacks();

// ===== 方式二：setTimeout / setInterval 风格 =====
// 注意：Cocos 3.8.8 的 macro 对象只有常量，没有 setTimeout（那是 Cocos 2.x 的写法）。
// 需要"延迟一次 + 可中途取消"的效果，用 scheduleOnce + unschedule 模拟即可：
private _onceCb = () => {
    console.log('延迟 2 秒执行（可取消）');
};
this.scheduleOnce(this._onceCb, 2);   // 相当于 setTimeout(2 秒)
if (/* 某种条件，需要取消 */) {
    this.unschedule(this._onceCb);     // 相当于 clearTimeout
}

// 若在某些平台确实要用全局 setTimeout，它会返回一个 id，用 clearTimeout 取消：
const timerId = setTimeout(() => {
    console.log('3 秒后执行（单位毫秒）');
}, 3000);
// clearTimeout(timerId);  // 取消该定时器
```

### 3.7 协程（Coroutine）

> Cocos Creator 3.x 中原生协程已被废弃，推荐使用 `async/await` 或 `tween` 实现异步逻辑。

```typescript
// 使用 async/await 实现延时
async playSequence() {
    console.log('第一步');
    await this.delay(1);  // 等待 1 秒
    console.log('第二步');
    await this.delay(0.5);
    console.log('第三步');
}

// 辅助延迟函数
delay(seconds: number): Promise<void> {
    return new Promise(resolve => {
        this.scheduleOnce(() => resolve(), seconds);
    });
}

// 使用 tween 实现序列动画
import { tween } from 'cc';

tween(this.node)
    .to(0.5, { position: new Vec3(100, 0, 0) })   // 0.5 秒移动到 (100, 0)
    .to(0.5, { scale: new Vec3(1.5, 1.5, 1) })    // 再 0.5 秒放大
    .to(0.3, { scale: new Vec3(1, 1, 1) })         // 0.3 秒恢复
    .call(() => console.log('序列完成'))            // 完成回调
    .start();
```

### 3.8 事件系统完整参考

#### 节点系统事件（Node.EventType）

| 事件类型 | 适用平台 | 触发时机 |
|---------|---------|---------|
| `TOUCH_START` | 移动端/PC触摸屏 | 手指按下 |
| `TOUCH_MOVE` | 移动端/PC触摸屏 | 手指滑动 |
| `TOUCH_END` | 移动端/PC触摸屏 | 手指抬起 |
| `TOUCH_CANCEL` | 移动端/PC触摸屏 | 触摸被系统中断（如来电） |
| `MOUSE_ENTER` | PC端 | 鼠标移入节点 |
| `MOUSE_LEAVE` | PC端 | 鼠标移出节点 |
| `MOUSE_MOVE` | PC端 | 鼠标在节点上移动 |
| `MOUSE_DOWN` | PC端 | 鼠标按下 |
| `MOUSE_UP` | PC端 | 鼠标抬起 |
| `MOUSE_WHEEL` | PC端 | 鼠标滚轮 |
| `TRANSFORM_CHANGED` | 全平台 | 节点位置/旋转/缩放改变 |
| `SIZE_CHANGED` | 全平台 | 节点尺寸改变 |
| `CHILD_ADDED` | 全平台 | 子节点被添加 |
| `CHILD_REMOVED` | 全平台 | 子节点被移除 |

#### 全局输入事件（Input.EventType）

| 事件类型 | 适用平台 | 触发时机 |
|---------|---------|---------|
| `KEY_DOWN` | PC端 | 键盘按下 |
| `KEY_PRESSING` | PC端 | 键盘持续按住 |
| `KEY_UP` | PC端 | 键盘抬起 |
| `MOUSE_DOWN` | PC端 | 全局鼠标按下 |
| `MOUSE_MOVE` | PC端 | 全局鼠标移动 |
| `MOUSE_UP` | PC端 | 全局鼠标抬起 |
| `MOUSE_WHEEL` | PC端 | 全局鼠标滚轮 |
| `TOUCH_START` | 移动端 | 全局触摸开始 |
| `TOUCH_MOVE` | 移动端 | 全局触摸移动 |
| `TOUCH_END` | 移动端 | 全局触摸结束 |
| `TOUCH_CANCEL` | 移动端 | 全局触摸取消 |
| `GAMEPAD_INPUT` | 手柄 | 手柄输入 |

#### 事件绑定完整示例

```typescript
import { _decorator, Component, Input, EventTouch, EventMouse, EventKeyboard, KeyCode, input } from 'cc';
const { ccclass } = _decorator;

@ccclass('InputExample')
export class InputExample extends Component {

    onLoad() {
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
```

### 3.9 手势识别系统

移动端需要处理多点触摸、手势识别等复杂交互。

```typescript
// GestureRecognizer.ts
import { _decorator, Component, EventTouch, Vec2 } from 'cc';
const { ccclass, property } = _decorator;

export enum GestureType {
    TAP,            // 点击
    DOUBLE_TAP,     // 双击
    LONG_PRESS,     // 长按
    SWIPE_LEFT,     // 左滑
    SWIPE_RIGHT,    // 右滑
    SWIPE_UP,       // 上滑
    SWIPE_DOWN,     // 下滑
    PINCH,          // 双指缩放
    DRAG,           // 拖拽
}

export interface GestureEvent {
    type: GestureType;
    position: Vec2;
    delta?: Vec2;
    scale?: number;
    duration?: number;
}

@ccclass('GestureRecognizer')
export class GestureRecognizer extends Component {
    @property doubleTapInterval: number = 0.3;
    @property longPressDuration: number = 0.5;
    @property swipeMinDistance: number = 50;

    onGesture: (event: GestureEvent) => void;

    private _touchStartPos: Vec2 = new Vec2();
    private _touchStartTime: number = 0;
    private _lastTapTime: number = 0;
    private _lastTapPos: Vec2 = new Vec2();
    private _isDragging: boolean = false;
    private _isLongPress: boolean = false;
    private _longPressTimer: number = 0;
    private _touches: Map<number, Vec2> = new Map();
    private _prevPinchDist: number = 0;

    onLoad() {
        this.node.on(Node.EventType.TOUCH_START, this.onTouchStart, this);
        this.node.on(Node.EventType.TOUCH_MOVE, this.onTouchMove, this);
        this.node.on(Node.EventType.TOUCH_END, this.onTouchEnd, this);
        this.node.on(Node.EventType.TOUCH_CANCEL, this.onTouchCancel, this);
    }

    onTouchStart(event: EventTouch) {
        const pos = event.getUILocation();
        this._touches.set(event.getID(), new Vec2(pos.x, pos.y));

        if (this._touches.size === 1) {
            this._touchStartPos.set(pos.x, pos.y);
            this._touchStartTime = Date.now();
            this._isDragging = false;
            this._isLongPress = false;
            this._longPressTimer = 0;
        } else if (this._touches.size === 2) {
            this._prevPinchDist = this._getPinchDist();
        }
    }

    onTouchMove(event: EventTouch) {
        const pos = event.getUILocation();
        this._touches.set(event.getID(), new Vec2(pos.x, pos.y));

        if (this._touches.size === 1) {
            const totalDelta = Vec2.distance(new Vec2(pos.x, pos.y), this._touchStartPos);
            if (totalDelta > 10 && !this._isDragging) {
                this._isDragging = true;
                this._isLongPress = false;
            }
            if (this._isDragging) {
                this.onGesture?.({
                    type: GestureType.DRAG,
                    position: new Vec2(pos.x, pos.y),
                    delta: new Vec2(event.getDelta().x, event.getDelta().y),
                });
            }
        } else if (this._touches.size === 2) {
            const dist = this._getPinchDist();
            this.onGesture?.({
                type: GestureType.PINCH,
                position: this._getPinchCenter(),
                scale: dist / Math.max(this._prevPinchDist, 1),
            });
            this._prevPinchDist = dist;
        }
    }

    onTouchEnd(event: EventTouch) {
        this._touches.delete(event.getID());

        if (this._touches.size === 0 && !this._isDragging) {
            const elapsed = (Date.now() - this._touchStartTime) / 1000;
            const pos = event.getUILocation();
            const endPos = new Vec2(pos.x, pos.y);

            if (this._isLongPress) return;

            if (elapsed < this.longPressDuration) {
                const timeSinceLast = (Date.now() - this._lastTapTime) / 1000;
                if (timeSinceLast < this.doubleTapInterval && Vec2.distance(this._lastTapPos, endPos) < 30) {
                    this.onGesture?.({ type: GestureType.DOUBLE_TAP, position: endPos });
                    this._lastTapTime = 0;
                } else {
                    const tapPos = endPos.clone();
                    this.scheduleOnce(() => {
                        this.onGesture?.({ type: GestureType.TAP, position: tapPos });
                    }, this.doubleTapInterval);
                }
                this._lastTapTime = Date.now();
                this._lastTapPos = endPos;
            }

            // 滑动检测
            const swipeDelta = Vec2.distance(endPos, this._touchStartPos);
            if (swipeDelta > this.swipeMinDistance) {
                const dx = endPos.x - this._touchStartPos.x;
                const dy = endPos.y - this._touchStartPos.y;
                if (Math.abs(dx) > Math.abs(dy)) {
                    this.onGesture?.({ type: dx > 0 ? GestureType.SWIPE_RIGHT : GestureType.SWIPE_LEFT, position: endPos });
                } else {
                    this.onGesture?.({ type: dy > 0 ? GestureType.SWIPE_UP : GestureType.SWIPE_DOWN, position: endPos });
                }
            }
        }
        if (this._touches.size < 2) this._prevPinchDist = 0;
    }

    onTouchCancel(event: EventTouch) {
        this._touches.delete(event.getID());
        this._isDragging = false;
        this._isLongPress = false;
    }

    update(dt: number) {
        if (this._touches.size === 1 && !this._isDragging && !this._isLongPress) {
            this._longPressTimer += dt;
            if (this._longPressTimer >= this.longPressDuration) {
                this._isLongPress = true;
                this.onGesture?.({ type: GestureType.LONG_PRESS, position: this._touchStartPos.clone(), duration: this._longPressTimer });
            }
        }
    }

    private _getPinchDist(): number {
        const pts = Array.from(this._touches.values());
        return pts.length < 2 ? 0 : Vec2.distance(pts[0], pts[1]);
    }
    private _getPinchCenter(): Vec2 {
        const pts = Array.from(this._touches.values());
        return pts.length < 2 ? new Vec2() : new Vec2((pts[0].x + pts[1].x) / 2, (pts[0].y + pts[1].y) / 2);
    }

    onDestroy() {
        this.node.off(Node.EventType.TOUCH_START, this.onTouchStart, this);
        this.node.off(Node.EventType.TOUCH_MOVE, this.onTouchMove, this);
        this.node.off(Node.EventType.TOUCH_END, this.onTouchEnd, this);
        this.node.off(Node.EventType.TOUCH_CANCEL, this.onTouchCancel, this);
    }
}
```

### 3.10 统一输入管理器（跨平台输入兼容）

移动端和 PC 端的输入差异很大，以下管理器统一两端接口，一套代码同时兼容：

```typescript
// UnifiedInputManager.ts
import { _decorator, Component, Vec2, EventTouch, EventMouse, EventKeyboard, KeyCode, input, Input, sys } from 'cc';
const { ccclass, property } = _decorator;

export interface UnifiedInput {
    primaryPosition: Vec2;    // 主指针位置
    isPressed: boolean;       // 是否正在按下
    isDown: boolean;          // 本帧刚按下
    isUp: boolean;            // 本帧刚抬起
    delta: Vec2;              // 位移增量
    pointerCount: number;     // 指针数量
    keys: Set<KeyCode>;       // 键盘按住状态
    keysDown: Set<KeyCode>;   // 本帧按下的键
    keysUp: Set<KeyCode>;     // 本帧抬起的键
    scrollDelta: number;      // 滚轮增量
    platform: 'mobile' | 'desktop';
}

@ccclass('UnifiedInputManager')
export class UnifiedInputManager extends Component {
    private _input: UnifiedInput = {
        primaryPosition: new Vec2(),
        isPressed: false, isDown: false, isUp: false,
        delta: new Vec2(), pointerCount: 0,
        keys: new Set(), keysDown: new Set(), keysUp: new Set(),
        scrollDelta: 0, platform: 'desktop',
    };

    onLoad() {
        this._input.platform = sys.isMobile ? 'mobile' : 'desktop';
        if (this._input.platform === 'mobile') {
            input.on(Input.EventType.TOUCH_START, this._onTouchStart, this);
            input.on(Input.EventType.TOUCH_MOVE, this._onTouchMove, this);
            input.on(Input.EventType.TOUCH_END, this._onTouchEnd, this);
        } else {
            input.on(Input.EventType.MOUSE_DOWN, this._onMouseDown, this);
            input.on(Input.EventType.MOUSE_MOVE, this._onMouseMove, this);
            input.on(Input.EventType.MOUSE_UP, this._onMouseUp, this);
            input.on(Input.EventType.MOUSE_WHEEL, this._onMouseWheel, this);
            input.on(Input.EventType.KEY_DOWN, this._onKeyDown, this);
            input.on(Input.EventType.KEY_UP, this._onKeyUp, this);
        }
    }

    private _onTouchStart(e: EventTouch) {
        const p = e.getUILocation();
        this._input.primaryPosition.set(p.x, p.y);
        this._input.isPressed = true; this._input.isDown = true;
        this._input.pointerCount = e.getTouches().length;
    }
    private _onTouchMove(e: EventTouch) {
        const p = e.getUILocation();
        this._input.primaryPosition.set(p.x, p.y);
        this._input.delta.set(e.getDelta().x, e.getDelta().y);
        this._input.pointerCount = e.getTouches().length;
    }
    private _onTouchEnd(e: EventTouch) {
        this._input.isPressed = false; this._input.isUp = true;
        this._input.pointerCount = e.getTouches().length;
    }

    private _onMouseDown(e: EventMouse) {
        const p = e.getUILocation();
        this._input.primaryPosition.set(p.x, p.y);
        this._input.isPressed = true; this._input.isDown = true;
        this._input.pointerCount = 1;
    }
    private _onMouseMove(e: EventMouse) {
        const p = e.getUILocation();
        this._input.primaryPosition.set(p.x, p.y);
        this._input.delta.set(e.getDelta().x, e.getDelta().y);
    }
    private _onMouseUp(e: EventMouse) {
        this._input.isPressed = false; this._input.isUp = true;
        this._input.pointerCount = 0;
    }
    private _onMouseWheel(e: EventMouse) {
        this._input.scrollDelta = e.getScrollY();
    }
    private _onKeyDown(e: EventKeyboard) {
        this._input.keys.add(e.keyCode);
        this._input.keysDown.add(e.keyCode);
    }
    private _onKeyUp(e: EventKeyboard) {
        this._input.keys.delete(e.keyCode);
        this._input.keysUp.add(e.keyCode);
    }

    /** 每帧更新前调用，重置瞬时状态 */
    beforeUpdate() {
        this._input.isDown = false; this._input.isUp = false;
        this._input.keysDown.clear(); this._input.keysUp.clear();
        this._input.scrollDelta = 0;
        this._input.delta.set(0, 0);
    }

    get input(): Readonly<UnifiedInput> { return this._input; }
    isKeyDown(k: KeyCode): boolean { return this._input.keys.has(k); }
    isKeyPressed(k: KeyCode): boolean { return this._input.keysDown.has(k); }
    isKeyReleased(k: KeyCode): boolean { return this._input.keysUp.has(k); }

    onDestroy() {
        input.off(Input.EventType.TOUCH_START, this._onTouchStart, this);
        input.off(Input.EventType.TOUCH_MOVE, this._onTouchMove, this);
        input.off(Input.EventType.TOUCH_END, this._onTouchEnd, this);
        input.off(Input.EventType.MOUSE_DOWN, this._onMouseDown, this);
        input.off(Input.EventType.MOUSE_MOVE, this._onMouseMove, this);
        input.off(Input.EventType.MOUSE_UP, this._onMouseUp, this);
        input.off(Input.EventType.MOUSE_WHEEL, this._onMouseWheel, this);
        input.off(Input.EventType.KEY_DOWN, this._onKeyDown, this);
        input.off(Input.EventType.KEY_UP, this._onKeyUp, this);
    }
}
```

### 3.11 键盘按键完整对照表

```
// ===== 字母键 =====
// KeyCode.KEY_A ~ KeyCode.KEY_Z

// ===== 数字键 =====
// KeyCode.DIGIT_0 ~ KeyCode.DIGIT_9

// ===== 功能键 =====
// KeyCode.F1 ~ KeyCode.F12

// ===== 方向键 =====
// KeyCode.ARROW_UP / ARROW_DOWN / ARROW_LEFT / ARROW_RIGHT

// ===== 控制键 =====
// KeyCode.SPACE(空格) / ENTER(回车) / ESCAPE(ESC) / TAB
// KeyCode.BACKSPACE(退格) / DELETE / INSERT
// KeyCode.HOME / END / PAGE_UP / PAGE_DOWN / CAPS_LOCK

// ===== 修饰键 =====
// KeyCode.SHIFT_LEFT / SHIFT_RIGHT / CTRL_LEFT / CTRL_RIGHT
// KeyCode.ALT_LEFT / ALT_RIGHT / META_LEFT / META_RIGHT
// 注意：Mac 键盘 Cmd 键对应 KeyCode.META_LEFT / META_RIGHT
//      Mac 键盘 Option 键对应 KeyCode.ALT_LEFT / ALT_RIGHT
//      Windows 键盘 Ctrl 键对应 KeyCode.CTRL_LEFT / CTRL_RIGHT

// ===== 符号键 =====
// KeyCode.MINUS(-) / EQUAL(=) / BRACKET_LEFT([) / BRACKET_RIGHT(])
// KeyCode.BACKSLASH(\) / SEMICOLON(;) / QUOTE(')
// KeyCode.COMMA(,) / PERIOD(.) / SLASH(/) / BACKQUOTE(`)

// ===== 数字键盘 =====
// KeyCode.NUM_0 ~ NUM_9
// KeyCode.NUM_MULTIPLY(*) / NUM_PLUS(+) / NUM_MINUS(-)
// KeyCode.NUM_DIVIDE(/) / NUM_DECIMAL(.) / NUM_ENTER
```

### 3.12 系统事件与生命周期

除了组件生命周期，游戏本身也有应用级别的生命周期，处理前后台切换至关重要。

```typescript
// AppLifecycle.ts
import { _decorator, Component, game, Game, sys } from 'cc';
const { ccclass } = _decorator;

@ccclass('AppLifecycle')
export class AppLifecycle extends Component {
    onLoad() {
        // 游戏显示（从后台切回前台）
        game.on(Game.EVENT_SHOW, this.onGameShow, this);

        // 游戏隐藏（切到后台）
        game.on(Game.EVENT_HIDE, this.onGameHide, this);

        // 游戏即将重启（微信小游戏从后台恢复时可能触发）
        game.on(Game.EVENT_RESTART, this.onGameRestart, this);
    }

    onGameShow() {
        console.log('游戏回到前台');
        // 恢复游戏逻辑
        // 重新连接 WebSocket
        // 恢复背景音乐
        // 同步服务器时间
    }

    onGameHide() {
        console.log('游戏进入后台');
        // 暂停游戏逻辑
        // 保存游戏进度
        // 暂停背景音乐
        // 断开 WebSocket（可选）
    }

    onGameRestart() {
        console.log('游戏即将重启');
        // 保存关键数据到本地存储
        sys.localStorage.setItem('emergencySave', JSON.stringify(this.getSaveData()));
    }

    onDestroy() {
        game.off(Game.EVENT_SHOW, this.onGameShow, this);
        game.off(Game.EVENT_HIDE, this.onGameHide, this);
        game.off(Game.EVENT_RESTART, this.onGameRestart, this);
    }
}
```

### 3.13 装饰器模式与高级属性

Cocos Creator 使用 TypeScript 装饰器来声明组件属性，理解装饰器是进阶开发的关键。

**常用内置装饰器**：

```typescript
import { _decorator, Component, Node, Sprite, Label } from 'cc';
const { ccclass, property, executeInEditMode, requireComponent, menu } = _decorator;

// 1. @ccclass: 声明组件类
@ccclass('MyComponent')  // 注册名称（可选，默认类名）

// 2. @executeInEditMode: 在编辑器模式下也执行生命周期
@ccclass('EditorPreview')
@executeInEditMode        // 编辑器模式下也会运行 start/update
export class EditorPreview extends Component {
    update(dt: number) {
        // 在编辑器中实时预览效果
    }
}

// 3. @requireComponent: 自动添加依赖组件
@ccclass('Player')
@requireComponent(Sprite)  // 添加此脚本时自动添加 Sprite 组件
export class Player extends Component {
}

// 4. @menu: 在组件菜单中分组
@ccclass('UIHelper')
@menu('Custom/UI/UIHelper')  // 在组件添加菜单中显示为 Custom > UI > UIHelper
export class UIHelper extends Component {
}
```

**`@property` 装饰器详解**：

```typescript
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
    uuid: string = '';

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
```

### 3.14 模块化与代码组织

**单例模式（Singleton）**：最常用的全局管理器模式

```typescript
// Singleton.ts —— 通用单例基类
export abstract class Singleton<T> {
    private static _instance: any = null;

    public static getInstance<T>(this: new () => T): T {
        if (!this._instance) {
            this._instance = new (this as any)();
        }
        return this._instance as T;
    }

    public static destroyInstance(): void {
        this._instance = null;
    }
}

// 使用示例
export class AudioManager extends Singleton<AudioManager> {
    private _musicVolume: number = 1;

    playMusic(clip: AudioClip) {
        // ...
    }
}

// 调用
const audioMgr = AudioManager.getInstance();
```

**MonoBehaviour 单例**（挂载在节点上的单例）：

```typescript
// MonoSingleton.ts
export class MonoSingleton<T extends Component> extends Component {
    private static _instance: T = null;

    static get instance(): T {
        return this._instance;
    }

    protected onLoad() {
        if (MonoSingleton._instance) {
            this.destroy();
            return;
        }
        MonoSingleton._instance = this as unknown as T;
        game.addPersistRootNode(this.node);  // 常驻节点
    }
}

// 使用
@ccclass('GameManager')
export class GameManager extends MonoSingleton<GameManager> {
    // 任何地方通过 GameManager.instance 访问
}
```

**事件驱动架构**：

```typescript
// 全局事件总线，解耦模块间通信
export class EventBus {
    private static _events: Map<string, Function[]> = new Map();

    static on(event: string, callback: Function, target?: any) {
        if (!this._events.has(event)) {
            this._events.set(event, []);
        }
        this._events.get(event)!.push(callback);
    }

    static off(event: string, callback: Function) {
        const listeners = this._events.get(event);
        if (listeners) {
            const idx = listeners.indexOf(callback);
            if (idx >= 0) listeners.splice(idx, 1);
        }
    }

    static emit(event: string, ...args: any[]) {
        const listeners = this._events.get(event);
        if (listeners) {
            listeners.forEach(cb => cb(...args));
        }
    }
}

// 使用：分数变更时，UI 和音效模块分别响应
EventBus.on('score_changed', (score: number) => {
    this.updateScoreUI(score);  // UI 更新
});
EventBus.on('score_changed', (score: number) => {
    AudioManager.getInstance().playSfx(scoreSfx);  // 音效播放
});
// 触发
EventBus.emit('score_changed', 100);
```

### 3.15 代码调试与错误处理

**全局错误捕获**：

```typescript
// 捕获未处理的 Promise 拒绝
window.addEventListener('unhandledrejection', (event) => {
    console.error('未处理的 Promise 错误:', event.reason);
    // 上报到错误监控服务
});

// 全局异常捕获（仅 Web 平台）
window.onerror = (message, source, lineno, colno, error) => {
    console.error('全局异常:', message, error?.stack);
    // 显示友好的错误提示
    return true;  // 阻止浏览器默认错误处理
};
```

**Debug 辅助工具**：

```typescript
// 开发调试开关
export class DebugUtils {
    private static _isDebug: boolean = false;

    static init() {
        // 通过 URL 参数或本地存储判断是否开启调试
        this._isDebug = sys.localStorage.getItem('debug_mode') === 'true';
    }

    static log(...args: any[]) {
        if (this._isDebug) {
            console.log('[DEBUG]', ...args);
        }
    }

    static warn(...args: any[]) {
        if (this._isDebug) {
            console.warn('[WARN]', ...args);
        }
    }

    // 条件断言
    static assert(condition: boolean, message: string) {
        if (!condition) {
            console.error('[ASSERT]', message);
            if (this._isDebug) {
                debugger;  // 触发断点
            }
        }
    }
}
```

### 本章小技巧

**1. `@property` 装饰器妙用**：利用 `@property` 的 `visible()` 方法可以根据其他属性值动态显示/隐藏面板字段，避免属性检查器过于臃肿。例如：`@property({ visible() { return this.useAdvancedMode; } }) advancedOption = 0;`

**2. 事件解绑防泄漏**：在 `onDestroy()` 中必须解绑事件监听，否则节点销毁后事件回调仍可能触发，导致空指针错误。建议使用 `node.on()` 的返回值或统一管理事件注册列表。

**3. 生命周期执行顺序**：多个组件在同一节点上的生命周期执行顺序是 `onLoad` → `start` → `update`，同一帧内所有 `onLoad` 先执行完再执行 `start`。依赖其他组件初始化时，把逻辑放在 `start()` 中更安全。

**4. 协程替代异步地狱**：使用 `yield` 协程替代嵌套回调，代码可读性更好。例如：`yield new Promise(r => this.loadAsset('hero', r));` 可以让异步加载流程像同步代码一样书写。

**5. 调试时巧用 `console.trace()`**：当不确定某个函数被谁调用时，使用 `console.trace()` 可以打印完整调用栈，比 `console.log()` 更高效地定位问题来源。

---

## 第四章：UI 系统

### 4.1 UI 组件概览

Cocos Creator 提供了完整的 UI 组件体系，所有 UI 组件都基于 `UITransform` 和 `Widget` 进行布局。

**UI 节点创建流程**：右键 Canvas → 创建 → 2D 对象 → 选择 UI 组件。

### 4.2 Sprite 精灵

Sprite 是显示图片的核心组件。

**属性说明**：

| 属性 | 说明 |
|------|------|
| `SpriteFrame` | 显示的图片资源 |
| `Type` | 渲染模式：Simple（普通）/ Sliced（九宫格）/ Tiled（平铺）/ Filled（填充） |
| `Size Mode` | 尺寸模式：Custom（自定义）/ Trimmed（裁剪）/ Raw（原始） |
| `Color` | 颜色叠加 |

**Filled 模式（常用于血条、冷却转圈）**：

```typescript
const sprite = this.node.getComponent(Sprite);
sprite.type = Sprite.Type.FILLED;
sprite.fillType = Sprite.FillType.RADIAL;  // 径向填充（圆形）
sprite.fillStart = 0;    // 起始角度
sprite.fillRange = 0.75; // 填充比例 0~1
sprite.fillCenter = new Vec2(0.5, 0.5);  // 填充中心

// 动态修改填充比例
sprite.fillRange = currentHp / maxHp;  // 血条效果
```

### 4.3 Label 文本

```typescript
const label = this.node.getComponent(Label);

// 基本属性
label.string = 'Hello World';
label.fontSize = 32;
label.lineHeight = 40;

// 颜色
label.color = new Color(255, 255, 255, 255);  // RGBA

// 溢出处理
label.overflow = Label.Overflow.CLAMP;   // 截断
label.overflow = Label.Overflow.SHRINK;  // 缩小
label.overflow = Label.Overflow.RESIZE_HEIGHT;  // 自动换行增高

// 水平对齐
label.horizontalAlign = Label.HorizontalAlign.CENTER;  // 居中
label.horizontalAlign = Label.HorizontalAlign.LEFT;    // 左对齐
label.horizontalAlign = Label.HorizontalAlign.RIGHT;   // 右对齐

// 垂直对齐
label.verticalAlign = Label.VerticalAlign.CENTER;

// 使用系统字体
label.font = null;  // 使用系统默认字体
// 使用 Bitmap Font（位图字体）
// label.font = bitmapFontAsset;

// 描边/阴影效果（需要添加 LabelOutline / LabelShadow 组件）
const outline = this.node.addComponent(LabelOutline);
outline.color = new Color(0, 0, 0, 255);
outline.width = 2;

// 富文本：使用 RichText 组件
// this.node.getComponent(RichText).string = '<color=#ff0000>红色</color>文字';
```

### 4.4 Button 按钮

**创建按钮**：右键 Canvas → 创建 → UI 组件 → Button

**按钮节点结构**：
```
Button (Button 组件 + Sprite 背景)
└── Label (按钮文字)
```

**属性说明**：

| 属性 | 说明 |
|------|------|
| `Interactable` | 是否可交互 |
| `Transition` | 过渡效果：None / Color / Sprite / Scale |
| `Target` | 过渡目标节点 |
| `Click Events` | 点击回调数组 |

**通过代码绑定点击事件**：

```typescript
import { Button } from 'cc';

onLoad() {
    const btn = this.node.getComponent(Button);
    btn.node.on(Button.EventType.CLICK, this.onClick, this);
}

onClick(button: Button) {
    console.log('按钮被点击了！');
    // 播放音效
    // 切换场景
    // 等等...
}

// 或通过事件系统
// btn.node.on('click', callback, this);
```

**编程控制按钮状态**：

```typescript
const btn = this.node.getComponent(Button);
btn.interactable = false;  // 禁用按钮
btn.interactable = true;   // 启用按钮
```

### 4.5 Layout 布局

Layout 组件用于自动排列子节点，无需手动计算位置。

**创建布局**：右键 Canvas → 创建 → UI 组件 → Layout

**Layout 类型**：

| Type | 说明 |
|------|------|
| `NONE` | 无布局 |
| `HORIZONTAL` | 水平排列 |
| `VERTICAL` | 垂直排列 |
| `GRID` | 网格排列 |

**常用属性**：

```typescript
const layout = this.node.getComponent(Layout);
layout.type = Layout.Type.VERTICAL;
layout.resizeMode = Layout.ResizeMode.CONTAINER;  // 容器自动调整大小
layout.spacingX = 10;  // 水平间距
layout.spacingY = 10;  // 垂直间距
layout.paddingLeft = 20;
layout.paddingTop = 20;

// 强制刷新布局
layout.updateLayout();
```

### 4.6 ScrollView 滚动视图

**创建滚动视图**：右键 Canvas → 创建 → UI 组件 → ScrollView

**ScrollView 节点结构**：
```
ScrollView (ScrollView 组件 + Sprite 背景 + Mask 遮罩)
└── view (可视区域)
    └── content (内容容器，常挂 Layout 组件)
        ├── item_1
        ├── item_2
        └── ...
```

**常用操作**：

```typescript
import { ScrollView } from 'cc';

const scrollView = this.node.getComponent(ScrollView);

// 滚动到顶部
scrollView.scrollToTop();

// 滚动到底部
scrollView.scrollToBottom();

// 滚动到指定位置（0~1）
scrollView.scrollToPercentVertical(0.5, 0.3, true);  // 垂直滚动到 50%，0.3 秒动画

// 滚动事件监听
scrollView.node.on('scrolling', () => {
    console.log('正在滚动');
});

scrollView.node.on('scroll-to-top', () => {
    console.log('滚到顶部了');
});

// 惯性滚动
scrollView.inertia = true;          // 是否惯性
scrollView.brake = 0.75;            // 减速系数
scrollView.elastic = true;          // 是否回弹
scrollView.bounceDuration = 0.3;    // 回弹时间
```

### 4.7 EditBox 输入框

```typescript
const editBox = this.node.getComponent(EditBox);

// 设置默认文本
editBox.string = '请输入昵称';

// 占位符
editBox.placeholder = '请输入...';

// 输入模式
editBox.inputMode = EditBox.InputMode.SINGLE_LINE;  // 单行
editBox.inputMode = EditBox.InputMode.ANY;          // 多行
editBox.inputMode = EditBox.InputMode.NUMERIC;      // 数字

// 最大字符数
editBox.maxLength = 10;

// 事件监听
editBox.node.on('text-changed', (editBox: EditBox) => {
    console.log('输入内容：', editBox.string);
});

editBox.node.on('editing-return', (editBox: EditBox) => {
    console.log('按下回车：', editBox.string);
});

editBox.node.on('editing-did-ended', (editBox: EditBox) => {
    console.log('结束编辑：', editBox.string);
});
```

### 4.8 ProgressBar 进度条

**创建进度条**：右键 Canvas → 创建 → UI 组件 → ProgressBar

**节点结构**：
```
ProgressBar (ProgressBar 组件 + Sprite 背景)
└── Bar (进度填充条，Sprite 组件，Filled 模式)
```

**常用操作**：

```typescript
const progressBar = this.node.getComponent(ProgressBar);

// 设置进度（0~1）
progressBar.progress = 0.5;  // 50%

// 模式
progressBar.mode = ProgressBar.Mode.HORIZONTAL;  // 水平
progressBar.mode = ProgressBar.Mode.VERTICAL;    // 垂直

// 动画更新进度
tween(progressBar)
    .to(0.5, { progress: 1 }, {
        onUpdate: (target: ProgressBar) => {
            // 可以在这里更新文字显示
        }
    })
    .start();
```

### 4.9 Widget 自适应对齐

Widget 组件让节点根据父节点或屏幕边缘自动对齐，是实现**屏幕适配**的关键。

**添加 Widget**：选中节点 → 添加组件 → UI → Widget

**常用对齐方式**：

```typescript
const widget = this.node.getComponent(Widget);

// 顶部居中
widget.isAlignTop = true;
widget.isAlignHorizontalCenter = true;
widget.top = 20;
widget.updateAlignment();

// 全屏拉伸
widget.isAlignTop = true;
widget.isAlignBottom = true;
widget.isAlignLeft = true;
widget.isAlignRight = true;
widget.updateAlignment();

// 底部居中
widget.isAlignBottom = true;
widget.isAlignHorizontalCenter = true;
widget.bottom = 50;
```

### 4.10 Mask 遮罩

Mask 组件用于裁剪子节点的显示区域，常配合 ScrollView 使用。

```typescript
const mask = this.node.getComponent(Mask);

// 遮罩类型
mask.type = Mask.Type.RECT;       // 矩形遮罩
mask.type = Mask.Type.ELLIPSE;    // 椭圆遮罩
mask.type = Mask.Type.IMAGE_STENCIL;  // 图片模板遮罩（最灵活）

// 使用图片模板遮罩时
// mask.alphaThreshold = 0.5;  // 透明度阈值
// mask.spriteFrame = maskImage;  // 遮罩图片
```

### 4.11 屏幕适配与设备兼容

屏幕适配是游戏上线前的必修课。不同设备（手机、平板、PC）有不同的屏幕尺寸、分辨率和长宽比，需要一套完整的适配策略。

#### 4.11.1 Canvas 适配（推荐用于 2D 游戏）

在 Canvas 组件的属性检查器中设置：

| 参数 | 说明 | 推荐值 |
|------|------|--------|
| 设计分辨率 | 美术设计时的基准分辨率 | 750x1334（竖屏）/ 960x640（横屏） |
| Fit Height | 高度适配，上下不留黑边 | 横屏游戏勾选 |
| Fit Width | 宽度适配，左右不留黑边 | 竖屏游戏勾选 |

#### 4.11.2 代码动态适配

```typescript
// ResolutionAdapter.ts
import { _decorator, Component, view, screen, Canvas, ResolutionPolicy } from 'cc';
const { ccclass } = _decorator;

@ccclass('ResolutionAdapter')
export class ResolutionAdapter extends Component {
    onLoad() {
        this.adapt();
    }

    adapt() {
        const canvas = this.node.getComponent(Canvas);
        const designSize = view.getDesignResolutionSize();
        const frameSize = screen.windowSize;

        // 根据屏幕比例动态选择适配策略
        const designRatio = designSize.width / designSize.height;
        const screenRatio = frameSize.width / frameSize.height;

        if (screenRatio >= designRatio) {
            // 屏幕更宽，固定高度
            view.setDesignResolutionSize(
                designSize.width, designSize.height,
                ResolutionPolicy.FIXED_HEIGHT
            );
        } else {
            // 屏幕更窄，固定宽度
            view.setDesignResolutionSize(
                designSize.width, designSize.height,
                ResolutionPolicy.FIXED_WIDTH
            );
        }
    }
}
```

#### 4.11.3 不同尺寸屏幕分级适配

针对小屏手机、大屏手机、平板、PC 等不同设备，按屏幕物理宽度分级处理：

```typescript
// ScreenSizeAdapter.ts
import { _decorator, Component, screen, Canvas, view } from 'cc';
const { ccclass, property } = _decorator;

/** 屏幕尺寸档位 */
export enum ScreenTier {
    SMALL,      // 小屏手机 (< 360px 宽)
    MEDIUM,     // 中屏手机 (360-414px)
    LARGE,      // 大屏手机 (414-768px)
    TABLET,     // 平板 (768-1024px)
    DESKTOP,    // PC (> 1024px)
}

@ccclass('ScreenSizeAdapter')
export class ScreenSizeAdapter extends Component {
    @property({ type: Node, tooltip: '小屏手机布局节点' })
    smallLayout: Node = null;

    @property({ type: Node, tooltip: '中屏手机布局节点' })
    mediumLayout: Node = null;

    @property({ type: Node, tooltip: '大屏/平板/PC 布局节点' })
    largeLayout: Node = null;

    private _currentTier: ScreenTier = ScreenTier.MEDIUM;

    onLoad() {
        this.detectAndApply();
        screen.on('window-resize', this.detectAndApply, this);
    }

    /** 检测当前屏幕档位 */
    detectTier(): ScreenTier {
        const { width, height } = screen.windowSize;
        const minSide = Math.min(width, height);

        if (minSide < 360) return ScreenTier.SMALL;
        if (minSide < 414) return ScreenTier.MEDIUM;
        if (minSide < 768) return ScreenTier.LARGE;
        if (minSide < 1024) return ScreenTier.TABLET;
        return ScreenTier.DESKTOP;
    }

    /** 检测并应用适配 */
    detectAndApply() {
        this._currentTier = this.detectTier();
        this.applyLayout();
    }

    /** 根据档位切换布局 */
    applyLayout() {
        if (this.smallLayout) this.smallLayout.active = this._currentTier === ScreenTier.SMALL;
        if (this.mediumLayout) this.mediumLayout.active = this._currentTier === ScreenTier.MEDIUM;
        if (this.largeLayout) this.largeLayout.active = this._currentTier >= ScreenTier.LARGE;

        console.log(`当前屏幕档位: ${ScreenTier[this._currentTier]}`);
    }

    /** 获取当前档位 */
    get currentTier(): ScreenTier {
        return this._currentTier;
    }

    /** 不同档位对应的 UI 缩放比例 */
    get uiScale(): number {
        switch (this._currentTier) {
            case ScreenTier.SMALL:  return 0.8;
            case ScreenTier.MEDIUM: return 0.9;
            case ScreenTier.LARGE:  return 1.0;
            case ScreenTier.TABLET: return 1.1;
            case ScreenTier.DESKTOP:return 1.2;
        }
    }

    onDestroy() {
        screen.off('window-resize', this.detectAndApply, this);
    }
}
```

#### 4.11.4 Safe Area（刘海屏/挖孔屏适配）

```typescript
// SafeAreaAdapter.ts
import { _decorator, Component, Widget, view, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('SafeAreaAdapter')
export class SafeAreaAdapter extends Component {
    @property({ type: Widget })
    topWidget: Widget = null;   // 顶部安全区适配

    @property({ type: Widget })
    bottomWidget: Widget = null; // 底部安全区适配

    onLoad() {
        this.adaptSafeArea();
    }

    adaptSafeArea() {
        // 获取安全区域边距（仅在移动端有效）
        const safeArea = sys.getSafeAreaRect();
        const designSize = view.getDesignResolutionSize();
        const scaleX = designSize.width / view.getVisibleSize().width;
        const scaleY = designSize.height / view.getVisibleSize().height;

        if (this.topWidget) {
            this.topWidget.top = safeArea.y * scaleY;
            this.topWidget.updateAlignment();
        }
        if (this.bottomWidget) {
            this.bottomWidget.bottom = safeArea.y * scaleY;
            this.bottomWidget.updateAlignment();
        }
    }
}
```

#### 4.11.5 横竖屏适配

```typescript
// OrientationAdapter.ts
import { _decorator, Component, screen, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('OrientationAdapter')
export class OrientationAdapter extends Component {
    @property({ type: Node, tooltip: '竖屏时激活的节点' })
    portraitNodes: Node[] = [];

    @property({ type: Node, tooltip: '横屏时激活的节点' })
    landscapeNodes: Node[] = [];

    onLoad() {
        this.adapt();
        screen.on('window-resize', this.adapt, this);
    }

    adapt() {
        const { width, height } = screen.windowSize;
        const isPortrait = height >= width;

        this.portraitNodes.forEach(n => n.active = isPortrait);
        this.landscapeNodes.forEach(n => n.active = !isPortrait);
    }

    onDestroy() {
        screen.off('window-resize', this.adapt, this);
    }
}
```

#### 4.11.6 比例式布局（不依赖固定像素）

```typescript
// ProportionalLayout.ts
import { _decorator, Component, UITransform } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('ProportionalLayout')
export class ProportionalLayout extends Component {
    @property({ range: [0, 1], slide: true, tooltip: '宽度相对于父节点的比例' })
    widthRatio: number = 0.8;

    @property({ range: [0, 1], slide: true, tooltip: '高度相对于父节点的比例' })
    heightRatio: number = 0.5;

    @property({ range: [0, 1], slide: true, tooltip: '水平位置比例 (0=左, 1=右)' })
    anchorX: number = 0.5;

    @property({ range: [0, 1], slide: true, tooltip: '垂直位置比例 (0=下, 1=上)' })
    anchorY: number = 0.5;

    onLoad() {
        this.updateLayout();
    }

    updateLayout() {
        const parentTransform = this.node.parent?.getComponent(UITransform);
        if (!parentTransform) return;

        const myTransform = this.node.getComponent(UITransform);
        if (!myTransform) return;

        const parentWidth = parentTransform.width;
        const parentHeight = parentTransform.height;

        myTransform.setContentSize(
            parentWidth * this.widthRatio,
            parentHeight * this.heightRatio
        );

        const x = (this.anchorX - 0.5) * (parentWidth - myTransform.width);
        const y = (this.anchorY - 0.5) * (parentHeight - myTransform.height);
        this.node.setPosition(x, y, 0);
    }
}
```

### 4.12 Graphics 组件 —— 自定义绘制

Graphics 组件允许你通过代码绘制矢量图形，如线条、矩形、圆形、多边形等，适合绘制雷达图、血条、技能范围指示器等动态图形。

```typescript
import { Graphics, Color } from 'cc';

const graphics = this.node.getComponent(Graphics);
// 如果没有，先添加：this.node.addComponent(Graphics);

// 清空画布
graphics.clear();

// --- 绘制线条 ---
graphics.lineWidth = 3;
graphics.strokeColor = new Color(255, 0, 0, 255);
graphics.moveTo(0, 0);        // 移动到起点
graphics.lineTo(100, 100);    // 画线到终点
graphics.lineTo(200, 0);
graphics.stroke();            // 描边

// --- 绘制矩形 ---
graphics.fillColor = new Color(0, 255, 0, 128);  // 半透明绿
graphics.rect(-50, -50, 100, 100);  // 矩形
graphics.fill();   // 填充
graphics.stroke(); // 描边

// --- 绘制圆形 ---
graphics.fillColor = new Color(0, 0, 255, 255);
graphics.circle(0, 0, 50);  // 圆心和半径
graphics.fill();

// --- 绘制圆角矩形 ---
graphics.roundRect(-50, -30, 100, 60, 10);  // x, y, w, h, 圆角半径
graphics.fill();
graphics.stroke();

// --- 绘制弧形 ---
graphics.arc(0, 0, 60, 0, Math.PI * 1.5, false);  // 圆心, 半径, 起始角, 结束角, 逆时针?
graphics.stroke();

// --- 绘制贝塞尔曲线 ---
graphics.moveTo(0, 0);
graphics.bezierCurveTo(50, 100, 150, -50, 200, 50);  // 控制点1, 控制点2, 终点
graphics.stroke();

// --- 实战：绘制雷达图 ---
drawRadarChart(graphics: Graphics, values: number[], maxValue: number, radius: number) {
    const count = values.length;
    const angleStep = Math.PI * 2 / count;

    // 绘制背景网格
    for (let level = 1; level <= 4; level++) {
        const r = (radius / 4) * level;
        graphics.strokeColor = new Color(255, 255, 255, 50);
        graphics.moveTo(r, 0);
        for (let i = 1; i <= count; i++) {
            const angle = angleStep * i;
            graphics.lineTo(r * Math.cos(angle), r * Math.sin(angle));
        }
        graphics.close();
        graphics.stroke();
    }

    // 绘制轴线
    graphics.strokeColor = new Color(255, 255, 255, 80);
    for (let i = 0; i < count; i++) {
        const angle = angleStep * i;
        graphics.moveTo(0, 0);
        graphics.lineTo(radius * Math.cos(angle), radius * Math.sin(angle));
        graphics.stroke();
    }

    // 绘制数据区域
    graphics.fillColor = new Color(0, 200, 255, 100);
    const firstAngle = angleStep * 0;
    graphics.moveTo(
        (values[0] / maxValue) * radius * Math.cos(firstAngle),
        (values[0] / maxValue) * radius * Math.sin(firstAngle)
    );
    for (let i = 1; i < count; i++) {
        const angle = angleStep * i;
        const r = (values[i] / maxValue) * radius;
        graphics.lineTo(r * Math.cos(angle), r * Math.sin(angle));
    }
    graphics.close();
    graphics.fill();

    // 绘制数据点连线
    graphics.strokeColor = new Color(0, 200, 255, 255);
    graphics.lineWidth = 2;
    graphics.stroke();  // 复用上面的路径
}
```

### 4.13 RichText 富文本

RichText 组件支持在同一文本中使用不同颜色、大小、样式，适合制作对话系统、公告等。

**使用 RichText**：

1. 在节点上添加 RichText 组件（而非 Label）
2. 设置 `string` 属性为 HTML 格式的富文本

```typescript
import { RichText } from 'cc';

// 基础用法
const richText = this.node.getComponent(RichText);
richText.string = '<color=#ff0000>红色文字</color> <color=#00ff00>绿色文字</color>';

// 常用标签
// <b>粗体</b>
// <i>斜体</i>
// <u>下划线</u>
// <size=30>字号 30</size>
// <color=#ff8800>颜色</color>
// <img src='icon_coin' />  图片（需要资源的 UUID 或路径）

// 综合示例
richText.string = `
    <size=40><color=#ff6600>欢迎回来！</color></size>
    <br/>
    <size=24>你已经连续登录 <color=#00ff00><b>7</b></color> 天</size>
    <br/>
    <size=20>获得奖励：<img src='icon_gold'/> <color=#ffcc00>100金币</color></size>
`;
```

**动态构建富文本**：

```typescript
// 构建多色对话文本
buildDialogue(speaker: string, content: string, speakerColor: string = '#ffcc00') {
    const richText = this.node.getComponent(RichText);
    richText.string = `<color=${speakerColor}><b>${speaker}：</b></color><size=24>${content}</size>`;
}
```

### 4.14 自动图集（Auto Atlas）

自动图集将多个小图合并成一张大图，减少 DrawCall，是 2D 游戏性能优化的核心手段。

**创建自动图集**：

1. 在资源管理器中右键 → 创建 → 自动图集配置
2. 命名（如 `ui_atlas`）
3. 在属性检查器中配置

**关键配置**：

| 属性 | 说明 | 建议值 |
|------|------|--------|
| 最大宽度/高度 | 图集最大尺寸 | 2048x2048 |
| 间距 | 碎图之间的间距（px） | 2 |
| 允许旋转 | 允许碎图旋转以节省空间 | 关闭（避免渲染问题） |
| 包含子文件夹 | 递归包含子目录 | 根据需求 |

**使用方式**：

```typescript
// 方式一：将图片放入自动图集所在文件夹，自动参与合图
// assets/textures/ui_atlas/ 目录下的所有图片会自动合并

// 方式二：编辑器直接引用（自动图集的子图在编辑器中可正常引用）

// 方式三：代码动态加载
import { SpriteAtlas, resources } from 'cc';

resources.load('ui_atlas', SpriteAtlas, (err, atlas) => {
    if (err) return;
    // 获取图集中的某一帧
    const frame = atlas.getSpriteFrame('btn_play');
    this.sprite.spriteFrame = frame;
});
```

**注意事项**：

- 频繁一起显示的图片，放在同一图集中效果最好
- 图集太大（超过 2048）可能在某些设备上不兼容
- 同一图集的元素同时显示时，只需 1 次 DrawCall

### 4.15 UI 过渡与动效组件

**UI 页面切换动画**：

```typescript
// UIPageManager.ts
export class UIPageManager {
    // 缩放弹出
    static showPopup(page: Node) {
        page.setScale(0, 0, 1);
        page.active = true;
        tween(page)
            .to(0.25, { scale: new Vec3(1.05, 1.05, 1) }, { easing: easing.backOut })
            .to(0.1, { scale: new Vec3(1, 1, 1) })
            .start();
    }

    // 从右滑入
    static slideInRight(page: Node) {
        const uiTransform = page.getComponent(UITransform);
        page.setPosition(uiTransform.width, 0, 0);
        page.active = true;
        tween(page)
            .to(0.3, { position: new Vec3(0, 0, 0) }, { easing: easing.cubicOut })
            .start();
    }

    // 淡出关闭
    static fadeOutClose(page: Node) {
        const uiOpacity = page.getComponent(UIOpacity) || page.addComponent(UIOpacity);
        tween(uiOpacity)
            .to(0.2, { opacity: 0 })
            .call(() => {
                page.active = false;
                uiOpacity.opacity = 255;  // 恢复以备下次使用
            })
            .start();
    }
}
```

**列表项入场动画**：

```typescript
// 列表项逐个出现的错峰动画
animateListItems(items: Node[], delay: number = 0.05) {
    items.forEach((item, index) => {
        item.setScale(0, 0, 1);
        item.active = true;
        tween(item)
            .delay(index * delay)
            .to(0.2, { scale: new Vec3(1, 1, 1) }, { easing: easing.backOut })
            .start();
    });
}
```

**按钮点击反馈**：

```typescript
// 按钮按下弹跳效果
onButtonClick(button: Node) {
    const originalScale = button.getScale();
    tween(button)
        .to(0.05, { scale: new Vec3(0.9, 0.9, 1) })
        .to(0.1, { scale: originalScale }, { easing: easing.backOut })
        .start();
}
```

### 本章小技巧

**1. Widget 对齐优先级**：当同时设置 Widget 的左右对齐和 `Stretch` 拉伸时，节点的 `ContentSize` 会被自动计算，不需要手动设置宽度。但要注意父节点的 `ContentSize` 必须正确，否则对齐结果会异常。

**2. 自动图集打包策略**：将同一场景或同一 UI 面板的散图放入一个自动图集文件夹，Cocos Creator 会自动将它们合并为一张大图，减少 DrawCall。注意单张图集不要超过 2048x2048，否则低端机可能不支持。

**3. ScrollView 性能优化**：当列表项数量超过 50 个时，建议配合对象池实现虚拟列表，只渲染可见区域的项。避免一次性创建大量节点导致卡顿。

**4. RichText 图片嵌入**：RichText 支持通过 `<img src='textureName'/>` 标签嵌入图片，非常适合做聊天消息、图文混排的公告等场景。

**5. 屏幕适配快速验证**：在编辑器预览窗口顶部可以切换不同分辨率预设，快速查看 UI 在不同设备上的显示效果，无需反复构建到真机测试。

---

## 第五章：动画系统

### 5.1 关键帧动画编辑器

Cocos Creator 内置了可视化关键帧动画编辑器。

**创建动画**：

1. 选中目标节点
2. 菜单栏 → 面板 → 动画编辑器（或底部标签页）
3. 点击「添加 Animation 组件」
4. 在 Animation 组件中点击「新建 Animation Clip」
5. 保存动画剪辑文件（.anim）

**动画编辑器操作**：

- **添加关键帧**：选中属性后点击属性旁的菱形按钮
- **移动关键帧**：在时间轴上拖拽关键帧
- **复制关键帧**：`Ctrl+C` / `Ctrl+V`（Mac: `Cmd+C` / `Cmd+V`）
- **预览**：点击播放按钮

**动画曲线**：在关键帧上右键 → 编辑曲线，可以调整缓动效果。

**代码控制动画**：

```typescript
import { Animation } from 'cc';

const anim = this.node.getComponent(Animation);

// 播放动画
anim.play('walk');  // 播放名为 "walk" 的动画剪辑

// 播放并设置循环
anim.play('idle');
const state = anim.getState('idle');
state.wrapMode = AnimationClip.WrapMode.Loop;  // 循环播放

// 动画事件回调
anim.on(Animation.EventType.PLAY, () => {
    console.log('动画开始播放');
});

anim.on(Animation.EventType.FINISHED, () => {
    console.log('动画播放完成');
});

// 指定从某个时间开始播放
anim.play('attack');
anim.getState('attack').time = 0.5;  // 从 0.5 秒开始

// 暂停/继续/停止
anim.pause();
anim.resume();
anim.stop();
```

### 5.2 Tween 缓动动画（代码）

Tween 是 Cocos Creator 3.x 中**最常用的代码动画 API**，可以轻松实现各种缓动效果。

```typescript
import { tween, Vec3, UIOpacity } from 'cc';

// --- 基础用法 ---
// 移动
tween(this.node)
    .to(1, { position: new Vec3(200, 300, 0) })  // 1 秒内移动到目标位置
    .start();

// 缩放
tween(this.node)
    .to(0.5, { scale: new Vec3(1.5, 1.5, 1) })   // 放大
    .to(0.3, { scale: new Vec3(1, 1, 1) })       // 恢复
    .start();

// 淡入淡出
tween(this.node)
    .to(0.5, { position: new Vec3(0, 100, 0) })  // 向上移动
    .by(0.5, { position: new Vec3(0, -50, 0) })  // 相对向下
    .start();

// --- 链式组合 ---
tween(this.node)
    .delay(0.5)                                     // 延迟 0.5 秒
    .to(0.3, { scale: new Vec3(1.2, 1.2, 1) })     // 变大
    .to(0.2, { scale: new Vec3(1, 1, 1) })          // 恢复
    .call(() => console.log('动画完成'))             // 回调
    .start();

// --- 循环与重复 ---
// 无限循环
tween(this.node)
    .by(1, { position: new Vec3(0, 50, 0) })
    .by(1, { position: new Vec3(0, -50, 0) })
    .union()  // 将前面所有动画合并为一个循环体
    .repeatForever()
    .start();

// 重复 3 次
tween(this.node)
    .to(0.5, { scale: new Vec3(1.2, 1.2, 1) })
    .to(0.5, { scale: new Vec3(1, 1, 1) })
    .union()
    .repeat(3)
    .start();

// --- 缓动函数 ---
import { easing } from 'cc';

tween(this.node)
    .to(1, { position: new Vec3(500, 0, 0) }, {
        easing: easing.bounceOut  // 弹跳效果
    })
    .start();

// 常用缓动函数：
// easing.linear        - 匀速
// easing.quadIn        - 二次方加速
// easing.quadOut       - 二次方减速
// easing.quadInOut     - 二次方先加速后减速
// easing.cubicIn       - 三次方加速
// easing.cubicOut      - 三次方减速
// easing.elasticOut    - 弹性效果
// easing.backOut       - 回退效果
// easing.bounceOut     - 弹跳效果
// easing.sineInOut     - 正弦缓动

// --- 同时执行多个属性 ---
tween(this.node)
    .parallel(
        tween().to(0.5, { scale: new Vec3(2, 2, 1) }),
        tween().to(0.5, { position: new Vec3(0, 100, 0) })
    )
    .start();

// --- 任意属性动画 ---
tween(this.node)
    .to(2, {}, {
        onUpdate: (target, ratio: number) => {
            // ratio 从 0 到 1
            target.setPosition(ratio * 500, Math.sin(ratio * Math.PI) * 200, 0);
        }
    })
    .start();

// --- 停止动画 ---
const t = tween(this.node).repeatForever().start();
t.stop();  // 停止
```

### 5.3 Spine 骨骼动画

Spine 是专业的 2D 骨骼动画工具，Cocos Creator 内置了 Spine 支持。

**导入 Spine 资源**：将 `.json`/`.skel` 和 `.atlas`、`.png` 文件拖入资源管理器。

**使用 Spine**：

```typescript
import { sp } from 'cc';

// 创建 Spine 节点
const spineNode = new Node('SpineCharacter');
const skeleton = spineNode.addComponent(sp.Skeleton);

// 设置资源
skeleton.skeletonData = spineData;  // .json 或 .skel 资源
skeleton.premultipliedAlpha = false;

// 播放动画
skeleton.setAnimation(0, 'walk', true);   // 循环播放 walk
skeleton.setAnimation(0, 'attack', false); // 播放一次 attack

// 添加动画到队列
skeleton.addAnimation(0, 'idle', true, 0);  // attack 播完后接 idle

// 混合动画
skeleton.setAnimation(0, 'walk', true);
skeleton.setAnimation(1, 'shoot', false);  // 上半身播放射击

// 动画事件
skeleton.setCompleteListener((trackEntry) => {
    console.log('动画完成:', trackEntry.animation.name);
});

// 动态换装
skeleton.setSkin('hero_armor');  // 切换皮肤
skeleton.setAttachment('weapon', 'sword');  // 切换附件
```

### 5.4 粒子系统

粒子系统用于制作火焰、烟雾、爆炸、雪花、星星等特效。

**创建粒子**：右键 Canvas → 创建 → 特效 → ParticleSystem2D

**主要属性**：

| 属性 | 说明 |
|------|------|
| `Duration` | 粒子系统持续时间（-1 为无限） |
| `Start Color` | 起始颜色和透明度 |
| `Start Size` | 粒子大小 |
| `Start Speed` | 初始速度 |
| `Life` | 粒子生命周期 |
| `Angle` | 发射角度 |
| `Gravity` | 重力 |
| `Max Particles` | 最大粒子数 |
| `Texture` | 粒子贴图 |

**代码控制粒子**：

```typescript
import { ParticleSystem2D } from 'cc';

const particle = this.node.getComponent(ParticleSystem2D);

// 播放/停止
particle.resetSystem();  // 重新开始
particle.stopSystem();   // 停止
particle.pauseSystem();  // 暂停
particle.resumeSystem(); // 继续

// 一次性播放（播放完自动销毁）
particle.playOnLoad = true;
particle.duration = 0.5;
particle.life = 0.3;

// 修改颜色
const colorModule = particle.color;
colorModule.gradient = new Gradient();
colorModule.gradient.colorStops = [
    { color: new Color(255, 100, 0, 255), ratio: 0 },
    { color: new Color(255, 255, 0, 255), ratio: 0.5 },
    { color: new Color(255, 255, 0, 0), ratio: 1 },
];
```

### 5.5 动画事件与帧事件

动画事件让你在动画播放到特定帧时触发代码逻辑，比如播放脚步声、攻击判定等。

**在编辑器中添加帧事件**：

1. 打开动画编辑器
2. 在时间轴上右键某个帧 → 添加事件
3. 填写事件名称（如 `"footstep"`, `"attack_hit"`）

**代码监听帧事件**：

```typescript
import { Animation, AnimationClip } from 'cc';

const anim = this.node.getComponent(Animation);
const clip = anim.defaultClip;

// 方式一：监听 Animation 组件的事件
anim.on(Animation.EventType.FRAME, (type: Animation.EventType, state: AnimationState) => {
    const eventData = state.frameEvent;  // 获取帧事件数据
    console.log('帧事件触发:', eventData);
});

// 方式二：在 AnimationClip 上设置事件回调
clip.on(AnimationClip.EventType.FRAME, (frameIndex: number, eventData: any) => {
    switch (eventData.name) {
        case 'footstep':
            AudioManager.playSfx('walk');
            break;
        case 'attack_hit':
            this.checkAttackHit();
            break;
        case 'shoot':
            this.spawnBullet();
            break;
    }
});
```

**代码动态添加帧事件**：

```typescript
// 在指定帧位置添加事件
const clip = anim.getState('attack').clip;
const eventInfo = {
    frame: 0.3,           // 事件触发时间（秒）
    name: 'hit',
    parameters: ['damage', 50]  // 自定义参数
};
clip.events = clip.events || [];
clip.events.push(eventInfo);
```

### 5.6 动画混合与过渡

动画混合（Blending）可以在两个动画状态之间平滑过渡，避免动作切换生硬。

**动画过渡编辑器**：

在动画控制器中，可以设置两个状态之间的过渡条件：

1. 创建动画控制器（Animation Controller）
2. 添加多个动画状态
3. 连接过渡线，设置过渡时长和条件

**代码控制动画过渡**：

```typescript
import { Animation } from 'cc';

const anim = this.node.getComponent(Animation);

// 交叉淡入淡出（CrossFade）
anim.crossFade('run', 0.3);  // 0.3 秒内从当前动画过渡到 "run"

// 手动控制过渡
const state = anim.getState('run');
state.speed = 1.5;                    // 1.5 倍速播放
state.weight = 0.8;                   // 混合权重 0.8
state.wrapMode = AnimationClip.WrapMode.Loop;

// 分层混合（上下半身分别播放不同动画）
// 在编辑器中给不同动画设置不同的 additive 层
const upperBody = anim.getState('shoot');
upperBody.weight = 1.0;               // 上半身权重

const lowerBody = anim.getState('walk');
lowerBody.weight = 0.5;               // 下半身权重
```

**缓动过渡函数**：

```typescript
// 自定义过渡曲线
anim.crossFade('jump', 0.5, {
    easing: 'smooth'  // 平滑过渡
});

// 常见过渡模式
// 'smooth'    - 平滑线性过渡
// 'easeIn'    - 缓入
// 'easeOut'   - 缓出
// 'easeInOut' - 缓入缓出
```

### 5.7 序列帧动画

序列帧动画是最基础的 2D 动画形式，通过连续切换精灵帧来播放动画。

**方式一：使用 SpriteFrame 数组**

```typescript
import { Sprite, SpriteFrame, resources } from 'cc';

@Component
export class FrameAnim extends Component {
    @property([SpriteFrame])
    frames: SpriteFrame[] = [];

    private _sprite: Sprite = null;
    private _frameIndex = 0;
    private _timer = 0;
    private _interval = 0.05;  // 50ms 一帧
    private _playing = false;

    start() {
        this._sprite = this.node.getComponent(Sprite);
    }

    update(dt: number) {
        if (!this._playing || this.frames.length === 0) return;

        this._timer += dt;
        if (this._timer >= this._interval) {
            this._timer = 0;
            this._frameIndex = (this._frameIndex + 1) % this.frames.length;
            this._sprite.spriteFrame = this.frames[this._frameIndex];
        }
    }

    play() { this._playing = true; this._frameIndex = 0; }
    stop() { this._playing = false; }
    pause() { this._playing = false; }
    resume() { this._playing = true; }
}
```

**方式二：使用 Animation 组件 + 关键帧**

更推荐的方式是将序列帧做成 Animation Clip：

1. 在节点上添加 Animation 组件
2. 创建 Animation Clip，在编辑器中按顺序添加 SpriteFrame 关键帧
3. 代码控制播放

```
// 编辑器操作步骤：
// 1. 选中节点 → 动画编辑器 → 新建 Animation Clip
// 2. 在属性列表中找到 Sprite.spriteFrame
// 3. 在时间轴上每隔 0.05 秒添加一个关键帧
// 4. 每个关键帧设置不同的 SpriteFrame
// 5. 设置 WrapMode 为 Loop 即可循环播放
```

**方式三：使用 SpriteAtlas 图集批量加载**

```typescript
import { SpriteAtlas, SpriteFrame } from 'cc';

// 从图集中加载序列帧
resources.load('atlas/explosion', SpriteAtlas, (err, atlas) => {
    // 获取所有 spriteFrame
    const frames: SpriteFrame[] = [];
    atlas.getSpriteFrames().forEach((frame) => {
        frames.push(frame);
    });
    // 按名称排序
    frames.sort((a, b) => a.name.localeCompare(b.name));
    this.frames = frames;
    this.play();
});
```

### 5.8 DragonBones 龙骨动画

DragonBones（龙骨）是国产免费 2D 骨骼动画工具，与 Spine 类似但完全免费，在国内小游戏开发中广泛使用。

**导入 DragonBones 资源**：

将 `.json`（骨骼数据）、`.json`（纹理图集数据）、`.png`（纹理图集）拖入资源管理器。

**使用 DragonBones**：

```typescript
import { dragonBones } from 'cc';

// 创建龙骨节点
const dragonNode = new Node('DragonCharacter');
const armature = dragonNode.addComponent(dragonBones.ArmatureDisplay);

// 设置资源
armature.dragonAsset = dragonAsset;        // 骨骼数据 .json
armature.dragonAtlasAsset = atlasAsset;    // 图集数据 .json
armature.armatureName = 'hero';            // 指定骨架名称

// 播放动画
armature.playAnimation('walk', 1);   // 播放 walk，播放次数（-1 为循环）
armature.playAnimation('attack', 1); // 播放一次 attack

// 动画事件监听
armature.on(dragonBones.EventObject.FRAME_EVENT, (event: any) => {
    console.log('帧事件:', event.name);
});

armature.on(dragonBones.EventObject.COMPLETE, () => {
    console.log('动画播放完成');
});

// 动画混合
armature.fadeIn('run', 0.3, 1, 'normal');   // 0.3 秒过渡到 run
armature.fadeIn('shoot', 0.1, 1, 'upper');  // 上半身过渡到 shoot

// 换装
armature.armature().getSlot('weapon').displayIndex = 2;  // 切换武器

// 代码控制骨骼
const bone = armature.armature().getBone('head');
bone.offset.rotation = 30;  // 头部旋转 30 度
armature.invalidUpdate();   // 强制刷新
```

**Spine vs DragonBones 对比**：

| 特性 | Spine | DragonBones |
|------|-------|-------------|
| 费用 | 付费（$69起） | 完全免费 |
| 功能 | 网格变形、IK、路径 | 网格变形、IK、路径 |
| 导出格式 | .json/.skel + .atlas | .json + .json + .png |
| 社区生态 | 国际主流 | 国内主流 |
| 运行时性能 | 略优 | 相当 |
| 推荐场景 | 商业项目、预算充足 | 个人项目、小游戏 |

### 5.9 动画性能优化

**1. 减少动画更新频率**

不是所有动画都需要每帧更新：

```typescript
// 降低远处对象的动画帧率
if (distance > 1000) {
    const state = anim.getState('idle');
    state.speed = 0.5;  // 半速播放，减少更新开销
}
```

**2. 使用对象池管理动画实例**

```typescript
// 避免频繁创建/销毁带动画的节点
class EffectPool {
    private _pool: Node[] = [];

    spawn(parent: Node, pos: Vec3): Node {
        let node = this._pool.pop();
        if (!node) {
            node = instantiate(this.prefab);
        }
        node.active = true;
        node.setPosition(pos);
        const anim = node.getComponent(Animation);
        anim.play('explosion');
        anim.once(Animation.EventType.FINISHED, () => {
            node.active = false;
            this._pool.push(node);
        });
        return node;
    }
}
```

**3. 粒子系统优化**

```typescript
// 限制粒子总数
particle.maxParticles = 50;  // 不要设太大

// 使用更简单的粒子贴图
// 小尺寸贴图（32x32 或 64x64）比大贴图快得多

// 屏幕外粒子自动停止
particle.renderCulling = true;  // 启用渲染裁剪
```

**4. 帧动画优化**

```typescript
// 用 SpriteSheet 代替多个独立 SpriteFrame
// 减少 DrawCall 数量

// 使用图集（SpriteAtlas）合并序列帧
resources.load('atlas/character', SpriteAtlas, (err, atlas) => {
    // 所有帧在一个图集中，只需 1 次 DrawCall
});
```

**5. LOD 动画策略**

```typescript
// 根据距离使用不同精度的动画
enum AnimLOD {
    HIGH,    // 近处：完整骨骼动画
    MEDIUM,  // 中距：简化动画
    LOW,     // 远处：静态图或极简动画
}

function updateAnimLOD(distance: number) {
    if (distance < 500) {
        this.playAnim('run_full');
    } else if (distance < 1000) {
        this.playAnim('run_simple');
    } else {
        this.stopAnim();
        this.showStaticSprite();
    }
}
```

### 5.10 常见动画效果实战

**弹窗弹出效果**：

```typescript
// 缩放弹出 + 弹性效果
showPopup(node: Node) {
    node.setScale(0, 0, 1);
    node.active = true;
    tween(node)
        .to(0.3, { scale: new Vec3(1.1, 1.1, 1) }, { easing: easing.backOut })
        .to(0.15, { scale: new Vec3(1, 1, 1) })
        .start();
}

// 从底部滑入
slideInFromBottom(node: Node) {
    const uiTransform = node.getComponent(UITransform);
    node.setPosition(0, -uiTransform.height, 0);
    tween(node)
        .to(0.35, { position: new Vec3(0, 0, 0) }, { easing: easing.cubicOut })
        .start();
}
```

**金币收集飞入效果**：

```typescript
flyToTarget(startPos: Vec3, targetPos: Vec3, callback?: () => void) {
    const coin = instantiate(this.coinPrefab);
    coin.setPosition(startPos);
    this.node.addChild(coin);

    // 贝塞尔曲线飞行
    const midX = (startPos.x + targetPos.x) / 2;
    const midY = Math.max(startPos.y, targetPos.y) + 100;

    tween(coin)
        .to(0.4, {}, {
            onUpdate: (target, ratio: number) => {
                // 二次贝塞尔曲线
                const t = ratio;
                const x = (1 - t) * (1 - t) * startPos.x + 2 * (1 - t) * t * midX + t * t * targetPos.x;
                const y = (1 - t) * (1 - t) * startPos.y + 2 * (1 - t) * t * midY + t * t * targetPos.y;
                target.setPosition(x, y, 0);
            }
        })
        .call(() => {
            coin.destroy();
            callback?.();
        })
        .start();
}
```

**数字滚动动画（计分板）**：

```typescript
import { Label, tween, easing } from 'cc';

@Component
export class ScoreCounter extends Component {
    @property(Label)
    label: Label = null;

    private _currentScore = 0;

    animateTo(targetScore: number, duration: number = 0.5) {
        const startScore = this._currentScore;
        tween(this.node)
            .to(duration, {}, {
                onUpdate: (target, ratio: number) => {
                    const value = Math.floor(startScore + (targetScore - startScore) * ratio);
                    this.label.string = value.toString();
                    this._currentScore = value;
                }
            })
            .call(() => {
                this.label.string = targetScore.toString();
                this._currentScore = targetScore;
            })
            .start();
    }
}
```

**打字机文字效果**：

```typescript
import { Label } from 'cc';

typeWriter(label: Label, fullText: string, speed: number = 0.05, callback?: () => void) {
    label.string = '';
    let index = 0;
    const timer = setInterval(() => {
        label.string += fullText[index];
        index++;
        if (index >= fullText.length) {
            clearInterval(timer);
            callback?.();
        }
    }, speed * 1000);
}
```

**心跳/呼吸效果**：

```typescript
// 持续呼吸缩放
breatheEffect(node: Node, scale: number = 1.05, duration: number = 0.8) {
    tween(node)
        .to(duration, { scale: new Vec3(scale, scale, 1) }, { easing: easing.sineInOut })
        .to(duration, { scale: new Vec3(1, 1, 1) }, { easing: easing.sineInOut })
        .union()
        .repeatForever()
        .start();
}

// 心跳（快速缩放两次）
heartbeatEffect(node: Node) {
    tween(node)
        .to(0.1, { scale: new Vec3(1.2, 1.2, 1) })
        .to(0.1, { scale: new Vec3(1, 1, 1) })
        .delay(0.1)
        .to(0.1, { scale: new Vec3(1.2, 1.2, 1) })
        .to(0.1, { scale: new Vec3(1, 1, 1) })
        .delay(0.5)
        .union()
        .repeatForever()
        .start();
}
```

**震屏效果**：

```typescript
shakeScreen(node: Node, intensity: number = 10, duration: number = 0.3) {
    const originalPos = node.getPosition();
    const elapsed = { value: 0 };

    tween(elapsed)
        .to(duration, { value: 1 }, {
            onUpdate: () => {
                const progress = elapsed.value;
                const decay = 1 - progress;  // 衰减
                const offsetX = (Math.random() * 2 - 1) * intensity * decay;
                const offsetY = (Math.random() * 2 - 1) * intensity * decay;
                node.setPosition(originalPos.x + offsetX, originalPos.y + offsetY, originalPos.z);
            }
        })
        .call(() => {
            node.setPosition(originalPos);  // 恢复原位
        })
        .start();
}
```

**卡牌翻转效果**：

```typescript
flipCard(node: Node, duration: number = 0.4) {
    const sprite = node.getComponent(Sprite);
    const original = sprite.spriteFrame;
    const back = this.cardBackFrame;

    // 先缩小到 0（翻到背面）
    tween(node)
        .to(duration / 2, { scale: new Vec3(0, 1, 1) }, { easing: easing.quadIn })
        .call(() => {
            sprite.spriteFrame = sprite.spriteFrame === original ? back : original;
        })
        .to(duration / 2, { scale: new Vec3(1, 1, 1) }, { easing: easing.quadOut })
        .start();
}
```

### 5.11 动画状态机（Animation Controller）

动画状态机是管理复杂动画逻辑的核心工具，通过定义状态和过渡条件，让角色在不同动画之间自动切换。

**创建动画控制器**：

1. 资源管理器中右键 → 创建 → 动画控制器（.animgraph）
2. 双击打开动画控制器编辑器
3. 拖入 Animation Clip 作为状态节点
4. 连接状态之间的过渡线，设置过渡条件

**状态机编程控制**：

```typescript
import { Animation, AnimationController } from 'cc';

// 获取动画控制器
const anim = this.node.getComponent(Animation);
const controller = anim.getController();

// 设置触发参数（触发一次性过渡）
controller.setValue('isRunning', true);
controller.setValue('isJumping', true);
controller.setValue('speed', 1.5);

// 获取当前状态
const currentState = controller.getCurrentState();
console.log('当前动画:', currentState?.name);

// 强制切换到指定状态
controller.forceTransition('attack');
```

**状态机条件类型**：

| 条件类型 | 说明 | 示例 |
|----------|------|------|
| Trigger | 一次性触发，过渡后自动重置 | `onHit`, `onJump` |
| Bool | 布尔值切换 | `isRunning`, `isGrounded` |
| Float | 浮点数比较 | `speed > 0.5` |
| Int | 整数比较 | `comboCount >= 3` |

**典型角色动画状态机**：

```
[Idle] ──(speed > 0)──→ [Run] ──(speed = 0)──→ [Idle]
  │                       │
  │ (onJump)              │ (onJump)
  ↓                       ↓
[Jump] ←──(isGrounded)── [Fall]
  │
  │ (onAttack)
  ↓
[Attack] ──(finished)──→ [Idle]
```

```typescript
// 角色控制器中使用状态机条件
@Component
export class CharacterAnimController extends Component {
    private _anim: Animation = null;
    private _controller: AnimationController = null;

    start() {
        this._anim = this.node.getComponent(Animation);
        this._controller = this._anim.getController();
    }

    // 设置移动状态
    setMoving(isMoving: boolean, speed: number = 0) {
        this._controller.setValue('isMoving', isMoving);
        this._controller.setValue('speed', speed);
    }

    // 触发跳跃
    jump() {
        this._controller.setValue('onJump', true);
    }

    // 触发攻击
    attack() {
        this._controller.setValue('onAttack', true);
    }

    // 设置是否着地
    setGrounded(isGrounded: boolean) {
        this._controller.setValue('isGrounded', isGrounded);
    }
}
```

### 本章小技巧

**1. 动画曲线调节秘诀**：在动画编辑器中，选中关键帧后右键选择「曲线编辑模式」，可以微调动画的缓入缓出曲线。常用的缓出曲线可以让动画在结束时自然减速，更有质感。

**2. Tween 链式调用技巧**：`tween()` 支持链式调用多个 `.to()`、`.by()`、`.call()`、`.delay()` 等，顺序执行。需要并行执行多个动画时，用 `tween().parallel()` 包裹。

**3. Spine 动画性能优化**：同一场景中多个相同 Spine 角色共享一个 SkeletonData，通过 `sp.Skeleton` 的 `premultipliedAlpha` 属性可减少透明混合计算。单个场景中 Spine 实例数建议不超过 20 个。

**4. 粒子系统调参技巧**：调整粒子效果时，先固定 `Duration` 和 `Life`，再调整 `Emission Rate`；满意后再调 `Speed` 和 `Angle`。避免同时修改多个参数导致效果难以把控。

**5. 动画帧率选择**：关键帧动画默认 60fps，但大多数 2D 动画 30fps 足够自然，降低帧率可减少动画文件体积。Spine 动画可在导出时设置帧率，Cocos 中直接使用导出设置。

---

## 第六章：物理、音频与资源管理

### 6.1 2D 物理系统

Cocos Creator 3.x 使用 **Box2D** 作为 2D 物理引擎。

**启用物理**：

1. 菜单栏 → 项目 → 项目设置 → 功能裁剪
2. 勾选「2D 物理系统」

**添加物理组件**：

```typescript
import { RigidBody2D, ERigidBody2DType, BoxCollider2D, CircleCollider2D } from 'cc';

// 刚体（让物体受物理引擎控制）
const rb = this.node.addComponent(RigidBody2D);
rb.type = ERigidBody2DType.Dynamic;  // 动态（受力和碰撞）
rb.type = ERigidBody2DType.Static;   // 静态（不受力，如地面）
rb.type = ERigidBody2DType.Kinematic; // 运动学（手动控制移动）

rb.gravityScale = 1;       // 重力缩放
rb.linearDamping = 0.5;    // 线性阻尼
rb.angularDamping = 0.5;   // 角阻尼
rb.fixedRotation = true;   // 固定旋转（不倒地）

// 矩形碰撞体
const box = this.node.addComponent(BoxCollider2D);
box.size.width = 100;
box.size.height = 100;
box.offset = new Vec2(0, 0);  // 偏移

// 圆形碰撞体
const circle = this.node.addComponent(CircleCollider2D);
circle.radius = 50;
circle.sensor = true;  // 传感器模式（只检测不碰撞）

// 施加力
rb.applyForce(new Vec2(100, 200), new Vec2(0, 0), true);  // 力，作用点，是否唤醒
rb.applyLinearImpulse(new Vec2(0, 300), new Vec2(0, 0), true);  // 冲量

// 设置速度
rb.linearVelocity = new Vec2(200, 0);
```

### 6.2 碰撞检测

```typescript
import { Collider2D, Contact2DType, IPhysics2DContact } from 'cc';

onLoad() {
    const collider = this.node.getComponent(Collider2D);
    if (collider) {
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);
        collider.on(Contact2DType.END_CONTACT, this.onEndContact, this);
    }
}

onBeginContact(selfCollider: Collider2D, otherCollider: Collider2D, contact: IPhysics2DContact) {
    console.log('碰撞开始:', otherCollider.node.name);

    // 判断碰撞标签
    if (otherCollider.tag === 1) {  // 假设 tag=1 是敌人
        this.takeDamage();
    }
}

onEndContact(selfCollider: Collider2D, otherCollider: Collider2D, contact: IPhysics2DContact) {
    console.log('碰撞结束');
}

// 设置碰撞分组
// 在属性检查器中设置 Collider 的 Group 和 Mask
// Group: 自己属于哪个组（1-16）
// Mask: 与哪些组碰撞（多选）
```

### 6.3 音频系统

```typescript
import { AudioClip, AudioSource, AudioSource as AudioSourceComponent } from 'cc';

// 方法一：使用 AudioSource 组件
// 1. 在节点上添加 AudioSource 组件
// 2. 拖入 AudioClip 资源

const audioSource = this.node.getComponent(AudioSource);

// 播放
audioSource.play();

// 播放一次（不循环）
audioSource.playOneShot(bgmClip, 1);  // 音量 1

// 暂停/继续/停止
audioSource.pause();
audioSource.play();
audioSource.stop();

// 设置音量
audioSource.volume = 0.5;

// 循环播放
audioSource.loop = true;

// 方法二：使用 AudioEngine（静态方法，无需挂载组件）
import { AudioEngine } from 'cc';

// 播放音效
const audioId = AudioEngine.play(sfxClip, false, 1);  // 不循环，音量 1

// 停止
AudioEngine.stop(audioId);

// 暂停
AudioEngine.pause(audioId);

// 设置音量
AudioEngine.setVolume(audioId, 0.5);

// 停止所有音频
AudioEngine.stopAll();

// 常用音频管理类封装
export class AudioManager {
    private static _instance: AudioManager;
    static get instance() {
        if (!this._instance) this._instance = new AudioManager();
        return this._instance;
    }

    private _musicVolume: number = 1;
    private _sfxVolume: number = 1;
    private _currentMusicId: number = -1;

    playMusic(clip: AudioClip) {
        if (this._currentMusicId >= 0) {
            AudioEngine.stop(this._currentMusicId);
        }
        this._currentMusicId = AudioEngine.play(clip, true, this._musicVolume);
    }

    playSfx(clip: AudioClip) {
        AudioEngine.play(clip, false, this._sfxVolume);
    }

    setMusicVolume(vol: number) {
        this._musicVolume = vol;
        AudioEngine.setVolume(this._currentMusicId, vol);
    }

    setSfxVolume(vol: number) {
        this._sfxVolume = vol;
    }
}
```

### 6.4 资源动态加载

```typescript
import { resources, SpriteFrame, Prefab, JsonAsset } from 'cc';

// resources.load：加载 resources 目录下的资源
// 注意：资源必须放在 assets/resources/ 目录下

// 加载图片
resources.load('textures/icon', SpriteFrame, (err, spriteFrame) => {
    if (err) {
        console.error('加载失败:', err);
        return;
    }
    this.node.getComponent(Sprite).spriteFrame = spriteFrame;
});

// 加载预制体
resources.load('prefabs/Bullet', Prefab, (err, prefab) => {
    if (err) return;
    const bullet = instantiate(prefab);
    this.node.addChild(bullet);
});

// 加载 JSON
resources.load('data/config', JsonAsset, (err, json) => {
    if (err) return;
    const data = json.json;
    console.log(data);
});

// 加载文件夹内所有资源
resources.loadDir('textures', SpriteFrame, (err, assets) => {
    if (err) return;
    assets.forEach(spriteFrame => {
        console.log(spriteFrame.name);
    });
});

// 预加载（提前加载，不立即使用）
resources.preload('prefabs/Bullet', Prefab);

// 释放资源
resources.release('textures/icon', SpriteFrame);
// 释放未使用的资源
resources.releaseUnusedAssets();

// 或使用 assetManager
import { assetManager } from 'cc';
assetManager.releaseUnusedAssets();
```

### 6.5 Asset Bundle 分包

Asset Bundle 用于将资源分包加载，减小首包体积，是微信小游戏等平台的必备技术。

**创建 Bundle**：

1. 在资源管理器中右键文件夹
2. 选择「配置为 Bundle」

**加载 Bundle**：

```typescript
import { assetManager } from 'cc';

// 加载 Bundle
assetManager.loadBundle('game_res', (err, bundle) => {
    if (err) {
        console.error('Bundle 加载失败:', err);
        return;
    }
    // 从 Bundle 中加载资源
    bundle.load('prefabs/Enemy', Prefab, (err, prefab) => {
        if (err) return;
        const enemy = instantiate(prefab);
        this.node.addChild(enemy);
    });
});

// 远程 Bundle（从 CDN 加载）
assetManager.loadBundle('https://cdn.example.com/game_res', (err, bundle) => {
    // 使用 bundle
});

// 释放 Bundle
assetManager.removeBundle(bundle);
```

### 6.6 本地存储

```typescript
import { sys } from 'cc';

// 存储数据
sys.localStorage.setItem('highScore', '1000');
sys.localStorage.setItem('playerName', 'Tom');

// 读取数据
const highScore = sys.localStorage.getItem('highScore');  // '1000'
const playerName = sys.localStorage.getItem('playerName'); // 'Tom'

// 删除数据
sys.localStorage.removeItem('highScore');

// 清空所有
sys.localStorage.clear();

// 存储 JSON 对象
const playerData = { name: 'Tom', level: 5, score: 1000 };
sys.localStorage.setItem('playerData', JSON.stringify(playerData));

// 读取 JSON 对象
const saved = sys.localStorage.getItem('playerData');
if (saved) {
    const data = JSON.parse(saved);
    console.log(data.name, data.level);
}
```

### 6.7 对象池（Object Pool）

游戏中频繁创建和销毁节点（如子弹、敌人、粒子）会触发 GC（垃圾回收），导致卡顿。**对象池**通过预创建一批节点，用完后回收而非销毁，大幅提升性能。

**核心思想**：从池中取出 → 使用 → 归还池中 → 循环使用。

```typescript
// ObjectPool.ts
import { Node, Prefab, instantiate, NodePool } from 'cc';

export class ObjectPool {
    private _pool: NodePool;
    private _prefab: Prefab;
    private _defaultParent: Node;

    /**
     * @param prefab 预制体
     * @param initCount 初始创建数量
     * @param maxCount 最大数量（超出后直接销毁）
     * @param parent 默认父节点
     */
    constructor(prefab: Prefab, initCount: number = 10, maxCount: number = 50, parent?: Node) {
        this._prefab = prefab;
        this._defaultParent = parent;
        this._pool = new NodePool();

        // 预创建一批节点
        for (let i = 0; i < initCount; i++) {
            const node = instantiate(prefab);
            node.active = false;
            if (parent) parent.addChild(node);
            this._pool.put(node);
        }
    }

    /** 从池中获取一个节点 */
    get(): Node {
        let node: Node;

        if (this._pool.size() > 0) {
            node = this._pool.get();
        } else {
            node = instantiate(this._prefab);
            if (this._defaultParent) {
                this._defaultParent.addChild(node);
            }
        }

        node.active = true;
        return node;
    }

    /** 归还节点到池中 */
    put(node: Node) {
        node.active = false;
        // 重置节点状态（根据需要）
        node.setScale(1, 1, 1);
        node.setRotationFromEuler(0, 0, 0);
        this._pool.put(node);
    }

    /** 池中可用数量 */
    size(): number {
        return this._pool.size();
    }

    /** 清空对象池 */
    clear() {
        this._pool.clear();
    }
}

// --- 使用示例：子弹管理器 ---
// BulletManager.ts
@ccclass('BulletManager')
export class BulletManager extends Component {
    @property(Prefab)
    bulletPrefab: Prefab = null;

    @property(Node)
    bulletLayer: Node = null;

    private _bulletPool: ObjectPool = null;

    onLoad() {
        this._bulletPool = new ObjectPool(this.bulletPrefab, 20, 100, this.bulletLayer);
    }

    fire(position: Vec3, direction: Vec3) {
        const bullet = this._bulletPool.get();
        bullet.setPosition(position);

        // 获取子弹组件，设置飞行方向
        const bulletComp = bullet.getComponent(Bullet);
        bulletComp.setDirection(direction);
        bulletComp.onRecycle = () => {
            this._bulletPool.put(bullet);
        };
    }
}

// Bullet.ts
@ccclass('Bullet')
export class Bullet extends Component {
    private _direction: Vec3 = new Vec3();
    private _speed: number = 500;
    onRecycle: () => void;

    setDirection(dir: Vec3) {
        this._direction = dir.clone().normalize();
    }

    update(dt: number) {
        // 移动
        const pos = this.node.position;
        this.node.setPosition(
            pos.x + this._direction.x * this._speed * dt,
            pos.y + this._direction.y * this._speed * dt
        );

        // 超出屏幕回收到池
        if (Math.abs(pos.x) > 600 || Math.abs(pos.y) > 400) {
            this.onRecycle?.();
        }
    }
}
```

### 6.8 网络通信

游戏开发中经常需要与服务端通信，以下是常用的网络请求方式。

**HTTP 请求**：

```typescript
// NetworkManager.ts
import { sys } from 'cc';

export class NetworkManager {
    private static _baseUrl: string = 'https://api.example.com';

    /** GET 请求 */
    static get<T>(url: string, params?: Record<string, string>): Promise<T> {
        return new Promise((resolve, reject) => {
            const xhr = new XMLHttpRequest();

            let fullUrl = `${this._baseUrl}${url}`;
            if (params) {
                const query = Object.keys(params)
                    .map(k => `${encodeURIComponent(k)}=${encodeURIComponent(params[k])}`)
                    .join('&');
                fullUrl += `?${query}`;
            }

            xhr.open('GET', fullUrl, true);
            xhr.timeout = 10000; // 10 秒超时

            xhr.onload = () => {
                if (xhr.status === 200) {
                    try {
                        resolve(JSON.parse(xhr.responseText));
                    } catch (e) {
                        reject(new Error('解析响应失败'));
                    }
                } else {
                    reject(new Error(`请求失败: ${xhr.status}`));
                }
            };

            xhr.onerror = () => reject(new Error('网络错误'));
            xhr.ontimeout = () => reject(new Error('请求超时'));

            xhr.send();
        });
    }

    /** POST 请求 */
    static post<T>(url: string, data: object): Promise<T> {
        return new Promise((resolve, reject) => {
            const xhr = new XMLHttpRequest();
            xhr.open('POST', `${this._baseUrl}${url}`, true);
            xhr.setRequestHeader('Content-Type', 'application/json');
            xhr.timeout = 10000;

            xhr.onload = () => {
                if (xhr.status === 200) {
                    resolve(JSON.parse(xhr.responseText));
                } else {
                    reject(new Error(`请求失败: ${xhr.status}`));
                }
            };

            xhr.onerror = () => reject(new Error('网络错误'));
            xhr.ontimeout = () => reject(new Error('请求超时'));

            xhr.send(JSON.stringify(data));
        });
    }
}

// --- 使用示例 ---
async submitScore(score: number) {
    try {
        const result = await NetworkManager.post('/api/score', {
            score: score,
            timestamp: Date.now()
        });
        console.log('提交成功:', result);
    } catch (err) {
        console.error('提交失败:', err.message);
    }
}
```

**WebSocket**：

```typescript
// WebSocketManager.ts
export class WebSocketManager {
    private static _instance: WebSocketManager;
    static get instance() {
        if (!this._instance) this._instance = new WebSocketManager();
        return this._instance;
    }

    private _ws: WebSocket = null;
    private _url: string = '';
    private _reconnectDelay: number = 3000;
    private _maxReconnect: number = 5;
    private _reconnectCount: number = 0;
    private _listeners: Map<string, Function[]> = new Map();

    connect(url: string) {
        this._url = url;
        this._doConnect();
    }

    private _doConnect() {
        this._ws = new WebSocket(this._url);

        this._ws.onopen = () => {
            console.log('WebSocket 连接成功');
            this._reconnectCount = 0;
            this._emit('connected');
        };

        this._ws.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);
                this._emit('message', data);
                // 按消息类型分发
                if (data.type) {
                    this._emit(data.type, data);
                }
            } catch (e) {
                console.error('消息解析失败:', e);
            }
        };

        this._ws.onclose = (event) => {
            console.log('WebSocket 断开:', event.code, event.reason);
            this._emit('disconnected');
            this._tryReconnect();
        };

        this._ws.onerror = (err) => {
            console.error('WebSocket 错误:', err);
        };
    }

    send(data: object) {
        if (this._ws && this._ws.readyState === WebSocket.OPEN) {
            this._ws.send(JSON.stringify(data));
        } else {
            console.warn('WebSocket 未连接');
        }
    }

    on(event: string, callback: Function) {
        if (!this._listeners.has(event)) {
            this._listeners.set(event, []);
        }
        this._listeners.get(event).push(callback);
    }

    off(event: string, callback: Function) {
        const listeners = this._listeners.get(event);
        if (listeners) {
            const idx = listeners.indexOf(callback);
            if (idx >= 0) listeners.splice(idx, 1);
        }
    }

    private _emit(event: string, ...args: any[]) {
        const listeners = this._listeners.get(event);
        if (listeners) {
            listeners.forEach(cb => cb(...args));
        }
    }

    private _tryReconnect() {
        if (this._reconnectCount >= this._maxReconnect) {
            console.log('重连次数已达上限');
            return;
        }
        this._reconnectCount++;
        console.log(`第 ${this._reconnectCount} 次重连...`);
        setTimeout(() => this._doConnect(), this._reconnectDelay);
    }

    close() {
        this._reconnectCount = this._maxReconnect; // 阻止自动重连
        if (this._ws) this._ws.close();
    }
}

// --- 使用示例 ---
// WebSocketManager.instance.connect('wss://game.example.com/ws');
// WebSocketManager.instance.on('connected', () => { ... });
// WebSocketManager.instance.on('game_start', (data) => { ... });
// WebSocketManager.instance.send({ type: 'join_room', roomId: '123' });
```

### 6.9 射线检测（Raycast）

射线检测用于判断一条射线是否与碰撞体相交，常用于点击选择、射击判定、视野检测等。

**2D 射线检测**：

```typescript
import { PhysicsSystem2D, ERaycast2DType, Vec2 } from 'cc';

// 方式一：检测第一个碰撞体
const results = PhysicsSystem2D.instance.raycast(
    new Vec2(0, 0),       // 起点
    new Vec2(500, 0),     // 终点
    ERaycast2DType.Closest  // 返回最近的一个
);
if (results.length > 0) {
    console.log('击中:', results[0].collider.node.name);
    console.log('碰撞点:', results[0].point);
    console.log('法线:', results[0].normal);
}

// 方式二：检测所有碰撞体
const allResults = PhysicsSystem2D.instance.raycast(
    new Vec2(0, 0),
    new Vec2(500, 0),
    ERaycast2DType.All  // 返回所有
);
allResults.forEach((result, index) => {
    console.log(`第 ${index + 1} 个:`, result.collider.node.name);
});

// 方式三：指定碰撞分组过滤
const filterResults = PhysicsSystem2D.instance.raycast(
    new Vec2(0, 0),
    new Vec2(500, 0),
    ERaycast2DType.Closest,
    0x0001  // 只检测 group=1 的碰撞体
);
```

**常用应用场景**：

```typescript
// 点击地面移动角色
input.on(Input.EventType.TOUCH_START, (event: EventTouch) => {
    const touchPos = event.getUILocation();
    // 屏幕坐标转世界坐标
    const worldPos = v3(touchPos.x - 360, touchPos.y - 640, 0);

    const results = PhysicsSystem2D.instance.raycast(
        new Vec2(worldPos.x, worldPos.y),
        new Vec2(worldPos.x, worldPos.y - 1000),  // 向下射
        ERaycast2DType.Closest
    );

    if (results.length > 0) {
        // 移动角色到碰撞点
        this.moveTo(results[0].point);
    }
});
```

### 6.10 关节系统（Joint）

关节用于连接两个刚体，实现各种物理约束效果，如钟摆、链条、门、轮子等。

**距离关节（DistanceJoint2D）**：保持两个物体之间的固定距离

```typescript
import { DistanceJoint2D, RigidBody2D } from 'cc';

// 创建两个物体
const bodyA = this.nodeA.addComponent(RigidBody2D);
const bodyB = this.nodeB.addComponent(RigidBody2D);

// 添加距离关节
const joint = this.nodeA.addComponent(DistanceJoint2D);
joint.connectedBody = bodyB;           // 连接的另一个刚体
joint.maxLength = 100;                 // 最大距离
joint.autoCalcDistance = false;        // 是否自动计算当前距离
joint.dampingRatio = 0.5;              // 阻尼比
joint.frequency = 2;                   // 弹性频率（值越大越硬）
```

**铰链关节（HingeJoint2D）**：让物体绕一个点旋转，像门一样

```typescript
import { HingeJoint2D } from 'cc';

const hinge = this.nodeA.addComponent(HingeJoint2D);
hinge.connectedBody = bodyB;
hinge.anchor = new Vec2(0, 50);        // 锚点位置（相对自身）
hinge.connectedAnchor = new Vec2(0, -50); // 锚点位置（相对连接体）

// 设置角度限制（门不能 360 度转）
hinge.enableLimit = true;
hinge.lowerAngle = -45;  // 最小角度（度）
hinge.upperAngle = 45;   // 最大角度（度）

// 启用马达（自动旋转）
hinge.enableMotor = true;
hinge.motorSpeed = 90;   // 度/秒
hinge.maxMotorTorque = 1000;
```

**弹簧关节（SpringJoint2D）**：模拟弹簧效果

```typescript
import { SpringJoint2D } from 'cc';

const spring = this.nodeA.addComponent(SpringJoint2D);
spring.connectedBody = bodyB;
spring.restLength = 80;       // 静止长度
spring.stiffness = 100;       // 刚度（越大越硬）
spring.damping = 10;          // 阻尼
```

**关节使用综合示例——摆锤**：

```typescript
// 创建一个摆锤效果
createPendulum(anchorPos: Vec3, chainLength: number) {
    // 固定点（静态刚体）
    const anchor = new Node('Anchor');
    anchor.setPosition(anchorPos);
    anchor.addComponent(RigidBody2D).type = ERigidBody2DType.Static;
    this.node.addChild(anchor);

    // 摆锤（动态刚体）
    const ball = new Node('Ball');
    ball.setPosition(anchorPos.x, anchorPos.y - chainLength, 0);
    ball.addComponent(RigidBody2D).type = ERigidBody2DType.Dynamic;
    const ballCollider = ball.addComponent(CircleCollider2D);
    ballCollider.radius = 20;
    this.node.addChild(ball);

    // 距离关节连接
    const joint = anchor.addComponent(DistanceJoint2D);
    joint.connectedBody = ball.getComponent(RigidBody2D);
    joint.maxLength = chainLength;
    joint.dampingRatio = 0.1;
}
```

### 6.11 物理调试与可视化

开发物理游戏时，经常需要可视化查看碰撞体边界，Cocos Creator 提供了内置的物理调试渲染。

**启用物理调试**：

```typescript
import { PhysicsSystem2D } from 'cc';

// 开启调试绘制（所有碰撞体显示绿色边框）
PhysicsSystem2D.instance.debugDrawFlags =
    EPhysics2DDrawFlags.Shape;  // 只绘制形状

// 组合使用
PhysicsSystem2D.instance.debugDrawFlags =
    EPhysics2DDrawFlags.Shape |   // 形状
    EPhysics2DDrawFlags.Joint |   // 关节
    EPhysics2DDrawFlags.Aabb |    // 包围盒
    EPhysics2DDrawFlags.Pair |    // 碰撞对
    EPhysics2DDrawFlags.CenterOfMass;  // 质心

// 关闭调试
PhysicsSystem2D.instance.debugDrawFlags = EPhysics2DDrawFlags.None;
```

**物理系统全局设置**：

```typescript
// 设置重力
PhysicsSystem2D.instance.gravity = new Vec2(0, -980);  // 默认重力

// 设置物理时间步（影响模拟精度）
// 值越小越精确但越耗性能
PhysicsSystem2D.instance.fixedStep = 1 / 60;   // 默认 60fps
PhysicsSystem2D.instance.velocityIterations = 8;  // 速度迭代次数
PhysicsSystem2D.instance.positionIterations = 3;  // 位置迭代次数

// 暂停/恢复物理模拟
PhysicsSystem2D.instance.enable = false;  // 暂停
PhysicsSystem2D.instance.enable = true;   // 恢复
```

### 6.12 音频高级功能

**淡入淡出**：

```typescript
// 音频淡入淡出管理器
export class AudioFader {
    private _fadeTimers: Map<number, any> = new Map();

    /** 淡入 */
    fadeIn(audioId: number, duration: number = 1, targetVolume: number = 1) {
        let elapsed = 0;
        AudioEngine.setVolume(audioId, 0);

        const timer = setInterval(() => {
            elapsed += 0.05;
            const progress = Math.min(elapsed / duration, 1);
            AudioEngine.setVolume(audioId, progress * targetVolume);

            if (progress >= 1) {
                clearInterval(timer);
                this._fadeTimers.delete(audioId);
            }
        }, 50);

        this._fadeTimers.set(audioId, timer);
    }

    /** 淡出 */
    fadeOut(audioId: number, duration: number = 1, stopOnEnd: boolean = true) {
        const startVolume = AudioEngine.getVolume(audioId);
        let elapsed = 0;

        const timer = setInterval(() => {
            elapsed += 0.05;
            const progress = Math.min(elapsed / duration, 1);
            AudioEngine.setVolume(audioId, startVolume * (1 - progress));

            if (progress >= 1) {
                clearInterval(timer);
                this._fadeTimers.delete(audioId);
                if (stopOnEnd) {
                    AudioEngine.stop(audioId);
                }
            }
        }, 50);

        this._fadeTimers.set(audioId, timer);
    }

    /** 交叉淡入淡出（切换 BGM） */
    crossFade(outId: number, inClip: AudioClip, duration: number = 1) {
        this.fadeOut(outId, duration, true);
        const newId = AudioEngine.play(inClip, true, 0);
        this.fadeIn(newId, duration);
    }
}
```

**音效对象池**（避免短音效频繁创建 AudioSource）：

```typescript
import { AudioClip, AudioSource, Node, NodePool } from 'cc';

export class SfxPool {
    private _pool: NodePool;
    private _root: Node;

    constructor(root: Node, poolSize: number = 5) {
        this._root = root;
        this._pool = new NodePool();

        for (let i = 0; i < poolSize; i++) {
            const node = new Node('SfxPlayer');
            node.addComponent(AudioSource);
            this._pool.put(node);
        }
    }

    play(clip: AudioClip, volume: number = 1) {
        let node = this._pool.get();
        if (!node) {
            node = new Node('SfxPlayer');
            node.addComponent(AudioSource);
        }

        this._root.addChild(node);
        const audioSource = node.getComponent(AudioSource);
        audioSource.clip = clip;
        audioSource.volume = volume;
        audioSource.play();

        // 播放完成后回收
        const duration = clip.getDuration();
        this._root.scheduleOnce(() => {
            node.removeFromParent();
            this._pool.put(node);
        }, duration + 0.1);
    }
}
```

**空间音频（3D 音效）**：

```typescript
// 距离越远声音越小，模拟立体声效果
update3DAudio(listenerPos: Vec3, audioNode: Node, audioSource: AudioSource) {
    const soundPos = audioNode.getPosition();
    const distance = Vec3.distance(listenerPos, soundPos);

    // 最大听觉范围
    const maxDistance = 500;
    const minDistance = 50;

    if (distance > maxDistance) {
        audioSource.volume = 0;  // 太远听不到
    } else if (distance < minDistance) {
        audioSource.volume = 1;  // 很近最大音量
    } else {
        // 线性衰减
        audioSource.volume = 1 - (distance - minDistance) / (maxDistance - minDistance);
    }

    // 左右声道平衡
    const direction = (soundPos.x - listenerPos.x) / maxDistance;
    audioSource.node.getComponent(AudioSource).pan = Math.max(-1, Math.min(1, direction));
}
```

### 6.13 资源加载进度管理

实际项目中，加载资源时需要显示进度条，以下是一个完整的加载进度管理器。

```typescript
import { resources, assetManager, Asset } from 'cc';

export class LoadingManager {
    private _totalCount: number = 0;
    private _loadedCount: number = 0;
    private _onProgress: (progress: number) => void;
    private _onComplete: () => void;

    /**
     * 批量加载资源并报告进度
     * @param paths 资源路径数组
     * @param type 资源类型
     * @param onProgress 进度回调 (0-1)
     * @param onComplete 完成回调
     */
    loadAll<T extends Asset>(
        paths: string[],
        type: new (...args: any[]) => T,
        onProgress?: (progress: number) => void,
        onComplete?: (assets: T[]) => void
    ) {
        this._totalCount = paths.length;
        this._loadedCount = 0;
        this._onProgress = onProgress;
        this._onComplete = () => onComplete?.(this._loadedAssets as T[]);

        const loadedAssets: Asset[] = [];

        paths.forEach((path, index) => {
            resources.load(path, type, (err, asset) => {
                this._loadedCount++;
                loadedAssets[index] = asset;

                const progress = this._loadedCount / this._totalCount;
                this._onProgress?.(progress);

                if (err) {
                    console.warn(`资源加载失败: ${path}`, err);
                }

                if (this._loadedCount >= this._totalCount) {
                    this._onComplete?.();
                }
            });
        });
    }

    /**
     * 按优先级加载（essential 先加载，optional 后加载）
     */
    loadByPriority(
        essential: { path: string; type: new (...args: any[]) => Asset }[],
        optional: { path: string; type: new (...args: any[]) => Asset }[],
        onProgress?: (progress: number, phase: string) => void,
        onComplete?: () => void
    ) {
        const totalCount = essential.length + optional.length;
        let loadedCount = 0;

        const loadItem = (item: { path: string; type: new (...args: any[]) => Asset }, callback: () => void) => {
            resources.load(item.path, item.type, (err, asset) => {
                loadedCount++;
                onProgress?.(loadedCount / totalCount, loadedCount <= essential.length ? 'essential' : 'optional');
                callback();
            });
        };

        const loadSequential = (items: any[], done: () => void) => {
            let index = 0;
            const next = () => {
                if (index < items.length) {
                    loadItem(items[index], () => { index++; next(); });
                } else {
                    done();
                }
            };
            next();
        };

        // 先加载必要资源，再加载可选资源
        loadSequential(essential, () => {
            loadSequential(optional, () => {
                onComplete?.();
            });
        });
    }
}
```

**加载进度条组件示例**：

```typescript
import { ProgressBar, Label } from 'cc';

@Component
export class LoadingBar extends Component {
    @property(ProgressBar)
    progressBar: ProgressBar = null;

    @property(Label)
    tipLabel: Label = null;

    updateProgress(progress: number, phase: string = '') {
        this.progressBar.progress = progress;
        if (this.tipLabel) {
            const percent = Math.floor(progress * 100);
            this.tipLabel.string = phase === 'essential'
                ? `正在加载核心资源... ${percent}%`
                : `正在加载... ${percent}%`;
        }
    }
}
```

### 6.14 配置表与数据驱动

游戏开发中，数值策划需要频繁调整参数（角色属性、关卡数据、技能数值等）。直接将数据写死在代码中难以维护，配置表驱动是最佳实践。

**JSON 配置表**：

```json
// assets/resources/config/level.json
[
    {
        "id": 1,
        "name": "新手村",
        "enemyCount": 5,
        "enemyHp": 100,
        "timeLimit": 60,
        "rewards": { "gold": 100, "exp": 50 }
    },
    {
        "id": 2,
        "name": "森林深处",
        "enemyCount": 10,
        "enemyHp": 200,
        "timeLimit": 90,
        "rewards": { "gold": 200, "exp": 100 }
    }
]
```

```typescript
// ConfigManager.ts
import { resources, JsonAsset } from 'cc';

export interface LevelConfig {
    id: number;
    name: string;
    enemyCount: number;
    enemyHp: number;
    timeLimit: number;
    rewards: { gold: number; exp: number };
}

export class ConfigManager {
    private static _configs: Map<string, any> = new Map();

    /** 加载配置表 */
    static loadConfig<T>(key: string, path: string): Promise<T[]> {
        return new Promise((resolve, reject) => {
            resources.load(path, JsonAsset, (err, jsonAsset) => {
                if (err) {
                    reject(err);
                    return;
                }
                const data = jsonAsset.json as T[];
                this._configs.set(key, data);
                resolve(data);
            });
        });
    }

    /** 获取配置表 */
    static getConfig<T>(key: string): T[] {
        return this._configs.get(key) as T[];
    }

    /** 按 ID 查找单条配置 */
    static getById<T extends { id: number }>(key: string, id: number): T | undefined {
        const configs = this._configs.get(key) as T[];
        return configs?.find(item => item.id === id);
    }
}

// --- 使用示例 ---
async start() {
    await ConfigManager.loadConfig<LevelConfig>('levels', 'config/level');
    const level1 = ConfigManager.getById<LevelConfig>('levels', 1);
    console.log(`进入关卡: ${level1.name}, 敌人数量: ${level1.enemyCount}`);
}
```

**CSV 配置表**（适合策划用 Excel 编辑）：

```typescript
// CSV 解析工具
export class CsvParser {
    static parse<T>(csvText: string): T[] {
        const lines = csvText.trim().split('\n');
        if (lines.length < 2) return [];

        const headers = lines[0].split(',').map(h => h.trim());
        const result: T[] = [];

        for (let i = 1; i < lines.length; i++) {
            const values = lines[i].split(',').map(v => v.trim());
            const row: any = {};
            headers.forEach((header, index) => {
                // 自动类型转换
                const value = values[index];
                if (!isNaN(Number(value))) {
                    row[header] = Number(value);
                } else if (value === 'true' || value === 'false') {
                    row[header] = value === 'true';
                } else {
                    row[header] = value;
                }
            });
            result.push(row as T);
        }

        return result;
    }
}

// 加载 CSV 配置
resources.load('config/hero', TextAsset, (err, textAsset) => {
    if (err) return;
    const heroes = CsvParser.parse<HeroConfig>(textAsset.text);
    console.log('英雄配置:', heroes);
});
```

**配置表热更新思路**：

```typescript
// 从远程更新配置表，实现不改代码调整数值
class ConfigUpdater {
    static async checkUpdate(configKey: string, remoteUrl: string) {
        try {
            const response = await fetch(remoteUrl);
            const remoteConfig = await response.json();

            // 对比本地版本号
            const localVersion = sys.localStorage.getItem(`${configKey}_version`);
            if (remoteConfig.version !== localVersion) {
                // 存储新配置
                sys.localStorage.setItem(configKey, JSON.stringify(remoteConfig.data));
                sys.localStorage.setItem(`${configKey}_version`, remoteConfig.version);
                console.log(`${configKey} 配置表已更新`);
            }
        } catch (err) {
            console.warn('配置表更新失败，使用本地缓存:', err);
        }
    }
}
```

### 本章小技巧

**1. 物理调试可视化**：开发阶段开启物理调试绘制 `PhysicsSystem2D.instance.debugDrawFlags = EPhysics2DDrawFlags.All`，可以直观看到碰撞体和关节的边界，排查碰撞问题事半功倍。

**2. 音频预加载策略**：在场景的 `onLoad` 中预加载常用音效，避免首次播放时的延迟。使用 `assetManager.loadBundle()` 加载音频分包后，再通过 `resources.load()` 加载具体的音频资源。

**3. 对象池预热技巧**：在场景加载时预先创建 10-20 个对象放入池中，避免游戏过程中频繁创建销毁。预热数量可以根据游戏峰值需求估算，例如子弹对象池预热数量 = 最大同时子弹数 × 1.5。

**4. 资源释放时机**：切换场景时，非全局资源会自动释放。但如果在单个场景中动态加载了大量资源，需要手动调用 `assetManager.releaseAsset()` 释放不再使用的资源，防止内存累积。

**5. 网络请求超时处理**：使用 `Promise.race()` 给网络请求设置超时时间，避免在弱网环境下长时间等待。例如：`Promise.race([fetch(url), new Promise((_, reject) => setTimeout(reject, 5000))])` 实现 5 秒超时。

---

## 第七章：Shader 编程与创意效果

### 7.1 Shader 基础概念

Shader 是运行在 GPU 上的小程序，用于控制渲染效果。Cocos Creator 3.x 中，Shader 以 **Effect Asset** 的形式存在。

**Effect 文件结构**：

```
一个 Effect 文件包含：
├── CCEffect（渲染配置：Technique、Pass、RasterizerState 等）
├── 顶点着色器（Vertex Shader）：处理顶点位置
├── 片元着色器（Fragment Shader）：处理每个像素颜色
└── 属性定义（Properties）：暴露给编辑器的参数
```

**关键概念**：

| 概念 | 说明 |
|------|------|
| **顶点着色器** | 处理每个顶点的位置，负责将 3D/2D 坐标映射到屏幕 |
| **片元着色器** | 处理每个像素的颜色，实现各种视觉效果 |
| **Uniform** | 从 CPU 传入 GPU 的全局变量（如时间、颜色） |
| **Varying** | 从顶点着色器传递到片元着色器的变量 |
| **纹理采样** | 从图片中读取颜色值 |

### 7.2 内置材质与 Effect

Cocos Creator 内置了多个 Effect：

| Effect 文件 | 用途 |
|-------------|------|
| `builtin-sprite` | Sprite 组件默认着色器 |
| `builtin-2d-gray-sprite` | 灰度图 Sprite |
| `builtin-2d-spine` | Spine 骨骼动画着色器 |
| `builtin-unlit` | 无光照材质（3D） |
| `builtin-standard` | 标准 PBR 材质（3D） |

**切换 Sprite 的材质**：

```typescript
import { Material, resources } from 'cc';

// 加载自定义 Effect
resources.load('effects/my-effect', Material, (err, mat) => {
    if (err) return;
    this.node.getComponent(Sprite).customMaterial = mat;
});
```

### 7.3 自定义 Shader 语法（GLSL）

Cocos Creator 使用 **GLSL** 编写 Shader，语法类似 C 语言。

**Effect 文件基本模板**：

```glsl
// 文件名: my-effect.effect
CCEffect %{
  techniques:
  - passes:
    - vert: my-vs:vert     # 顶点着色器入口
      frag: my-fs:frag     # 片元着色器入口
      properties:          # 材质属性
        u_time: { value: 0.0 }
        u_color: { value: [1.0, 1.0, 1.0, 1.0] }
}%

CCProgram my-vs %{
  precision highp float;
  #include <builtin/uniforms/cc-global>
  #include <builtin/uniforms/cc-local>

  in vec3 a_position;
  in vec2 a_texCoord;

  out vec2 v_uv;  // 传递给片元着色器

  vec4 vert() {
    vec4 pos = vec4(a_position, 1.0);
    pos = cc_matWorld * pos;  // 世界变换
    pos = cc_matViewProj * pos;  // 视图投影
    v_uv = a_texCoord;  // 传递 UV
    return pos;
  }
}%

CCProgram my-fs %{
  precision highp float;
  #include <builtin/uniforms/cc-global>

  in vec2 v_uv;

  uniform sampler2D u_texture;  // 主纹理（自动绑定）
  uniform Float {
    float u_time;       // 时间
    vec4 u_color;       // 颜色
  };

  vec4 frag() {
    vec4 color = texture(u_texture, v_uv);
    return color * u_color;  // 叠加颜色
  }
}%
```

**内置变量**：

| 变量 | 类型 | 说明 |
|------|------|------|
| `a_position` | vec3 | 顶点位置 |
| `a_texCoord` | vec2 | UV 坐标 |
| `a_color` | vec4 | 顶点颜色 |
| `cc_matWorld` | mat4 | 世界矩阵 |
| `cc_matViewProj` | mat4 | 视图投影矩阵 |
| `cc_time` | vec4 | 时间（x = 累计时间/4, y = 累计时间, z = 累计时间x2, w = 累计时间x4） |
| `u_texture` | sampler2D | 主纹理，自动绑定到 Sprite 的 SpriteFrame |

### 7.4 创意效果一：溶解效果

溶解效果是游戏中常见的特效（角色死亡、场景切换），通过噪声纹理控制像素的显示/消失。

```glsl
// dissolve.effect
CCEffect %{
  techniques:
  - passes:
    - vert: dissolve-vs:vert
      frag: dissolve-fs:frag
      properties:
        u_dissolveAmount: { value: 0.0, range: [0.0, 1.0] }
        u_dissolveColor: { value: [1.0, 0.5, 0.0, 1.0], editor: { type: color } }
        u_dissolveWidth: { value: 0.05, range: [0.0, 0.2] }
        u_noiseTexture: { value: white, editor: { type: texture } }
}%

CCProgram dissolve-vs %{
  precision highp float;
  #include <builtin/uniforms/cc-global>
  #include <builtin/uniforms/cc-local>

  in vec3 a_position;
  in vec2 a_texCoord;

  out vec2 v_uv;

  vec4 vert() {
    vec4 pos = vec4(a_position, 1.0);
    pos = cc_matWorld * pos;
    pos = cc_matViewProj * pos;
    v_uv = a_texCoord;
    return pos;
  }
}%

CCProgram dissolve-fs %{
  precision highp float;
  #include <builtin/uniforms/cc-global>

  in vec2 v_uv;

  uniform sampler2D u_texture;
  uniform sampler2D u_noiseTexture;

  uniform Float {
    float u_dissolveAmount;
    vec4 u_dissolveColor;
    float u_dissolveWidth;
  };

  vec4 frag() {
    vec4 texColor = texture(u_texture, v_uv);
    float noise = texture(u_noiseTexture, v_uv).r;  // 采样噪声纹理

    // 溶解边缘发光
    float edge = smoothstep(u_dissolveAmount - u_dissolveWidth, u_dissolveAmount, noise);
    float glow = smoothstep(u_dissolveAmount, u_dissolveAmount + u_dissolveWidth, noise)
               - smoothstep(u_dissolveAmount - u_dissolveWidth, u_dissolveAmount, noise);

    vec4 finalColor = texColor * edge;
    finalColor += u_dissolveColor * glow;  // 边缘发光

    if (noise < u_dissolveAmount) {
        discard;  // 丢弃该像素
    }

    return finalColor;
  }
}%
```

**使用方式**：

```typescript
// 在脚本中控制溶解进度
const material = this.node.getComponent(Sprite).customMaterial;
material.setProperty('u_dissolveAmount', 0);  // 完全不溶解

tween({ progress: 0 })
    .to(2, { progress: 1 }, {
        onUpdate: (target) => {
            material.setProperty('u_dissolveAmount', target.progress);
        }
    })
    .start();
```

### 7.5 创意效果二：水面波纹效果

```glsl
// water-ripple.effect
CCEffect %{
  techniques:
  - passes:
    - vert: ripple-vs:vert
      frag: ripple-fs:frag
      properties:
        u_time: { value: 0.0 }
        u_rippleStrength: { value: 0.02, range: [0.0, 0.1] }
        u_rippleSpeed: { value: 2.0, range: [0.0, 10.0] }
        u_rippleFrequency: { value: 10.0, range: [1.0, 50.0] }
}%

CCProgram ripple-vs %{
  precision highp float;
  #include <builtin/uniforms/cc-global>
  #include <builtin/uniforms/cc-local>

  in vec3 a_position;
  in vec2 a_texCoord;

  out vec2 v_uv;

  vec4 vert() {
    vec4 pos = vec4(a_position, 1.0);
    pos = cc_matWorld * pos;
    pos = cc_matViewProj * pos;
    v_uv = a_texCoord;
    return pos;
  }
}%

CCProgram ripple-fs %{
  precision highp float;
  #include <builtin/uniforms/cc-global>

  in vec2 v_uv;

  uniform sampler2D u_texture;

  uniform Float {
    float u_time;
    float u_rippleStrength;
    float u_rippleSpeed;
    float u_rippleFrequency;
  };

  vec4 frag() {
    // 波浪 UV 偏移
    vec2 uv = v_uv;
    uv.x += sin(uv.y * u_rippleFrequency + u_time * u_rippleSpeed) * u_rippleStrength;
    uv.y += cos(uv.x * u_rippleFrequency + u_time * u_rippleSpeed) * u_rippleStrength;

    vec4 color = texture(u_texture, uv);

    // 添加水面高光
    float highlight = sin(uv.x * u_rippleFrequency + u_time * u_rippleSpeed) * 0.5 + 0.5;
    highlight *= 0.3;

    return color + vec4(highlight, highlight, highlight * 1.5, 0.0);
  }
}%
```

### 7.6 创意效果三：扫光/流光效果

常用于卡牌游戏中的稀有卡牌闪光效果。

```glsl
// sweep-light.effect
CCEffect %{
  techniques:
  - passes:
    - vert: sweep-vs:vert
      frag: sweep-fs:frag
      properties:
        u_time: { value: 0.0 }
        u_lightWidth: { value: 0.1, range: [0.01, 0.5] }
        u_lightAngle: { value: 45.0, range: [0.0, 360.0] }
        u_lightColor: { value: [1.0, 0.9, 0.5, 0.8], editor: { type: color } }
        u_lightBrightness: { value: 1.0, range: [0.0, 3.0] }
}%

CCProgram sweep-vs %{
  precision highp float;
  #include <builtin/uniforms/cc-global>
  #include <builtin/uniforms/cc-local>

  in vec3 a_position;
  in vec2 a_texCoord;

  out vec2 v_uv;

  vec4 vert() {
    vec4 pos = vec4(a_position, 1.0);
    pos = cc_matWorld * pos;
    pos = cc_matViewProj * pos;
    v_uv = a_texCoord;
    return pos;
  }
}%

CCProgram sweep-fs %{
  precision highp float;
  #include <builtin/uniforms/cc-global>

  in vec2 v_uv;

  uniform sampler2D u_texture;

  uniform Float {
    float u_time;
    float u_lightWidth;
    float u_lightAngle;
    vec4 u_lightColor;
    float u_lightBrightness;
  };

  vec4 frag() {
    vec4 texColor = texture(u_texture, v_uv);

    // 将角度转为弧度
    float rad = radians(u_lightAngle);

    // 计算当前像素在光线方向上的投影位置
    float proj = v_uv.x * cos(rad) + v_uv.y * sin(rad);

    // 光线位置随时间移动
    float lightPos = fract(u_time * 0.3);  // 0~1 循环

    // 计算光照强度
    float dist = abs(proj - lightPos);
    float light = smoothstep(u_lightWidth, 0.0, dist);

    // 叠加光线
    vec3 finalColor = texColor.rgb + u_lightColor.rgb * light * u_lightBrightness;

    return vec4(finalColor, texColor.a);
  }
}%
```

### 7.7 创意效果四：模糊与毛玻璃效果

```glsl
// gaussian-blur.effect
CCEffect %{
  techniques:
  - passes:
    - vert: blur-vs:vert
      frag: blur-fs:frag
      properties:
        u_blurSize: { value: 1.0, range: [0.0, 10.0] }
}%

CCProgram blur-vs %{
  precision highp float;
  #include <builtin/uniforms/cc-global>
  #include <builtin/uniforms/cc-local>

  in vec3 a_position;
  in vec2 a_texCoord;

  out vec2 v_uv;

  vec4 vert() {
    vec4 pos = vec4(a_position, 1.0);
    pos = cc_matWorld * pos;
    pos = cc_matViewProj * pos;
    v_uv = a_texCoord;
    return pos;
  }
}%

CCProgram blur-fs %{
  precision highp float;
  #include <builtin/uniforms/cc-global>

  in vec2 v_uv;

  uniform sampler2D u_texture;

  uniform Float {
    float u_blurSize;
  };

  vec4 frag() {
    vec4 color = vec4(0.0);

    // 获取纹理的像素大小（近似）
    vec2 texelSize = vec2(1.0 / 512.0, 1.0 / 512.0) * u_blurSize;

    // 高斯模糊核（5x5 采样）
    float kernel[5];
    kernel[0] = 0.06136;
    kernel[1] = 0.24477;
    kernel[2] = 0.38774;
    kernel[3] = 0.24477;
    kernel[4] = 0.06136;

    // 水平方向模糊
    for (int i = -2; i <= 2; i++) {
        vec2 offset = vec2(float(i) * texelSize.x, 0.0);
        color += texture(u_texture, v_uv + offset) * kernel[i + 2];
    }

    return color;
  }
}%
```

### 7.8 创意效果五：全屏后处理特效

全屏后处理效果需要用到 **Camera 的 RenderTexture** 或**自定义渲染管线**。以下是一个简单的色调映射（滤镜）效果。

```typescript
// PostProcessEffect.ts
// 挂载到 Camera 节点上
import { _decorator, Component, Camera, Material, renderer, RenderTexture } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('PostProcessEffect')
export class PostProcessEffect extends Component {
    @property(Material)
    postMaterial: Material = null;

    start() {
        const camera = this.node.getComponent(Camera);
        // 使用 renderer 渲染管线添加后处理
        // 3.8.x 版本中后处理通过自定义管线实现
    }
}
```

**简化版：制作闪屏效果（代码实现）**：

```typescript
// ScreenFlash.ts
import { _decorator, Component, Sprite, Color, tween } from 'cc';
const { ccclass } = _decorator;

@ccclass('ScreenFlash')
export class ScreenFlash extends Component {
    private flashSprite: Sprite = null;

    onLoad() {
        this.flashSprite = this.node.getComponent(Sprite);
        this.flashSprite.color = new Color(255, 255, 255, 0);  // 初始透明
    }

    // 白色闪屏
    flashWhite(duration: number = 0.3) {
        this.flashSprite.color = new Color(255, 255, 255, 255);
        tween(this.flashSprite)
            .to(duration, { color: new Color(255, 255, 255, 0) })
            .start();
    }

    // 红色闪屏（受击效果）
    flashRed(duration: number = 0.3) {
        this.flashSprite.color = new Color(255, 0, 0, 100);
        tween(this.flashSprite)
            .to(duration, { color: new Color(255, 0, 0, 0) })
            .start();
    }
}
```

### 7.9 Shader 调试技巧

1. **可视化输出**：将数值映射为颜色输出

```glsl
// 在片元着色器中直接输出颜色来调试数值
vec4 frag() {
    // 输出 UV 坐标作为颜色（R=u, G=v, B=0）
    return vec4(v_uv, 0.0, 1.0);

    // 输出噪声值作为灰度
    // float noise = texture(u_noiseTexture, v_uv).r;
    // return vec4(vec3(noise), 1.0);
}
```

2. **分步调试**：先用简单 shader 验证基础功能，再逐步添加复杂逻辑

3. **使用 `cc_time` 测试动画**：将时间效果可视化，确保动画逻辑正确

4. **浏览器开发者工具**：在 Web 预览模式下，使用浏览器 DevTools 的 GPU 调试工具

### 7.10 创意效果六：马赛克/像素化效果

马赛克效果通过降低采样分辨率来模拟像素化风格，适合复古游戏或过场动画。

```glsl
// 顶点着色器（与基础 Shader 相同）
CCProgram vsSource %{
  #include <builtin/uniforms/cc-global>
  #include <builtin/uniforms/cc-local>

  out vec2 v_uv;

  vec4 vert() {
    StandardVertInput In;
    CCVertInput(In);
    v_uv = In.uv;
    return In.position;
  }
}%

// 片元着色器
CCProgram fsSource %{
  precision highp float;
  #include <builtin/uniforms/cc-global>

  in vec2 v_uv;

  uniform MosaicParams {
    float u_pixelSize;  // 像素块大小，值越大越模糊
  };

  vec4 frag() {
    // 将 UV 坐标量化到固定大小的网格
    vec2 pixelUV = floor(v_uv * u_pixelSize) / u_pixelSize;

    // 对量化后的坐标采样
    vec4 color = texture(cc_spriteTexture, pixelUV);

    return color;
  }
}%
```

**TypeScript 控制**：

```typescript
// 动态调整马赛克程度
mosaicMaterial.setProperty('u_pixelSize', 32);  // 32x32 像素块
mosaicMaterial.setProperty('u_pixelSize', 128); // 128x128 更模糊
```

### 7.11 创意效果七：描边效果

描边（Outline）是最常用的特效之一，适合选中高亮、文字描边等场景。

```glsl
// 片元着色器
CCProgram fsSource %{
  precision highp float;
  #include <builtin/uniforms/cc-global>

  in vec2 v_uv;

  uniform OutlineParams {
    vec4 u_outlineColor;   // 描边颜色
    float u_outlineWidth;  // 描边宽度
    vec2 u_texSize;        // 纹理尺寸
  };

  vec4 frag() {
    vec4 color = texture(cc_spriteTexture, v_uv);

    // 计算周围像素的 alpha 值
    vec2 texelSize = u_outlineWidth / u_texSize;

    float outline = 0.0;
    outline += texture(cc_spriteTexture, v_uv + vec2(-texelSize.x, 0)).a;
    outline += texture(cc_spriteTexture, v_uv + vec2(texelSize.x, 0)).a;
    outline += texture(cc_spriteTexture, v_uv + vec2(0, -texelSize.y)).a;
    outline += texture(cc_spriteTexture, v_uv + vec2(0, texelSize.y)).a;
    outline += texture(cc_spriteTexture, v_uv + vec2(-texelSize.x, -texelSize.y)).a;
    outline += texture(cc_spriteTexture, v_uv + vec2(texelSize.x, -texelSize.y)).a;
    outline += texture(cc_spriteTexture, v_uv + vec2(-texelSize.x, texelSize.y)).a;
    outline += texture(cc_spriteTexture, v_uv + vec2(texelSize.x, texelSize.y)).a;

    // 周围有透明像素且有颜色，则是边缘
    float edge = outline - color.a * 8.0;
    float outlineAlpha = smoothstep(0.0, 0.5, edge);

    // 混合描边颜色和原图颜色
    vec4 outlineColor = u_outlineColor * outlineAlpha;
    color = mix(color, outlineColor, outlineAlpha);

    return color;
  }
}%
```

**TypeScript 控制**：

```typescript
// 设置描边
outlineMaterial.setProperty('u_outlineColor', new Vec4(1, 0.8, 0, 1));  // 金色描边
outlineMaterial.setProperty('u_outlineWidth', 3);
outlineMaterial.setProperty('u_texSize', new Vec2(512, 512));
```

### 7.12 创意效果八：色相/饱和度/明度调整

通过 HSL 颜色空间转换，实现类似 Photoshop 的色相、饱和度、亮度调整。

```glsl
// 片元着色器
CCProgram fsSource %{
  precision highp float;
  #include <builtin/uniforms/cc-global>

  in vec2 v_uv;

  uniform HSBParams {
    float u_hue;        // 色相偏移 (-1 ~ 1)，0 不变
    float u_saturation; // 饱和度 (-1 ~ 1)，0 不变，-1 全灰
    float u_brightness; // 明度 (-1 ~ 1)，0 不变
  };

  // RGB 转 HSV
  vec3 rgb2hsv(vec3 c) {
    vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
    vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
    vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
    float d = q.x - min(q.w, q.y);
    float e = 1.0e-10;
    return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
  }

  // HSV 转 RGB
  vec3 hsv2rgb(vec3 c) {
    vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
    vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
    return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
  }

  vec4 frag() {
    vec4 color = texture(cc_spriteTexture, v_uv);

    // 转换到 HSV
    vec3 hsv = rgb2hsv(color.rgb);

    // 调整色相（循环偏移）
    hsv.x = fract(hsv.x + u_hue);

    // 调整饱和度
    hsv.y = clamp(hsv.y + u_saturation, 0.0, 1.0);

    // 调整明度
    hsv.z = clamp(hsv.z + u_brightness, 0.0, 1.0);

    // 转回 RGB
    vec3 rgb = hsv2rgb(hsv);

    return vec4(rgb, color.a);
  }
}%
```

**TypeScript 控制**：

```typescript
// 偏冷色调
hsbMaterial.setProperty('u_hue', 0.6);         // 蓝色偏移
hsbMaterial.setProperty('u_saturation', 0.2);  // 加一点饱和度
hsbMaterial.setProperty('u_brightness', -0.1); // 稍微变暗

// 去色（黑白效果）
hsbMaterial.setProperty('u_saturation', -1.0);

// 负片色调
hsbMaterial.setProperty('u_hue', 0.5);  // 色相翻转 180 度
```

### 本章小技巧

**1. Shader 调试必备技巧**：在片元着色器中临时输出颜色值来验证计算是否正确。例如：`return vec4(v_uv.x, v_uv.y, 0.0, 1.0);` 可以可视化 UV 坐标分布，快速判断 UV 是否正常。

**2. Effect 资源复用**：同一个 Effect 资源可以被多个 Material 实例共享，通过 Material 的 `setProperty()` 为每个实例设置不同的参数值。不要为每个效果创建单独的 Effect 文件。

**3. 移动端 Shader 性能注意**：移动端 GPU 对 `discard`、`if/else` 分支、`for` 循环等操作敏感，尽量用数学计算替代分支判断。纹理采样次数也直接影响性能，控制采样次数在 5 次以内。

**4. 内置 Shader 变体收集**：在项目设置中开启「Shader 变体收集」功能，构建时会自动收集项目中用到的 Shader 组合，减少包体内的 Shader 冗余。

**5. 后处理效果的成本意识**：每个全屏后处理效果都会增加一次额外的全屏绘制，叠加多个后处理效果会让 DrawCall 翻倍。建议将多个后处理效果合并为一个 Effect 处理，减少渲染次数。

---

## 第八章：3D 开发基础

Cocos Creator 3.x 是 2D/3D 一体化引擎，除了 2D 游戏开发，也完整支持 3D 场景、模型、光照、物理等特性。本章从零讲解 3D 开发的核心知识点。

### 8.1 3D 场景与节点

#### 2D vs 3D 节点的区别

| 特性 | 2D 节点 | 3D 节点 |
|------|---------|---------|
| 变换组件 | `UITransform` | 无 UITransform（由 Mesh 决定尺寸） |
| 坐标系 | 2D 平面 (x, y) | 3D 空间 (x, y, z) |
| 渲染组件 | `Sprite`, `Label` | `MeshRenderer` |
| 常见父节点 | `Canvas` | 场景根节点或空节点 |

**创建 3D 对象**：在层级管理器中右键 →「创建」→「3D 对象」，可选：

| 3D 对象 | 说明 |
|---------|------|
| Cube | 立方体 |
| Sphere | 球体 |
| Plane | 平面 |
| Cylinder | 圆柱体 |
| Capsule | 胶囊体 |
| Cone | 圆锥体 |
| Torus | 圆环体 |

#### 3D 坐标系

Cocos Creator 3.x 使用**右手坐标系**：

```
        Y (上)
        |
        |
        +----- X (右)
       /
      /
     Z (前，指向屏幕外)
```

**关键区别**：2D 中 Y 轴向上，Z 轴控制层级；3D 中 Z 轴是深度方向，节点在 3D 空间中自由移动。

```typescript
// 3D 节点位置操作
this.node.setPosition(0, 1, 5);  // x, y, z
this.node.setRotationFromEuler(0, 45, 0);  // 绕 Y 轴旋转 45 度
this.node.setScale(2, 2, 2);  // 整体放大 2 倍
```

### 8.2 模型导入与 Mesh

#### 导入 3D 模型

Cocos Creator 支持导入 `.fbx`、`.gltf`、`.glb` 等格式的 3D 模型：

1. 将模型文件拖入资源管理器的 `assets` 目录
2. 引擎自动导入并生成 `.fbx.meta` 或 `.gltf.meta` 文件
3. 在资源管理器中选中模型，可在属性检查器中预览和设置

**导入设置**（选中模型后在属性检查器调整）：

| 参数 | 说明 |
|------|------|
| 动画 | 是否导入骨骼动画 |
| 材质 | 使用模型自带材质或外部材质 |
| 网格 | 是否合并子网格 |
| 缩放因子 | 模型缩放比例（通常为 1 或 0.01） |

#### MeshRenderer 和 MeshFilter

每个 3D 模型节点自带两个核心组件：

- **MeshFilter**：存储网格数据（顶点、三角形面）
- **MeshRenderer**：控制渲染方式（材质、阴影、反射等）

```typescript
import { MeshRenderer, MeshFilter, Material, Mesh } from 'cc';

// 获取/设置 Mesh
const meshFilter = this.node.getComponent(MeshFilter);
const currentMesh = meshFilter.mesh;

// 获取/设置材质
const meshRenderer = this.node.getComponent(MeshRenderer);
const currentMaterial = meshRenderer.material;
// 替换材质
meshRenderer.material = newMaterial;
// 设置多个材质（子网格）
meshRenderer.setMaterial(newMaterial, 0);  // 设置第 0 个子网格的材质
```

#### 程序化创建 Mesh

```typescript
import { Mesh, utils, gfx, Vec3, Color } from 'cc';

// 创建一个三角形 Mesh
function createTriangleMesh(): Mesh {
    const mesh = new Mesh();
    
    // 顶点数据：位置 + 颜色
    const positions: number[] = [
        0,  1, 0,   // 顶点0
       -1, -1, 0,   // 顶点1
        1, -1, 0,   // 顶点2
    ];
    const colors: number[] = [
        255, 0, 0, 255,   // 红
        0, 255, 0, 255,   // 绿
        0, 0, 255, 255,   // 蓝
    ];
    const indices: number[] = [0, 1, 2];
    
    mesh.reset({
        struct: {
            positions: { data: positions },
            colors: { data: colors },
        },
        data: [
            { values: positions, semantic: gfx.AttributeName.ATTR_POSITION },
            { values: colors, semantic: gfx.AttributeName.ATTR_COLOR },
        ],
        indices: indices,
        primitiveMode: gfx.PrimitiveMode.TRIANGLE_LIST,
    });
    
    return mesh;
}
```

### 8.3 3D 相机

3D 场景中，**相机决定了玩家看到什么**。Cocos Creator 提供两种相机类型：

| 相机类型 | 特点 | 适用场景 |
|----------|------|----------|
| **透视相机** (Perspective) | 近大远小，有消失点 | 3D 游戏、FPS、第三人称 |
| **正交相机** (Orthographic) | 无透视效果，等距 | 2.5D 游戏、小地图 |

#### 创建和配置相机

1. 在层级管理器中右键 →「创建」→「Camera」
2. 选中 Camera 节点，在属性检查器中配置：

| 参数 | 说明 |
|------|------|
| `ClearFlags` | 清除模式：天空盒/纯色/不清除 |
| `Projection` | 投影类型：透视/正交 |
| `FOV` | 视野角度（仅透视，默认 60） |
| `Near` / `Far` | 近/远裁剪面 |
| `Priority` | 渲染优先级（数值越大越后渲染） |

#### 相机控制脚本

```typescript
// OrbitCamera.ts —— 轨道相机（绕目标旋转 + 缩放）
import { _decorator, Component, Node, Vec3, EventMouse, input, Input } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('OrbitCamera')
export class OrbitCamera extends Component {
    @property(Node)
    target: Node = null;  // 观察目标

    @property
    rotateSpeed: number = 0.5;

    @property
    zoomSpeed: number = 5;

    @property
    minDistance: number = 2;

    @property
    maxDistance: number = 20;

    private _distance: number = 10;
    private _angleX: number = 0;   // 水平旋转角
    private _angleY: number = 30;  // 垂直旋转角

    onLoad() {
        input.on(Input.EventType.MOUSE_WHEEL, this.onMouseWheel, this);
    }

    update(dt: number) {
        // 鼠标拖拽旋转（PC 端）
        // 实际项目中可用 EventMouse 的 MOUSE_MOVE + MOUSE_DOWN 判断拖拽状态
        
        // 计算相机位置
        const radY = this._angleY * Math.PI / 180;
        const radX = this._angleX * Math.PI / 180;
        
        const x = this._distance * Math.sin(radX) * Math.cos(radY);
        const y = this._distance * Math.sin(radY);
        const z = this._distance * Math.cos(radX) * Math.cos(radY);
        
        const targetPos = this.target ? this.target.worldPosition : Vec3.ZERO;
        this.node.setWorldPosition(
            targetPos.x + x,
            targetPos.y + y,
            targetPos.z + z
        );
        
        // 相机看向目标
        this.node.lookAt(targetPos);
    }

    onMouseWheel(event: EventMouse) {
        this._distance -= event.getScrollY() * this.zoomSpeed * 0.01;
        this._distance = Math.max(this.minDistance, Math.min(this.maxDistance, this._distance));
    }

    onDestroy() {
        input.off(Input.EventType.MOUSE_WHEEL, this.onMouseWheel, this);
    }
}
```

#### 多相机渲染

Cocos Creator 支持多个相机同时渲染，常用于：
- **UI 层 + 3D 场景层**分离
- **小地图**独立渲染
- **后处理特效**相机

```typescript
// 设置相机的渲染层级（cullingMask）
// 在属性检查器中设置 Camera 的 Visibility，勾选需要渲染的 Layer
// 也可以代码设置：
const camera = this.node.getComponent(Camera);
// camera.visibility = 1 << 0;  // 只渲染 DEFAULT 层
```

### 8.4 光照系统

光照是 3D 场景的灵魂，Cocos Creator 提供四种光源类型。

#### 光源类型对比

| 光源类型 | 组件 | 特点 | 适用场景 |
|----------|------|------|----------|
| **方向光** | `DirectionalLight` | 平行光，无衰减 | 太阳光、全局主光源 |
| **点光源** | `PointLight` | 向四周发射，有衰减 | 灯泡、火把、爆炸 |
| **聚光灯** | `SpotLight` | 锥形区域，有衰减 | 手电筒、舞台灯光 |
| **环境光** | `Ambient` (场景设置) | 均匀照亮整个场景 | 基础照明、暗部补光 |

#### 创建和配置光源

1. 在层级管理器中右键 →「创建」→「Light」→ 选择光源类型
2. 选中光源节点，在属性检查器中配置：

**方向光属性**：
| 参数 | 说明 |
|------|------|
| Color | 光源颜色 |
| Intensity | 光照强度（默认 1） |
| ShadowEnabled | 是否启用阴影 |
| ShadowMapSize | 阴影贴图分辨率 |

**点光源/聚光灯额外属性**：
| 参数 | 说明 |
|------|------|
| Range | 光照范围（超出后无光照） |
| SpotAngle | 聚光灯锥角（仅聚光灯） |

#### 光照代码示例

```typescript
import { DirectionalLight, Vec3, Color } from 'cc';

// 获取方向光组件
const dirLight = this.node.getComponent(DirectionalLight);

// 修改光照颜色
dirLight.color = new Color(255, 200, 150, 255);  // 暖黄色

// 修改光照强度
dirLight.intensity = 1.5;

// 开启阴影
dirLight.shadowEnabled = true;
```

#### 环境光设置

在场景设置中配置（菜单栏「项目」→「项目设置」→「功能裁剪」中确认未裁剪光照）：

```typescript
import { director, Ambient } from 'cc';

// 获取场景环境光
const scene = director.getScene();
const ambient = scene.globals.ambient;

// 设置环境光颜色和强度
ambient.skyColor = new Color(100, 150, 255, 255);    // 天空色（上半球）
ambient.groundColor = new Color(50, 50, 50, 255);     // 地面色（下半球）
ambient.skyIllum = 0.5;  // 天空光照强度
ambient.groundIllum = 0.2;  // 地面光照强度
```

#### 阴影设置

启用阴影需要三步：
1. **光源**开启 `ShadowEnabled`
2. **模型**的 `MeshRenderer` 中开启 `ReceiveShadow` / `CastShadow`
3. **场景设置**中阴影类型不为 `NONE`

```typescript
// 设置模型接收/投射阴影
const meshRenderer = this.node.getComponent(MeshRenderer);
meshRenderer.receiveShadow = true;   // 接收阴影
meshRenderer.shadowCastingMode = 1;  // 投射阴影 (0=OFF, 1=ON)
```

### 8.5 材质系统

材质（Material）决定了 3D 模型的表面外观。

#### 内置材质类型

| 材质 | 说明 | 适用场景 |
|------|------|----------|
| `builtin-standard` | PBR 标准材质 | 大多数 3D 模型 |
| `builtin-unlit` | 无光照材质 | UI、特效、卡通渲染 |
| `builtin-toon` | 卡通渲染材质 | 二次元风格 |
| `builtin-phong` | Phong 光照模型 | 轻量级 3D 渲染 |

#### 创建和使用材质

1. 在资源管理器中右键 →「创建」→「Material」
2. 选择材质类型（Effect）
3. 设置材质属性（颜色、贴图、金属度、粗糙度等）
4. 将材质拖拽到模型的 `MeshRenderer.materials` 属性中

#### PBR 材质核心属性

| 属性 | 说明 |
|------|------|
| `mainColor` | 基础颜色（与贴图相乘） |
| `mainTexture` | 基础贴图（Albedo/Diffuse） |
| `normalMap` | 法线贴图（增加表面细节） |
| `metallic` | 金属度（0=非金属，1=金属） |
| `roughness` | 粗糙度（0=光滑镜面，1=完全粗糙） |
| `emissive` | 自发光颜色 |
| `emissiveScale` | 自发光强度 |

#### 代码动态修改材质

```typescript
import { Material, MeshRenderer, Color, Texture2D, resources } from 'cc';

const meshRenderer = this.node.getComponent(MeshRenderer);
const mat = meshRenderer.material;

// 修改颜色
mat.setProperty('mainColor', new Color(255, 0, 0, 255));

// 修改金属度和粗糙度
mat.setProperty('metallic', 0.8);
mat.setProperty('roughness', 0.2);

// 动态加载贴图并设置
resources.load('textures/gold_tex', Texture2D, (err, texture) => {
    if (!err) {
        mat.setProperty('mainTexture', texture);
    }
});

// 设置自发光
mat.setProperty('emissive', new Color(255, 100, 0, 255));
mat.setProperty('emissiveScale', 2.0);
```

### 8.6 天空盒

天空盒是包裹整个场景的巨大立方体，为 3D 场景提供远景背景和环境反射。

#### 设置天空盒

1. 在资源管理器中右键 →「创建」→「Skybox」
2. 设置天空盒的六面贴图或使用全景图（HDR/CubeMap）
3. 在场景的 Camera 组件中，将 `ClearFlags` 设置为 `SKYBOX`
4. 或在场景设置中配置全局天空盒：

```typescript
import { director, Skybox } from 'cc';

const scene = director.getScene();
const skybox = scene.globals.skybox;

// 启用天空盒
skybox.enabled = true;

// 设置天空盒资源（需要在编辑器中预先创建 Skybox 资源）
// skybox.envmap = yourSkyboxResource;
```

#### 创建程序化天空盒

```typescript
// 使用渐变纯色天空盒（不需要贴图）
// 方法：在 Camera 上将 ClearFlags 设为 SOLID_COLOR
const camera = this.node.getComponent(Camera);
camera.clearFlags = 0;  // SOLID_COLOR
// 在属性检查器中设置 ClearColor 为渐变色
```

### 8.7 3D 物理与碰撞

3D 物理系统与 2D 物理类似，但使用 3D 版本的组件。

#### 启用 3D 物理

在「项目设置」→「功能裁剪」中确认勾选「3D 物理」，或在代码中启用：

```typescript
import { PhysicsSystem } from 'cc';

// 启用 3D 物理引擎
PhysicsSystem.instance.enable = true;

// 设置重力
PhysicsSystem.instance.gravity = new Vec3(0, -9.81, 0);
```

#### 3D 刚体 (RigidBody)

```typescript
import { RigidBody, ERigidBodyType } from 'cc';

const rigidBody = this.node.getComponent(RigidBody);
// 如果没有，先添加：this.node.addComponent(RigidBody);

// 刚体类型
rigidBody.type = ERigidBodyType.DYNAMIC;   // 动态（受重力、碰撞影响）
rigidBody.type = ERigidBodyType.STATIC;    // 静态（不动，如地面）
rigidBody.type = ERigidBodyType.KINEMATIC; // 运动学（代码控制移动）

// 设置质量
rigidBody.mass = 1.0;

// 施加力
rigidBody.applyForce(new Vec3(0, 100, 0));  // 向上施加 100N 的力
rigidBody.applyImpulse(new Vec3(0, 50, 0)); // 瞬时冲量

// 设置速度
rigidBody.setLinearVelocity(new Vec3(5, 0, 0));
```

#### 3D 碰撞体

| 碰撞体类型 | 组件 | 说明 |
|------------|------|------|
| 盒子碰撞体 | `BoxCollider` | 矩形碰撞区域 |
| 球体碰撞体 | `SphereCollider` | 球形碰撞区域 |
| 胶囊碰撞体 | `CapsuleCollider` | 胶囊形碰撞区域 |
| 圆柱碰撞体 | `CylinderCollider` | 圆柱形碰撞区域 |
| 网格碰撞体 | `MeshCollider` | 使用模型网格作为碰撞（性能消耗大） |
| 地形碰撞体 | `TerrainCollider` | 地形专用碰撞 |

```typescript
import { BoxCollider, SphereCollider, ICollisionEvent } from 'cc';

// 添加盒子碰撞体
const boxCollider = this.node.addComponent(BoxCollider);
boxCollider.size = new Vec3(1, 1, 1);  // 长宽高
boxCollider.isTrigger = false;  // false=物理碰撞, true=触发器

// 监听碰撞事件
boxCollider.on('onCollisionEnter', (event: ICollisionEvent) => {
    console.log('碰撞开始:', event.otherCollider.node.name);
});

boxCollider.on('onCollisionExit', (event: ICollisionEvent) => {
    console.log('碰撞结束:', event.otherCollider.node.name);
});

// 触发器事件（isTrigger = true 时）
boxCollider.on('onTriggerEnter', (event) => {
    console.log('进入触发器');
});
```

#### 射线检测

```typescript
import { PhysicsSystem, geometry, Vec3 } from 'cc';

// 从指定位置向下发射射线
const ray = new geometry.Ray();
ray.o.set(0, 10, 0);   // 起点
ray.d.set(0, -1, 0);   // 方向（向下）

const mask = 0xffffffff;  // 检测所有层
const maxDistance = 100;

if (PhysicsSystem.instance.raycastClosest(ray, mask, maxDistance)) {
    const result = PhysicsSystem.instance.raycastClosestResult;
    const hitPoint = result.hitPoint;     // 碰撞点
    const hitNormal = result.hitNormal;   // 法线方向
    const hitNode = result.collider.node; // 碰撞到的节点
    console.log(`射线命中: ${hitNode.name}, 位置: ${hitPoint}`);
}
```

### 8.8 简单 3D 示例：旋转立方体

以下是一个完整的 3D 场景示例，创建一个旋转立方体并添加光照和相机控制。

```
场景结构：
Scene
├── Main Camera（带 OrbitCamera 脚本）
├── DirectionalLight（方向光）
├── Ground（地面平面 + 盒子碰撞体）
└── RotatingCube（立方体 + 刚体）
```

**步骤 1：创建场景**

1. 新建场景，删除默认的 Canvas 节点（3D 场景不需要）
2. 保留默认的 Main Camera

**步骤 2：创建地面**

1. 右键 →「创建」→「3D 对象」→「Plane」，命名为 `Ground`
2. 设置 `Ground` 的 Scale 为 `(10, 1, 10)`
3. 添加 `BoxCollider` 组件，设置 `Type = STATIC`

**步骤 3：创建立方体**

1. 右键 →「创建」→「3D 对象」→「Cube」，命名为 `RotatingCube`
2. 设置 Position 为 `(0, 3, 0)`
3. 添加 `RigidBody` 组件
4. 添加 `BoxCollider` 组件
5. 挂载以下脚本：

```typescript
// RotatingCube.ts
import { _decorator, Component, RigidBody, Vec3, KeyCode, input, Input, EventKeyboard } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('RotatingCube')
export class RotatingCube extends Component {
    @property
    rotateSpeed: number = 50;

    @property
    jumpForce: number = 200;

    private _rigidBody: RigidBody = null;

    onLoad() {
        this._rigidBody = this.node.getComponent(RigidBody);
        input.on(Input.EventType.KEY_DOWN, this.onKeyDown, this);
    }

    update(dt: number) {
        // 持续旋转效果
        const rot = this.node.eulerAngles;
        this.node.setRotationFromEuler(
            rot.x,
            rot.y + this.rotateSpeed * dt,
            rot.z
        );
    }

    onKeyDown(event: EventKeyboard) {
        if (event.keyCode === KeyCode.SPACE) {
            // 空格跳跃
            this._rigidBody.applyImpulse(new Vec3(0, this.jumpForce, 0));
        }
    }

    onDestroy() {
        input.off(Input.EventType.KEY_DOWN, this.onKeyDown, this);
    }
}
```

**步骤 4：创建光照**

1. 右键 →「创建」→「Light」→「Directional Light」
2. 设置 Rotation 为 `(45, 45, 0)`，让光从斜上方照下
3. 在属性检查器中设置 Color 为暖色，Intensity 为 `1.2`

**步骤 5：运行预览**

点击播放按钮，你会看到一个在 3D 空间中旋转的立方体，按空格键可以跳跃。

### 8.9 3D 拾取与射线检测

3D 拾取用于判断鼠标/触摸点击的是哪个 3D 物体，是 RTS、FPS 等游戏的基础交互方式。

```typescript
import { Camera, geometry, PhysicsSystem, input, Input, EventTouch } from 'cc';

@Component
export class Picker3D extends Component {
    @property(Camera)
    camera3D: Camera = null;

    onLoad() {
        input.on(Input.EventType.TOUCH_START, this.onTouch, this);
    }

    onTouch(event: EventTouch) {
        const touchPos = event.getUILocation();

        // 从屏幕坐标发射射线
        const ray = new geometry.Ray();
        this.camera3D.screenPointToRay(touchPos.x, touchPos.y, ray);

        // 方式一：物理射线检测（需要碰撞体）
        if (PhysicsSystem.instance.raycastClosest(ray)) {
            const result = PhysicsSystem.instance.raycastClosestResult;
            const hitNode = result.collider.node;
            console.log('点击了 3D 物体:', hitNode.name);
            console.log('碰撞点:', result.hitPoint);
            console.log('距离:', result.distance);
        }

        // 方式二：检测所有碰撞体
        const results = PhysicsSystem.instance.raycast(ray, 100, 0xFFFFFFFF);
        results.forEach((result, index) => {
            console.log(`命中 ${index}:`, result.collider.node.name);
        });
    }
}
```

**点击高亮效果**：

```typescript
// 点击物体时添加描边/发光效果
selectObject(node: Node) {
    // 取消上一个选中
    if (this._selectedNode) {
        const prevRenderer = this._selectedNode.getComponent(MeshRenderer);
        prevRenderer.material = this._defaultMaterial;
    }

    // 选中新物体
    this._selectedNode = node;
    const renderer = node.getComponent(MeshRenderer);
    renderer.material = this._highlightMaterial;  // 高亮材质
}
```

### 8.10 3D 粒子系统

3D 粒子系统比 2D 粒子系统功能更强大，支持更多特效。

**创建 3D 粒子**：

1. 右键层级管理器 → 创建 → 特效 → ParticleSystem
2. 在属性检查器中配置粒子参数

**核心属性**：

| 模块 | 说明 |
|------|------|
| Main | 持续时间、循环、预热、缩放模式 |
| Emission | 发射速率、爆发 |
| Shape | 发射器形状（球体、锥体、盒子等） |
| Velocity over Lifetime | 生命周期速度变化 |
| Color over Lifetime | 颜色渐变 |
| Size over Lifetime | 大小渐变 |
| Rotation over Lifetime | 旋转变化 |
| Texture Sheet | 序列帧动画 |
| Renderer | 渲染模式（Billboard、Mesh 等） |

**代码控制 3D 粒子**：

```typescript
import { ParticleSystem } from 'cc';

const ps = this.node.getComponent(ParticleSystem);

// 播放控制
ps.play();
ps.stop();
ps.pause();
ps.resume();
ps.clear();  // 清除所有粒子

// 一次性爆发
ps.loop = false;
ps.duration = 0.5;
ps.play();

// 修改发射速率
const emission = ps.emission;
emission.rateOverTime = 50;  // 每秒 50 个粒子

// 修改颜色
const colorOverLifetime = ps.colorOverLifetime;
colorOverLifetime.enabled = true;
const gradient = colorOverLifetime.gradient;
gradient.colorKeys = [
    new ColorKey(0, new Color(255, 0, 0, 255)),    // 起始红色
    new ColorKey(0.5, new Color(255, 255, 0, 255)), // 中间黄色
    new ColorKey(1, new Color(255, 0, 0, 0)),        // 结束透明
];

// 修改大小
const sizeOverLifetime = ps.sizeOverLifetime;
sizeOverLifetime.enabled = true;
sizeOverLifetime.size = new CurveRange();
sizeOverLifetime.size.constant = 1;
sizeOverLifetime.size.curve = new AnimationCurve();
sizeOverLifetime.size.curve.addKey(0, 0.5);   // 起始 0.5 倍大小
sizeOverLifetime.size.curve.addKey(1, 1.5);   // 结束 1.5 倍大小
```

### 8.11 LOD 与性能优化

LOD（Level of Detail）根据物体与相机的距离，自动切换不同精度的模型，是 3D 游戏的核心优化技术。

**配置 LOD**：

1. 选中 3D 模型节点
2. 添加 LOD Group 组件
3. 在 LOD Group 中设置多个 LOD 级别

| LOD 级别 | 距离 | 模型精度 |
|----------|------|----------|
| LOD 0 | 0 - 30m | 高精度（完整模型） |
| LOD 1 | 30m - 60m | 中精度（简化模型） |
| LOD 2 | 60m - 100m | 低精度（极简模型） |
| Culled | > 100m | 不渲染 |

**代码控制 LOD**：

```typescript
import { LODGroup, Camera } from 'cc';

// 获取 LOD 组件
const lodGroup = this.node.getComponent(LODGroup);

// 手动设置 LOD 级别
lodGroup.localReferencePoint = cameraNode.getPosition();

// 获取当前 LOD 级别
const currentLOD = lodGroup.getCurrentLOD();
console.log('当前 LOD 级别:', currentLOD);
```

**3D 性能优化清单**：

| 优化项 | 方法 | 效果 |
|--------|------|------|
| 模型面数 | 使用低多边形模型 | 减少顶点计算 |
| 纹理尺寸 | 压缩纹理，最大 1024x1024 | 减少显存占用 |
| 阴影 | 关闭不需要的阴影投射 | 减少 DrawCall |
| 光照 | 使用烘焙光照代替实时光照 | 大幅减少计算 |
| 合批 | 相同材质的物体合并 | 减少 DrawCall |
| 遮挡剔除 | 开启 Occlusion Culling | 不渲染被遮挡的物体 |
| 实例化 | 使用 GPU Instancing | 批量渲染相同模型 |

### 本章小技巧

**1. 3D 模型导入检查清单**：导入模型前确认：① 模型缩放为 1:1（可在导入设置中调整缩放因子）；② 材质球数量不超过 3 个（减少 DrawCall）；③ 顶点数控制在 1 万以内（移动端建议）。FBX 格式兼容性最好，GLTF 适合 Web 平台。

**2. 光照性能选择**：静态场景优先使用烘焙光照（Lightmap），动态物体使用 1 个主方向光 + 环境光即可。实时光源数量建议不超过 4 个，每个实时光源都会增加阴影计算和 DrawCall。

**3. 天空盒快速切换**：在场景的 `Skybox` 组件中拖入不同的天空盒材质即可切换天空效果。制作天空盒时，6 张贴图分辨率保持一致（建议 512x512），接缝处用 Photoshop 的「极坐标」滤镜处理。

**4. 3D 碰撞体选择**：简单形状（盒子、球体、胶囊体）的碰撞检测性能远优于 Mesh 碰撞体。能用组合碰撞体模拟的形状，不要用 Mesh 碰撞体。地面和墙壁用 BoxCollider，角色用 CapsuleCollider。

**5. 相机裁剪距离优化**：合理设置相机的 `Near` 和 `Far` 裁剪距离，过大的 Far 值会导致深度缓冲精度不足，出现 Z-Fighting 闪烁。一般场景 Far 设为 100-200 即可，大场景也建议不超过 500。

---

## 第九章：硬件能力与平台 API

Cocos Creator 引擎本身不直接封装麦克风、摄像头、NFC、蓝牙等硬件 API，但可以通过各运行平台的底层能力来调用。本章介绍在 **Web 浏览器**、**微信小游戏**、**原生 App** 三种平台下访问硬件的方法。

### 9.1 平台能力总览

| 硬件 | Web 平台 | 微信小游戏 | 原生 (iOS/Android) |
|------|----------|------------|-------------------|
| 麦克风 | `navigator.mediaDevices.getUserMedia()` | `wx.getRecorderManager()` | JSB 调用原生录音 API |
| 摄像头 | `navigator.mediaDevices.getUserMedia()` | `wx.createCamera()` | JSB 调用原生相机 API |
| NFC | `NDEFReader`（Chrome 仅限 Android） | `wx.getNFCAdapter()` | JSB 调用原生 NFC API |
| 蓝牙 | `navigator.bluetooth`（Chrome 仅限） | `wx.openBluetoothAdapter()` | JSB 调用原生蓝牙 API |
| 震动 | `navigator.vibrate()` | `wx.vibrateShort()` / `wx.vibrateLong()` | JSB 调用原生震动 |
| 陀螺仪 | `DeviceOrientationEvent` | `wx.onAccelerometerChange()` | JSB 调用原生传感器 |
| 剪贴板 | `navigator.clipboard` | `wx.setClipboardData()` | JSB 调用原生剪贴板 |

**核心思路**：封装一个平台适配层，根据运行环境自动选择对应的 API。

### 9.2 麦克风（录音）

#### Web 平台

```typescript
// MicrophoneManager.ts - Web 端录音
export class MicrophoneManager {
    private _mediaRecorder: MediaRecorder = null;
    private _audioChunks: Blob[] = [];
    private _stream: MediaStream = null;

    /** 开始录音 */
    async startRecord(): Promise<void> {
        try {
            this._stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            this._mediaRecorder = new MediaRecorder(this._stream);
            this._audioChunks = [];

            this._mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    this._audioChunks.push(event.data);
                }
            };

            this._mediaRecorder.start();
            console.log('录音开始');
        } catch (err) {
            console.error('麦克风权限被拒绝或不可用:', err);
        }
    }

    /** 停止录音，返回音频 Blob */
    stopRecord(): Promise<Blob> {
        return new Promise((resolve) => {
            if (!this._mediaRecorder) {
                resolve(null);
                return;
            }

            this._mediaRecorder.onstop = () => {
                const audioBlob = new Blob(this._audioChunks, { type: 'audio/webm' });
                // 停止所有音轨
                this._stream?.getTracks().forEach(track => track.stop());
                resolve(audioBlob);
            };

            this._mediaRecorder.stop();
        });
    }

    /** 播放录音 */
    playRecord(audioBlob: Blob) {
        const audioUrl = URL.createObjectURL(audioBlob);
        const audio = new Audio(audioUrl);
        audio.play();
    }
}
```

#### 微信小游戏平台

```typescript
// WxMicrophoneManager.ts - 微信小游戏端录音
export class WxMicrophoneManager {
    private _recorderManager: any = null;

    constructor() {
        if (typeof wx !== 'undefined') {
            this._recorderManager = wx.getRecorderManager();
        }
    }

    /** 开始录音 */
    startRecord(duration: number = 60000) {
        if (!this._recorderManager) {
            console.warn('非微信环境，无法录音');
            return;
        }

        this._recorderManager.onStart(() => {
            console.log('微信录音开始');
        });

        this._recorderManager.onError((err: any) => {
            console.error('微信录音错误:', err);
        });

        this._recorderManager.start({
            duration: duration,       // 最长录音时长 (ms)
            sampleRate: 44100,        // 采样率
            numberOfChannels: 1,      // 声道数
            encodeBitRate: 192000,    // 编码码率
            format: 'mp3',            // 格式: aac / mp3 / wav
        });
    }

    /** 停止录音 */
    stopRecord(): Promise<string> {
        return new Promise((resolve) => {
            if (!this._recorderManager) {
                resolve(null);
                return;
            }

            this._recorderManager.onStop((res: any) => {
                const tempFilePath = res.tempFilePath; // 录音文件临时路径
                console.log('录音文件:', tempFilePath);
                resolve(tempFilePath);
            });

            this._recorderManager.stop();
        });
    }

    /** 播放录音 */
    playRecord(filePath: string) {
        if (typeof wx === 'undefined') return;
        const innerAudioContext = wx.createInnerAudioContext();
        innerAudioContext.src = filePath;
        innerAudioContext.play();
    }
}
```

### 9.3 摄像头

#### Web 平台

```typescript
// CameraManager.ts - Web 端摄像头
export class CameraManager {
    private _video: HTMLVideoElement = null;
    private _stream: MediaStream = null;

    /** 打开摄像头，将画面渲染到 video 元素 */
    async openCamera(
        facingMode: 'user' | 'environment' = 'environment'
    ): Promise<HTMLVideoElement> {
        try {
            this._stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: facingMode,  // user=前置, environment=后置
                    width: { ideal: 1280 },
                    height: { ideal: 720 },
                },
                audio: false,
            });

            this._video = document.createElement('video');
            this._video.srcObject = this._stream;
            this._video.autoplay = true;
            this._video.playsInline = true;

            return this._video;
        } catch (err) {
            console.error('摄像头权限被拒绝或不可用:', err);
            return null;
        }
    }

    /** 拍照（截取当前帧） */
    capturePhoto(): string {
        if (!this._video) return null;

        const canvas = document.createElement('canvas');
        canvas.width = this._video.videoWidth;
        canvas.height = this._video.videoHeight;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(this._video, 0, 0);

        return canvas.toDataURL('image/jpeg', 0.9);
    }

    /** 关闭摄像头 */
    closeCamera() {
        this._stream?.getTracks().forEach(track => track.stop());
        this._video = null;
        this._stream = null;
    }
}
```

#### 微信小游戏平台

```typescript
// WxCameraManager.ts - 微信小游戏端摄像头
export class WxCameraManager {
    private _cameraContext: any = null;

    /** 创建相机 */
    createCamera(x: number, y: number, width: number, height: number) {
        if (typeof wx === 'undefined') {
            console.warn('非微信环境，无法使用相机');
            return;
        }

        this._cameraContext = wx.createCamera({
            x: x,
            y: y,
            width: width,
            height: height,
            devicePosition: 'back',  // front=前置, back=后置
            flash: 'off',            // off / on / auto / torch
        });

        // 监听相机初始化完成
        this._cameraContext.onInitDone(() => {
            console.log('相机初始化完成');
        });

        this._cameraContext.onError((err: any) => {
            console.error('相机错误:', err);
        });
    }

    /** 拍照 */
    takePhoto(): Promise<string> {
        return new Promise((resolve) => {
            if (!this._cameraContext) {
                resolve(null);
                return;
            }

            this._cameraContext.takePhoto({
                quality: 'high',
                success: (res: any) => {
                    console.log('拍照成功:', res.tempImagePath);
                    resolve(res.tempImagePath);
                },
                fail: (err: any) => {
                    console.error('拍照失败:', err);
                    resolve(null);
                },
            });
        });
    }

    /** 开始录像 */
    startRecord() {
        this._cameraContext?.startRecord({
            success: () => console.log('录像开始'),
            fail: (err: any) => console.error('录像开始失败:', err),
        });
    }

    /** 停止录像 */
    stopRecord(): Promise<string> {
        return new Promise((resolve) => {
            this._cameraContext?.stopRecord({
                success: (res: any) => {
                    console.log('录像文件:', res.tempVideoPath);
                    resolve(res.tempVideoPath);
                },
                fail: (err: any) => {
                    console.error('停止录像失败:', err);
                    resolve(null);
                },
            });
        });
    }

    /** 销毁相机 */
    destroy() {
        this._cameraContext?.destroy();
        this._cameraContext = null;
    }
}
```

### 9.4 NFC

#### Web 平台

```typescript
// NfcManager.ts - Web 端 NFC（仅 Android Chrome 支持）
export class NfcManager {
    private _reader: NDEFReader = null;

    /** 启动 NFC 读取 */
    async startScan(): Promise<void> {
        if (!('NDEFReader' in window)) {
            console.warn('当前浏览器不支持 NFC');
            return;
        }

        try {
            this._reader = new NDEFReader();
            await this._reader.scan();
            console.log('NFC 扫描已启动');

            this._reader.onreading = (event: any) => {
                const { message, serialNumber } = event;
                console.log('NFC 序列号:', serialNumber);

                for (const record of message.records) {
                    console.log('记录类型:', record.recordType);
                    console.log('媒体类型:', record.mediaType);

                    if (record.recordType === 'text') {
                        const decoder = new TextDecoder(record.encoding || 'utf-8');
                        console.log('文本内容:', decoder.decode(record.data));
                    } else if (record.recordType === 'url') {
                        const decoder = new TextDecoder();
                        console.log('URL:', decoder.decode(record.data));
                    }
                }
            };

            this._reader.onerror = (err: any) => {
                console.error('NFC 读取错误:', err);
            };
        } catch (err) {
            console.error('NFC 启动失败:', err);
        }
    }

    /** 停止 NFC 扫描 */
    stopScan() {
        this._reader = null;
    }
}
```

#### 微信小游戏平台

```typescript
// WxNfcManager.ts - 微信小游戏端 NFC
export class WxNfcManager {
    private _nfcAdapter: any = null;

    /** 初始化 NFC 适配器 */
    initNFC(): Promise<boolean> {
        return new Promise((resolve) => {
            if (typeof wx === 'undefined') {
                console.warn('非微信环境，无法使用 NFC');
                resolve(false);
                return;
            }

            this._nfcAdapter = wx.getNFCAdapter();

            this._nfcAdapter.getNFCState({
                success: (res: any) => {
                    console.log('NFC 状态:', res.state); // 0=未知 1=关闭 2=开启
                    resolve(res.state === 2);
                },
                fail: (err: any) => {
                    console.error('获取 NFC 状态失败:', err);
                    resolve(false);
                },
            });
        });
    }

    /** 开始监听 NFC 标签 */
    startDiscovery() {
        if (!this._nfcAdapter) return;

        this._nfcAdapter.onDiscovered((res: any) => {
            // 发现 NFC 标签
            console.log('NFC 标签类型:', res.techs);  // ['NFC-A', 'NFC-B', ...]
            console.log('NFC 标签 ID:', res.id);
        });

        this._nfcAdapter.startDiscovery({
            success: () => console.log('NFC 监听已启动'),
            fail: (err: any) => console.error('NFC 监听启动失败:', err),
        });
    }

    /** 停止监听 */
    stopDiscovery() {
        this._nfcAdapter?.stopDiscovery();
    }

    /** 写入 NDEF 数据到 NFC 标签 */
    writeNDEF(data: { text?: string; url?: string }) {
        if (!this._nfcAdapter) return;

        const records: any[] = [];
        if (data.text) {
            records.push({
                type: 'TEXT',
                content: data.text,
            });
        }
        if (data.url) {
            records.push({
                type: 'URI',
                content: data.url,
            });
        }

        this._nfcAdapter.writeNdefMessage({
            records: records,
            success: () => console.log('NFC 写入成功'),
            fail: (err: any) => console.error('NFC 写入失败:', err),
        });
    }
}
```

### 9.5 蓝牙

#### Web 平台

```typescript
// BluetoothManager.ts - Web 端蓝牙
export class BluetoothManager {
    private _device: BluetoothDevice = null;
    private _server: BluetoothRemoteGATTServer = null;

    /** 搜索并连接蓝牙设备 */
    async connect(serviceUUID: string): Promise<boolean> {
        if (!('bluetooth' in navigator)) {
            console.warn('当前浏览器不支持蓝牙');
            return false;
        }

        try {
            this._device = await navigator.bluetooth.requestDevice({
                acceptAllDevices: true,
                optionalServices: [serviceUUID],
            });

            console.log('已选择设备:', this._device.name);

            this._device.addEventListener('gattserverdisconnected', () => {
                console.log('蓝牙设备已断开');
            });

            this._server = await this._device.gatt.connect();
            console.log('蓝牙已连接');
            return true;
        } catch (err) {
            console.error('蓝牙连接失败:', err);
            return false;
        }
    }

    /** 读取特征值 */
    async readCharacteristic(
        serviceUUID: string,
        characteristicUUID: string
    ): Promise<DataView> {
        const service = await this._server.getPrimaryService(serviceUUID);
        const characteristic = await service.getCharacteristic(characteristicUUID);
        return await characteristic.readValue();
    }

    /** 写入特征值 */
    async writeCharacteristic(
        serviceUUID: string,
        characteristicUUID: string,
        value: ArrayBuffer
    ) {
        const service = await this._server.getPrimaryService(serviceUUID);
        const characteristic = await service.getCharacteristic(characteristicUUID);
        await characteristic.writeValue(value);
    }

    /** 断开连接 */
    disconnect() {
        this._device?.gatt?.disconnect();
    }
}
```

#### 微信小游戏平台

```typescript
// WxBluetoothManager.ts - 微信小游戏端蓝牙
export class WxBluetoothManager {
    private _connectedDeviceId: string = '';

    /** 初始化蓝牙适配器 */
    initBluetooth(): Promise<void> {
        return new Promise((resolve, reject) => {
            if (typeof wx === 'undefined') {
                reject(new Error('非微信环境'));
                return;
            }

            wx.openBluetoothAdapter({
                success: () => {
                    console.log('蓝牙适配器初始化成功');
                    // 监听蓝牙适配器状态变化
                    wx.onBluetoothAdapterStateChange((res: any) => {
                        console.log('蓝牙状态:', res.available ? '可用' : '不可用');
                    });
                    resolve();
                },
                fail: (err: any) => {
                    console.error('蓝牙初始化失败:', err);
                    reject(err);
                },
            });
        });
    }

    /** 开始搜索设备 */
    startScan(): Promise<any[]> {
        return new Promise((resolve) => {
            const devices: any[] = [];

            wx.onBluetoothDeviceFound((res: any) => {
                res.devices.forEach((device: any) => {
                    if (!device.name && !device.localName) return;
                    // 过滤已存在的设备
                    if (!devices.find(d => d.deviceId === device.deviceId)) {
                        devices.push(device);
                        console.log('发现设备:', device.name || device.localName);
                    }
                });
            });

            wx.startBluetoothDevicesDiscovery({
                allowDuplicatesKey: false,
                success: () => console.log('蓝牙搜索开始'),
                fail: (err: any) => console.error('搜索失败:', err),
            });

            // 10 秒后停止搜索
            setTimeout(() => {
                wx.stopBluetoothDevicesDiscovery();
                resolve(devices);
            }, 10000);
        });
    }

    /** 连接设备 */
    connectDevice(deviceId: string): Promise<void> {
        return new Promise((resolve, reject) => {
            wx.createBLEConnection({
                deviceId: deviceId,
                success: () => {
                    console.log('蓝牙设备连接成功');
                    this._connectedDeviceId = deviceId;
                    resolve();
                },
                fail: (err: any) => reject(err),
            });
        });
    }

    /** 获取服务列表 */
    getServices(): Promise<any[]> {
        return new Promise((resolve, reject) => {
            wx.getBLEDeviceServices({
                deviceId: this._connectedDeviceId,
                success: (res: any) => {
                    console.log('服务列表:', res.services);
                    resolve(res.services);
                },
                fail: (err: any) => reject(err),
            });
        });
    }

    /** 获取特征值列表 */
    getCharacteristics(serviceId: string): Promise<any[]> {
        return new Promise((resolve, reject) => {
            wx.getBLEDeviceCharacteristics({
                deviceId: this._connectedDeviceId,
                serviceId: serviceId,
                success: (res: any) => {
                    console.log('特征值列表:', res.characteristics);
                    resolve(res.characteristics);
                },
                fail: (err: any) => reject(err),
            });
        });
    }

    /** 监听特征值变化（notify） */
    notifyCharacteristic(
        serviceId: string,
        characteristicId: string,
        callback: (value: ArrayBuffer) => void
    ) {
        wx.notifyBLECharacteristicValueChange({
            deviceId: this._connectedDeviceId,
            serviceId: serviceId,
            characteristicId: characteristicId,
            state: true,
            success: () => {
                wx.onBLECharacteristicValueChange((res: any) => {
                    callback(res.value);
                });
            },
        });
    }

    /** 断开连接 */
    disconnect() {
        if (this._connectedDeviceId) {
            wx.closeBLEConnection({ deviceId: this._connectedDeviceId });
            this._connectedDeviceId = '';
        }
    }

    /** 关闭蓝牙适配器 */
    close() {
        wx.closeBluetoothAdapter();
    }
}
```

### 9.6 统一平台适配层

封装一个统一的硬件管理器，自动根据运行环境选择对应实现：

```typescript
// HardwareManager.ts - 统一硬件管理
export enum Platform {
    WEB = 'web',
    WECHAT = 'wechat',
    NATIVE = 'native',
}

export class HardwareManager {
    private static _platform: Platform;

    /** 检测当前平台 */
    static get platform(): Platform {
        if (this._platform) return this._platform;

        if (typeof wx !== 'undefined') {
            this._platform = Platform.WECHAT;
        } else if (typeof window !== 'undefined') {
            this._platform = Platform.WEB;
        } else {
            this._platform = Platform.NATIVE;
        }

        return this._platform;
    }

    /** 检测硬件是否可用 */
    static isAvailable(feature: string): boolean {
        switch (feature) {
            case 'microphone':
                if (this.platform === Platform.WEB) {
                    return !!(navigator.mediaDevices?.getUserMedia);
                }
                if (this.platform === Platform.WECHAT) {
                    return typeof wx.getRecorderManager === 'function';
                }
                return false;

            case 'camera':
                if (this.platform === Platform.WEB) {
                    return !!(navigator.mediaDevices?.getUserMedia);
                }
                if (this.platform === Platform.WECHAT) {
                    return typeof wx.createCamera === 'function';
                }
                return false;

            case 'nfc':
                if (this.platform === Platform.WEB) {
                    return 'NDEFReader' in window;
                }
                if (this.platform === Platform.WECHAT) {
                    return typeof wx.getNFCAdapter === 'function';
                }
                return false;

            case 'bluetooth':
                if (this.platform === Platform.WEB) {
                    return 'bluetooth' in navigator;
                }
                if (this.platform === Platform.WECHAT) {
                    return typeof wx.openBluetoothAdapter === 'function';
                }
                return false;

            case 'vibrate':
                if (this.platform === Platform.WEB) {
                    return 'vibrate' in navigator;
                }
                if (this.platform === Platform.WECHAT) {
                    return typeof wx.vibrateShort === 'function';
                }
                return false;

            default:
                return false;
        }
    }

    /** 震动反馈 */
    static vibrate(duration: 'short' | 'long' = 'short') {
        if (this.platform === Platform.WECHAT) {
            if (duration === 'short') {
                wx.vibrateShort({ type: 'medium' });
            } else {
                wx.vibrateLong();
            }
        } else if (this.platform === Platform.WEB) {
            navigator.vibrate?.(duration === 'short' ? 15 : 400);
        }
    }

    /** 获取设备信息摘要 */
    static getDeviceSummary() {
        const summary: any = {
            platform: this.platform,
            features: {},
        };

        const features = ['microphone', 'camera', 'nfc', 'bluetooth', 'vibrate'];
        features.forEach(f => {
            summary.features[f] = this.isAvailable(f);
        });

        return summary;
    }
}

// --- 使用示例 ---
// onLoad() {
//     const info = HardwareManager.getDeviceSummary();
//     console.log('设备信息:', info);
//
//     // 根据硬件可用性显示/隐藏功能按钮
//     this.micButton.active = info.features.microphone;
//     this.cameraButton.active = info.features.camera;
//     this.nfcButton.active = info.features.nfc;
//     this.bluetoothButton.active = info.features.bluetooth;
// }
```

### 9.7 陀螺仪与加速度计

陀螺仪和加速度计是移动游戏的核心传感器，可用于倾斜控制、摇一摇等功能。

**Web 平台**：

```typescript
// 陀螺仪（DeviceOrientation）
export class GyroManager {
    private static _alpha: number = 0;  // Z 轴旋转 (0~360)
    private static _beta: number = 0;   // X 轴旋转 (-180~180)
    private static _gamma: number = 0;  // Y 轴旋转 (-90~90)

    static start() {
        if (window.DeviceOrientationEvent) {
            window.addEventListener('deviceorientation', (event) => {
                this._alpha = event.alpha || 0;
                this._beta = event.beta || 0;
                this._gamma = event.gamma || 0;
            });
        }
    }

    /** 获取设备倾斜角度，返回 {x, y} 范围 -1~1 */
    static getTilt(): { x: number; y: number } {
        return {
            x: Math.max(-1, Math.min(1, this._gamma / 45)),  // 左右倾斜
            y: Math.max(-1, Math.min(1, this._beta / 45)),   // 前后倾斜
        };
    }
}

// 使用：倾斜控制角色移动
update(dt: number) {
    const tilt = GyroManager.getTilt();
    this.node.setPosition(
        this.node.position.x + tilt.x * 300 * dt,
        this.node.position.y + tilt.y * 300 * dt
    );
}
```

**微信小游戏平台**：

```typescript
// 微信小游戏陀螺仪
if (typeof wx !== 'undefined' && wx.startGyroscope) {
    wx.startGyroscope({
        interval: 'game',  // 游戏级更新频率
        success: () => {
            wx.onGyroscopeChange((res) => {
                // res.x, res.y, res.z 为角速度
                const gyroX = res.x;  // 绕 X 轴的角速度
                const gyroY = res.y;  // 绕 Y 轴的角速度
                const gyroZ = res.z;  // 绕 Z 轴的角速度
            });
        }
    });

    // 停止监听
    wx.stopGyroscope();
}

// 微信小游戏加速度计
wx.startAccelerometer({
    interval: 'game',
    success: () => {
        wx.onAccelerometerChange((res) => {
            // res.x, res.y, res.z 为加速度
            const accelX = res.x;
            const accelY = res.y;
            const accelZ = res.z;
        });
    }
});
```

**摇一摇检测**：

```typescript
export class ShakeDetector {
    private _lastX: number = 0;
    private _lastY: number = 0;
    private _lastZ: number = 0;
    private _shakeThreshold: number = 15;  // 摇晃阈值
    private _onShake: () => void;

    constructor(onShake: () => void) {
        this._onShake = onShake;

        if (typeof wx !== 'undefined') {
            wx.startAccelerometer({ interval: 'game' });
            wx.onAccelerometerChange((res) => {
                const delta = Math.abs(res.x - this._lastX)
                    + Math.abs(res.y - this._lastY)
                    + Math.abs(res.z - this._lastZ);
                if (delta > this._shakeThreshold) {
                    this._onShake();
                }
                this._lastX = res.x;
                this._lastY = res.y;
                this._lastZ = res.z;
            });
        }
    }
}
```

### 9.8 震动反馈

震动反馈是提升游戏手感的重要手段，常用于攻击命中、消除、爆炸等场景。

**Web 平台**：

```typescript
export class VibrateManager {
    /** 短震动 */
    static short() {
        if (navigator.vibrate) {
            navigator.vibrate(15);  // 15ms 短震
        }
    }

    /** 长震动 */
    static long() {
        if (navigator.vibrate) {
            navigator.vibrate(200);  // 200ms 长震
        }
    }

    /** 自定义震动模式 */
    static pattern(pattern: number[]) {
        if (navigator.vibrate) {
            // 模式：震100ms → 停50ms → 震100ms → 停50ms → 震200ms
            navigator.vibrate([100, 50, 100, 50, 200]);
        }
    }

    /** 停止震动 */
    static stop() {
        if (navigator.vibrate) {
            navigator.vibrate(0);
        }
    }
}
```

**微信小游戏平台**：

```typescript
// 微信小游戏震动
if (typeof wx !== 'undefined') {
    // 短震动（15ms）
    wx.vibrateShort({ type: 'light' });   // 轻
    wx.vibrateShort({ type: 'medium' });  // 中
    wx.vibrateShort({ type: 'heavy' });   // 重

    // 长震动（400ms）
    wx.vibrateLong();

    // 自定义震动模式（iOS 需要 iOS 10+）
    wx.vibrateShort({
        type: 'heavy',
        success: () => console.log('震动成功'),
        fail: (err) => console.log('震动失败:', err)
    });
}
```

### 9.9 剪贴板与系统分享

**剪贴板操作**：

```typescript
// Web 平台
export class ClipboardManager {
    static async copy(text: string): Promise<boolean> {
        try {
            await navigator.clipboard.writeText(text);
            console.log('已复制到剪贴板:', text);
            return true;
        } catch (err) {
            // 降级方案
            const textarea = document.createElement('textarea');
            textarea.value = text;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            return true;
        }
    }

    static async read(): Promise<string> {
        try {
            return await navigator.clipboard.readText();
        } catch (err) {
            return '';
        }
    }
}

// 微信小游戏平台
if (typeof wx !== 'undefined') {
    wx.setClipboardData({
        data: '要复制的文本',
        success: () => console.log('复制成功')
    });

    wx.getClipboardData({
        success: (res) => console.log('剪贴板内容:', res.data)
    });
}
```

**系统分享**：

```typescript
// Web 平台（Web Share API）
export class ShareManager {
    static async share(title: string, text: string, url?: string) {
        if (navigator.share) {
            try {
                await navigator.share({ title, text, url });
                return true;
            } catch (err) {
                console.log('分享取消或失败:', err);
                return false;
            }
        }
        // 降级：复制链接
        ClipboardManager.copy(`${title}\n${text}\n${url || ''}`);
        return false;
    }
}

// 微信小游戏平台
if (typeof wx !== 'undefined') {
    wx.shareAppMessage({
        title: '快来玩这个游戏！',
        imageUrl: '',  // 分享图片
        query: 'from=share'  // 携带参数
    });
}
```

### 本章小技巧

**1. 快速原型验证**：在开发复杂功能前，先在浏览器中用 `console.log` 输出关键数据，验证逻辑正确性后再编写 UI 部分，避免反复修改 UI 代码。

**2. 版本管理建议**：使用 Git 进行版本管理，`assets/` 目录下的 `.scene` 和 `.prefab` 文件是 JSON 格式，可以通过 `git diff` 查看变更。建议将 `library/` 和 `temp/` 目录加入 `.gitignore`。

**3. 构建前检查清单**：构建前确认：① 所有场景都已添加到构建列表；② 资源未使用已剔除；③ MD5 Cache 已开启；④ Source Map 已关闭；⑤ 各平台配置已正确设置。

**4. 分包策略**：将首场景必需资源放在主包，关卡资源按章节分包，非必要资源（如帮助页面、设置页面）放在远程包。微信小游戏主包限制 4MB，合理规划分包可以显著提高加载速度。

**5. 发布前性能基准**：在目标机型上运行游戏，确保 FPS 稳定在 60、DrawCall 不超过 100、内存占用不超过 200MB。使用 `profiler.showStats()` 在开发阶段持续监控。

**6. 热更新方案**：使用 Asset Bundle 远程加载实现热更新，将资源和配置表放在 CDN 上，通过版本号对比决定是否下载新资源。这样可以在不重新提交审核的情况下更新游戏内容。



---

## 第十章：完整 Demo 开发 ——「星空消除」

### 10.1 Demo 策划案

我们要开发一个三消类小游戏「星空消除」，核心玩法：

- **游戏类型**：三消益智游戏
- **棋盘**：6x6 网格，包含不同颜色的星星
- **操作**：点击相邻两个星星交换位置
- **消除规则**：3 个或以上同色星星连成一线（横/竖）即可消除
- **得分**：每消除一个星星 +10 分，连击有加成
- **特效**：消除动画、连击特效、扫光 Shader
- **界面**：开始界面、游戏主界面、结束结算界面

### 10.2 项目搭建与资源准备

**项目结构**：

```
assets/
├── scenes/
│   ├── Start.scene        # 开始场景
│   ├── Game.scene          # 游戏场景
│   └── End.scene           # 结束场景
├── scripts/
│   ├── GameManager.ts      # 游戏主管理器
│   ├── BoardController.ts   # 棋盘控制器
│   ├── Star.ts             # 星星组件
│   ├── UIManager.ts        # UI 管理
│   ├── ScoreManager.ts     # 分数管理
│   ├── AudioManager.ts     # 音频管理
│   └── Scenes/
│       ├── StartScene.ts
│       ├── GameScene.ts
│       └── EndScene.ts
├── prefabs/
│   ├── Star.prefab         # 星星预制体
│   ├── ScorePopup.prefab   # 分数弹出
│   └── ComboText.prefab    # 连击文字
├── textures/
│   ├── star_red.png
│   ├── star_blue.png
│   ├── star_green.png
│   ├── star_yellow.png
│   ├── star_purple.png
│   ├── bg.png
│   └── noise.png           # 噪声纹理（溶解效果用）
├── effects/
│   ├── dissolve.effect     # 溶解效果
│   └── sweep-light.effect  # 扫光效果
├── audio/
│   ├── bgm.mp3
│   ├── click.mp3
│   ├── match.mp3
│   └── combo.mp3
└── data/
    └── game-config.json
```

### 10.3 开始界面

**StartScene.ts**：

```typescript
import { _decorator, Component, Button, director } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('StartScene')
export class StartScene extends Component {
    @property(Button)
    startButton: Button = null;

    onLoad() {
        this.startButton.node.on(Button.EventType.CLICK, this.onStartClick, this);
    }

    onStartClick() {
        // 播放点击音效
        // AudioManager.instance.playSfx(clickClip);
        director.loadScene('Game');
    }
}
```

**开始界面 UI 布局**：

```
Canvas
├── Background (Sprite: bg.png)
├── Title (Label: "星空消除", FontSize: 64, 居中)
├── StartButton (Button)
│   └── Label: "开始游戏"
└── Version (Label: "v1.0", 右下角)
```

### 10.4 游戏主界面与棋盘

**GameScene.ts —— 场景初始化**：

```typescript
@ccclass('GameScene')
export class GameScene extends Component {
    @property(BoardController)
    boardController: BoardController = null;

    @property(Label)
    scoreLabel: Label = null;

    @property(Label)
    comboLabel: Label = null;

    @property(Label)
    timerLabel: Label = null;

    @property(Button)
    pauseButton: Button = null;

    private _gameTime: number = 60;  // 60 秒
    private _isPlaying: boolean = false;

    onLoad() {
        this.pauseButton.node.on(Button.EventType.CLICK, this.onPause, this);
        this.boardController.onMatch = this.onMatch.bind(this);
        this.boardController.onCombo = this.onCombo.bind(this);
    }

    start() {
        this.startGame();
    }

    startGame() {
        this._isPlaying = true;
        this._gameTime = 60;
        this.boardController.initBoard();
        ScoreManager.instance.reset();
        this.updateScoreDisplay();
    }

    update(deltaTime: number) {
        if (!this._isPlaying) return;

        this._gameTime -= deltaTime;
        this.timerLabel.string = Math.ceil(this._gameTime).toString();

        if (this._gameTime <= 0) {
            this._isPlaying = false;
            this.onGameOver();
        }
    }

    onMatch(count: number) {
        ScoreManager.instance.addScore(count * 10);
        this.updateScoreDisplay();
    }

    onCombo(comboCount: number) {
        ScoreManager.instance.addCombo(comboCount);
        this.updateScoreDisplay();
        this.showComboEffect(comboCount);
    }

    updateScoreDisplay() {
        this.scoreLabel.string = ScoreManager.instance.score.toString();
        this.comboLabel.string = `x${ScoreManager.instance.combo}`;
    }

    showComboEffect(count: number) {
        // 连击特效
        this.comboLabel.node.active = true;
        tween(this.comboLabel.node)
            .to(0.1, { scale: new Vec3(1.5, 1.5, 1) })
            .to(0.3, { scale: new Vec3(1, 1, 1) })
            .start();
    }

    onPause() {
        this._isPlaying = !this._isPlaying;
        // 显示暂停面板
    }

    onGameOver() {
        // 保存分数
        const bestScore = sys.localStorage.getItem('bestScore') || '0';
        if (ScoreManager.instance.score > parseInt(bestScore)) {
            sys.localStorage.setItem('bestScore', ScoreManager.instance.score.toString());
        }
        director.loadScene('End');
    }
}
```

### 10.5 消除逻辑核心实现

**BoardController.ts —— 棋盘核心逻辑**：

```typescript
import { _decorator, Component, Prefab, instantiate, Node, Vec2, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

// 星星类型
enum StarType {
    RED = 0,
    BLUE = 1,
    GREEN = 2,
    YELLOW = 3,
    PURPLE = 4
}

const ROWS = 6;
const COLS = 6;
const CELL_SIZE = 80;  // 每个格子大小
const STAR_TYPES = 5;  // 星星种类

@ccclass('BoardController')
export class BoardController extends Component {
    @property(Prefab)
    starPrefab: Prefab = null;

    @property(Node)
    boardNode: Node = null;

    @property([SpriteFrame])
    starSprites: SpriteFrame[] = [];

    // 棋盘数据（二维数组，存储每个格子的星星类型）
    private _board: number[][] = [];
    // 星星节点数组
    private _stars: Node[][] = [];

    // 选择状态
    private _selectedRow: number = -1;
    private _selectedCol: number = -1;
    private _isProcessing: boolean = false;

    // 回调
    onMatch: (count: number) => void;
    onCombo: (comboCount: number) => void;

    /** 初始化棋盘 */
    initBoard() {
        // 清空旧棋盘
        this.clearBoard();

        // 生成初始棋盘（确保没有初始可消除的排列）
        this._board = this.generateBoard();
        this.renderBoard();
    }

    /** 生成无初始消除的棋盘 */
    generateBoard(): number[][] {
        const board: number[][] = [];

        for (let row = 0; row < ROWS; row++) {
            board[row] = [];
            for (let col = 0; col < COLS; col++) {
                let type: number;
                do {
                    type = Math.floor(Math.random() * STAR_TYPES);
                } while (this.wouldMatch(board, row, col, type));
                board[row][col] = type;
            }
        }

        return board;
    }

    /** 检查放置某类型星星是否会产生消除 */
    wouldMatch(board: number[][], row: number, col: number, type: number): boolean {
        // 检查水平方向（左边两个）
        if (col >= 2 &&
            board[row][col - 1] === type &&
            board[row][col - 2] === type) {
            return true;
        }
        // 检查垂直方向（上面两个）
        if (row >= 2 &&
            board[row - 1] !== undefined &&
            board[row - 1][col] === type &&
            board[row - 2] !== undefined &&
            board[row - 2][col] === type) {
            return true;
        }
        return false;
    }

    /** 渲染棋盘 */
    renderBoard() {
        const startX = -(COLS - 1) * CELL_SIZE / 2;
        const startY = -(ROWS - 1) * CELL_SIZE / 2;

        for (let row = 0; row < ROWS; row++) {
            this._stars[row] = [];
            for (let col = 0; col < COLS; col++) {
                const star = instantiate(this.starPrefab);
                star.setPosition(startX + col * CELL_SIZE, startY + row * CELL_SIZE, 0);
                this.boardNode.addChild(star);

                // 设置星星外观
                const sprite = star.getComponent(Sprite);
                sprite.spriteFrame = this.starSprites[this._board[row][col]];

                // 设置星星组件
                const starComp = star.getComponent(Star);
                starComp.init(row, col, this._board[row][col]);
                starComp.onClick = this.onStarClick.bind(this);

                this._stars[row][col] = star;
            }
        }
    }

    /** 点击星星 */
    onStarClick(row: number, col: number) {
        if (this._isProcessing) return;

        if (this._selectedRow === -1) {
            // 第一次选择
            this._selectedRow = row;
            this._selectedCol = col;
            this.highlightStar(row, col, true);
        } else {
            // 第二次选择
            this.highlightStar(this._selectedRow, this._selectedCol, false);

            // 检查是否相邻
            if (this.isAdjacent(this._selectedRow, this._selectedCol, row, col)) {
                this.swapStars(this._selectedRow, this._selectedCol, row, col);
            }

            this._selectedRow = -1;
            this._selectedCol = -1;
        }
    }

    /** 判断是否相邻 */
    isAdjacent(r1: number, c1: number, r2: number, c2: number): boolean {
        const dr = Math.abs(r1 - r2);
        const dc = Math.abs(c1 - c2);
        return (dr === 1 && dc === 0) || (dr === 0 && dc === 1);
    }

    /** 交换两颗星星 */
    async swapStars(r1: number, c1: number, r2: number, c2: number) {
        this._isProcessing = true;

        // 交换数据
        const temp = this._board[r1][c1];
        this._board[r1][c1] = this._board[r2][c2];
        this._board[r2][c2] = temp;

        // 交换节点
        const tempNode = this._stars[r1][c1];
        this._stars[r1][c1] = this._stars[r2][c2];
        this._stars[r2][c2] = tempNode;

        // 更新星星组件数据
        this._stars[r1][c1].getComponent(Star).init(r1, c1, this._board[r1][c1]);
        this._stars[r2][c2].getComponent(Star).init(r2, c2, this._board[r2][c2]);

        // 播放交换动画
        await this.animateSwap(r1, c1, r2, c2);

        // 检查消除
        const matches = this.findMatches();
        if (matches.length > 0) {
            await this.processMatches(matches);
        } else {
            // 换回来
            this._isProcessing = false;
            await this.swapStars(r2, c2, r1, c1);
        }

        this._isProcessing = false;
    }

    /** 交换动画 */
    animateSwap(r1: number, c1: number, r2: number, c2: number): Promise<void> {
        return new Promise(resolve => {
            const pos1 = this._stars[r1][c1].position.clone();
            const pos2 = this._stars[r2][c2].position.clone();

            tween(this._stars[r1][c1])
                .to(0.2, { position: pos2 })
                .start();

            tween(this._stars[r2][c2])
                .to(0.2, { position: pos1 })
                .call(() => resolve())
                .start();
        });
    }

    /** 查找所有可消除的组合 */
    findMatches(): { row: number, col: number }[] {
        const matched = new Set<string>();

        // 水平检测
        for (let row = 0; row < ROWS; row++) {
            for (let col = 0; col < COLS - 2; col++) {
                const type = this._board[row][col];
                if (type === -1) continue;

                if (this._board[row][col + 1] === type &&
                    this._board[row][col + 2] === type) {
                    // 找到至少 3 连
                    let endCol = col + 2;
                    while (endCol + 1 < COLS && this._board[row][endCol + 1] === type) {
                        endCol++;
                    }
                    for (let c = col; c <= endCol; c++) {
                        matched.add(`${row},${c}`);
                    }
                }
            }
        }

        // 垂直检测
        for (let col = 0; col < COLS; col++) {
            for (let row = 0; row < ROWS - 2; row++) {
                const type = this._board[row][col];
                if (type === -1) continue;

                if (this._board[row + 1][col] === type &&
                    this._board[row + 2][col] === type) {
                    let endRow = row + 2;
                    while (endRow + 1 < ROWS && this._board[endRow + 1][col] === type) {
                        endRow++;
                    }
                    for (let r = row; r <= endRow; r++) {
                        matched.add(`${r},${col}`);
                    }
                }
            }
        }

        return Array.from(matched).map(key => {
            const [r, c] = key.split(',').map(Number);
            return { row: r, col: c };
        });
    }

    /** 处理消除 */
    async processMatches(matches: { row: number, col: number }[]) {
        const matchCount = matches.length;

        // 播放消除动画
        await this.animateRemove(matches);

        // 更新棋盘
        for (const { row, col } of matches) {
            this._board[row][col] = -1;  // 标记为空
        }

        // 触发消除回调
        this.onMatch?.(matchCount);

        // 下落
        await this.dropStars();

        // 填充新星星
        await this.fillBoard();

        // 递归检查是否有新的消除（连击）
        const newMatches = this.findMatches();
        if (newMatches.length > 0) {
            this.onCombo?.(1);
            await this.processMatches(newMatches);
        }
    }

    /** 消除动画 */
    animateRemove(matches: { row: number, col: number }[]): Promise<void> {
        return new Promise(resolve => {
            let completed = 0;
            const total = matches.length;

            for (const { row, col } of matches) {
                const star = this._stars[row][col];
                if (!star) {
                    completed++;
                    if (completed >= total) resolve();
                    continue;
                }

                tween(star)
                    .to(0.2, { scale: new Vec3(1.3, 1.3, 1) })
                    .to(0.15, { scale: new Vec3(0, 0, 1) })
                    .call(() => {
                        star.destroy();
                        completed++;
                        if (completed >= total) resolve();
                    })
                    .start();
            }
        });
    }

    /** 星星下落 */
    dropStars(): Promise<void> {
        return new Promise(resolve => {
            let hasDrop = true;
            const dropPromises: Promise<void>[] = [];

            for (let col = 0; col < COLS; col++) {
                // 从底部向上扫描
                let emptyRow = ROWS - 1;
                for (let row = ROWS - 1; row >= 0; row--) {
                    if (this._board[row][col] !== -1) {
                        if (row !== emptyRow) {
                            // 下落
                            this._board[emptyRow][col] = this._board[row][col];
                            this._board[row][col] = -1;

                            this._stars[emptyRow][col] = this._stars[row][col];
                            this._stars[row][col] = null;

                            const targetPos = this.getPosition(emptyRow, col);
                            const star = this._stars[emptyRow][col];
                            star.getComponent(Star).init(emptyRow, col, this._board[emptyRow][col]);

                            dropPromises.push(new Promise(done => {
                                tween(star)
                                    .to(0.2, { position: targetPos })
                                    .call(() => done())
                                    .start();
                            }));
                        }
                        emptyRow--;
                    }
                }
            }

            if (dropPromises.length === 0) {
                resolve();
            } else {
                Promise.all(dropPromises).then(() => resolve());
            }
        });
    }

    /** 填充空位 */
    fillBoard(): Promise<void> {
        return new Promise(resolve => {
            const fillPromises: Promise<void>[] = [];

            for (let col = 0; col < COLS; col++) {
                for (let row = 0; row < ROWS; row++) {
                    if (this._board[row][col] === -1) {
                        const type = Math.floor(Math.random() * STAR_TYPES);
                        this._board[row][col] = type;

                        const star = instantiate(this.starPrefab);
                        // 从顶部生成
                        star.setPosition(this.getPosition(-1, col));
                        star.getComponent(Sprite).spriteFrame = this.starSprites[type];
                        star.getComponent(Star).init(row, col, type);
                        star.getComponent(Star).onClick = this.onStarClick.bind(this);

                        this.boardNode.addChild(star);
                        this._stars[row][col] = star;

                        fillPromises.push(new Promise(done => {
                            tween(star)
                                .to(0.3, { position: this.getPosition(row, col) })
                                .call(() => done())
                                .start();
                        }));
                    }
                }
            }

            if (fillPromises.length === 0) {
                resolve();
            } else {
                Promise.all(fillPromises).then(() => resolve());
            }
        });
    }

    /** 获取格子的世界坐标 */
    getPosition(row: number, col: number): Vec3 {
        const startX = -(COLS - 1) * CELL_SIZE / 2;
        const startY = -(ROWS - 1) * CELL_SIZE / 2;
        return new Vec3(startX + col * CELL_SIZE, startY + row * CELL_SIZE, 0);
    }

    /** 高亮星星 */
    highlightStar(row: number, col: number, highlight: boolean) {
        const star = this._stars[row][col];
        if (!star) return;
        tween(star)
            .to(0.1, { scale: highlight ? new Vec3(1.2, 1.2, 1) : new Vec3(1, 1, 1) })
            .start();
    }

    clearBoard() {
        this.boardNode.removeAllChildren();
        this._board = [];
        this._stars = [];
    }
}
```

**Star.ts —— 星星组件**：

```typescript
import { _decorator, Component, Sprite, SpriteFrame, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('Star')
export class Star extends Component {
    @property(Sprite)
    sprite: Sprite = null;

    row: number;
    col: number;
    type: number;

    onClick: (row: number, col: number) => void;

    init(row: number, col: number, type: number) {
        this.row = row;
        this.col = col;
        this.type = type;
    }

    onLoad() {
        this.node.on(Node.EventType.TOUCH_END, this.onTouch, this);
    }

    onTouch() {
        this.onClick?.(this.row, this.col);
    }
}
```

### 10.6 分数与连击系统

**ScoreManager.ts**：

```typescript
export class ScoreManager {
    private static _instance: ScoreManager;
    static get instance() {
        if (!this._instance) this._instance = new ScoreManager();
        return this._instance;
    }

    score: number = 0;
    combo: number = 0;
    private _comboTimer: number = 0;
    private _comboTimeout: number = 2.0;  // 2 秒内连续消除算连击

    reset() {
        this.score = 0;
        this.combo = 0;
        this._comboTimer = 0;
    }

    addScore(points: number) {
        this.score += points * (1 + this.combo * 0.5);  // 连击加成
    }

    addCombo(count: number) {
        this.combo += count;
        this._comboTimer = this._comboTimeout;
    }

    update(dt: number) {
        if (this._comboTimer > 0) {
            this._comboTimer -= dt;
            if (this._comboTimer <= 0) {
                this.combo = 0;
            }
        }
    }
}
```

### 10.7 特效与动画

**消除粒子特效**：

```typescript
// 在 BoardController 的 animateRemove 中添加粒子效果
showParticleEffect(pos: Vec3) {
    const particleNode = instantiate(this.particlePrefab);
    particleNode.setPosition(pos);
    this.boardNode.addChild(particleNode);

    // 粒子播完后自动销毁
    this.scheduleOnce(() => {
        particleNode.destroy();
    }, 2);
}
```

**Shake 震动效果（相机抖动）**：

```typescript
// CameraShake.ts
import { _decorator, Component, tween, Vec3 } from 'cc';
const { ccclass } = _decorator;

@ccclass('CameraShake')
export class CameraShake extends Component {
    shake(duration: number = 0.3, intensity: number = 10) {
        const originalPos = this.node.position.clone();

        tween(this.node)
            .to(duration / 4, { position: new Vec3(originalPos.x + intensity, originalPos.y, 0) })
            .to(duration / 4, { position: new Vec3(originalPos.x - intensity, originalPos.y, 0) })
            .to(duration / 4, { position: new Vec3(originalPos.x, originalPos.y + intensity, 0) })
            .to(duration / 4, { position: originalPos })
            .start();
    }
}
```

**分数弹出效果**：

```typescript
// ScorePopup.ts
@ccclass('ScorePopup')
export class ScorePopup extends Component {
    show(score: number, position: Vec3) {
        this.node.setPosition(position);
        this.node.getComponent(Label).string = `+${score}`;

        tween(this.node)
            .parallel(
                tween().to(0.5, { position: new Vec3(position.x, position.y + 80, 0) }),
                tween().to(0.5, { scale: new Vec3(1.5, 1.5, 1) })
            )
            .to(0.2, { scale: new Vec3(0, 0, 1) })
            .call(() => this.node.destroy())
            .start();
    }
}
```

### 10.8 音效与震动反馈

**AudioManager.ts**（完整版）：

```typescript
import { AudioClip, AudioEngine, resources } from 'cc';

export class AudioManager {
    private static _instance: AudioManager;
    static get instance() {
        if (!this._instance) this._instance = new AudioManager();
        return this._instance;
    }

    private _musicEnabled: boolean = true;
    private _sfxEnabled: boolean = true;
    private _musicVolume: number = 0.5;
    private _sfxVolume: number = 1.0;
    private _currentMusicId: number = -1;

    private _clips: Map<string, AudioClip> = new Map();

    /** 预加载音效 */
    preload() {
        const clipNames = ['click', 'match', 'combo', 'bgm'];
        clipNames.forEach(name => {
            resources.load(`audio/${name}`, AudioClip, (err, clip) => {
                if (!err) this._clips.set(name, clip);
            });
        });
    }

    playMusic(name: string = 'bgm') {
        if (!this._musicEnabled) return;
        const clip = this._clips.get(name);
        if (!clip) return;

        if (this._currentMusicId >= 0) {
            AudioEngine.stop(this._currentMusicId);
        }
        this._currentMusicId = AudioEngine.play(clip, true, this._musicVolume);
    }

    playSfx(name: string) {
        if (!this._sfxEnabled) return;
        const clip = this._clips.get(name);
        if (!clip) return;

        AudioEngine.play(clip, false, this._sfxVolume);
    }

    stopMusic() {
        if (this._currentMusicId >= 0) {
            AudioEngine.stop(this._currentMusicId);
            this._currentMusicId = -1;
        }
    }

    toggleMusic() {
        this._musicEnabled = !this._musicEnabled;
        if (this._musicEnabled) {
            this.playMusic();
        } else {
            this.stopMusic();
        }
    }

    toggleSfx() {
        this._sfxEnabled = !this._sfxEnabled;
    }
}
```

**振动反馈（移动端）**：

```typescript
// 微信小游戏震动
if (typeof wx !== 'undefined') {
    wx.vibrateShort({ type: 'light' });  // 轻震
    // wx.vibrateShort({ type: 'medium' });  // 中震
    // wx.vibrateShort({ type: 'heavy' });  // 重震
    // wx.vibrateLong();  // 长震
}

// 通用写法
export function vibrateShort() {
    if (typeof wx !== 'undefined' && wx.vibrateShort) {
        wx.vibrateShort({ type: 'light' });
    } else if (navigator.vibrate) {
        navigator.vibrate(15);
    }
}
```

### 10.9 结束界面与结算

**EndScene.ts**：

```typescript
import { _decorator, Component, Label, Button, director, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('EndScene')
export class EndScene extends Component {
    @property(Label)
    scoreLabel: Label = null;

    @property(Label)
    bestScoreLabel: Label = null;

    @property(Label)
    rankLabel: Label = null;

    @property(Button)
    restartButton: Button = null;

    @property(Button)
    homeButton: Button = null;

    onLoad() {
        this.restartButton.node.on(Button.EventType.CLICK, () => {
            director.loadScene('Game');
        });

        this.homeButton.node.on(Button.EventType.CLICK, () => {
            director.loadScene('Start');
        });

        this.showResult();
    }

    showResult() {
        const score = ScoreManager.instance.score;
        const bestScore = parseInt(sys.localStorage.getItem('bestScore') || '0');

        this.scoreLabel.string = `本次得分：${score}`;
        this.bestScoreLabel.string = `最高记录：${Math.max(score, bestScore)}`;

        // 评级
        if (score >= 500) {
            this.rankLabel.string = 'S';
        } else if (score >= 300) {
            this.rankLabel.string = 'A';
        } else if (score >= 150) {
            this.rankLabel.string = 'B';
        } else {
            this.rankLabel.string = 'C';
        }

        // 入场动画
        tween(this.scoreLabel.node)
            .to(0.5, { scale: new Vec3(1.2, 1.2, 1) })
            .to(0.3, { scale: new Vec3(1, 1, 1) })
            .start();
    }
}
```

### 10.10 构建发布

**发布流程**：

1. 菜单栏 → 项目 → 构建发布
2. 选择发布平台：
   - **Web Mobile**：H5 网页版
   - **Web Desktop**：PC 网页版
   - **微信小游戏**：需要配置 AppID
   - **Android**：需安装 Android Studio 和 NDK
   - **iOS**：需要 macOS + Xcode

**构建配置要点**：

| 配置项 | 说明 |
|--------|------|
| 主包压缩类型 | 建议选「合并依赖」减小包体 |
| 内联所有 SpriteFrame | 开启可减少 DrawCall |
| 跳过未使用的资源 | 开启可减小包体积 |
| MD5 缓存 | 开启后文件名带 hash，利于 CDN 缓存 |

**微信小游戏发布**：

1. 构建发布 → 选择「微信小游戏」
2. 填写 AppID（从小游戏后台获取）
3. 构建完成后，用微信开发者工具打开 `build/wechatgame` 目录
4. 在开发者工具中预览、上传

### 10.11 性能优化要点

**1. 减少 DrawCall（合批渲染）**

```typescript
// 启用自动合批（项目设置中默认开启）
// 同一图集（Atlas）的 Sprite，使用相同材质，且不穿插其他材质时自动合批

// 手动合批：使用 SpriteAtlas
// 在资源管理器中右键 → 创建 → SpriteAtlas
// 将小图拖入 Atlas 中，引擎自动合批使用同一 Atlas 的 Sprite
```

**2. 动静分离**

```typescript
// 将不常变化的 UI 放在一个节点下，频繁变化的放在另一个节点下
// 减少引擎的脏标记传播

// 例如：将静态背景放在一个独立节点，动态元素放在另一个节点
Canvas
├── StaticLayer（不常变化：背景、装饰）
└── DynamicLayer（频繁变化：棋子、特效、分数）
```

**3. 减少节点数量**

```typescript
// 使用对象池替代频繁创建销毁
// 使用 Graphics 绘制替代大量小 Sprite 节点
// 隐藏而非销毁不常用的 UI（active = false）
```

**4. 降低 Update 频率**

```typescript
// 不需要每帧执行的逻辑，使用定时器
this.schedule(() => {
    this.updateAI(); // 每秒更新一次 AI
}, 1);

// 或使用帧计数器
private _frameCount: number = 0;
update(dt: number) {
    this._frameCount++;
    if (this._frameCount % 3 !== 0) return; // 每 3 帧执行一次
    this.heavyLogic();
}
```

**5. 纹理压缩**

```
在项目设置中选择纹理压缩格式：
- iOS: PVRTC
- Android: ETC2
- Web: 使用 WebP 或 JPG
```

### 10.12 微信小游戏常用 API

```typescript
// 检测是否在微信环境
const isWx = typeof wx !== 'undefined';

// --- 登录 ---
wx.login({
    success(res) {
        console.log('code:', res.code); // 发送到服务端换取 openId
    }
});

// --- 获取用户信息（需用户主动点击触发授权） ---
// 注意：wx.getUserInfo 在新版基础库中已废弃，直接调用只会返回匿名用户信息。
// 正确的做法是使用 wx.getUserProfile，且必须由用户点击按钮等交互主动触发。
wx.getUserProfile({
    desc: '用于展示游戏排行榜',
    success(res) {
        const userInfo = res.userInfo;
        console.log('昵称:', userInfo.nickName);
        console.log('头像:', userInfo.avatarUrl);
    },
    fail() {
        console.log('用户拒绝了授权');
    }
});

// --- 分享 ---
wx.shareAppMessage({
    title: '快来玩星空消除！',
    imageUrl: '',  // 分享图片 URL
    query: 'from=share'  // 携带参数
});

// 监听分享（自定义分享内容）
wx.onShareAppMessage(() => {
    return {
        title: `我得了 ${ScoreManager.instance.score} 分！`,
        imageUrl: '',
        query: `inviteCode=xxx`
    };
});

// --- 激励视频广告 ---
let videoAd = null;
// 创建激励视频广告
// videoAd = wx.createRewardedVideoAd({ adUnitId: 'xxxx' });

// 监听广告加载
// videoAd.onLoad(() => { ... });
// videoAd.onError((err) => { ... });
// videoAd.onClose((res) => {
//     if (res.isEnded) {
//         // 播放完毕，发放奖励
//     }
// });
// videoAd.show(); // 展示广告

// --- 排行榜 ---
// 上传分数
wx.setUserCloudStorage({
    KVDataList: [{ key: 'score', value: score.toString() }],
    success: () => console.log('分数上传成功')
});

// 获取好友排行
wx.getFriendCloudStorage({
    keyList: ['score'],
    success: (res) => {
        const rankList = res.data
            .sort((a, b) => (parseInt(b.KVDataList[0].value) - parseInt(a.KVDataList[0].value)));

        rankList.forEach((item, index) => {
            console.log(`${index + 1}. ${item.nickname}: ${item.KVDataList[0].value}`);
        });
    }
});

// --- 获取系统信息 ---
const systemInfo = wx.getSystemInfoSync();
console.log('屏幕宽度:', systemInfo.screenWidth);
console.log('屏幕高度:', systemInfo.screenHeight);
console.log('设备像素比:', systemInfo.pixelRatio);
console.log('平台:', systemInfo.platform);  // ios / android / devtools
```

### 10.13 完整项目架构设计模式

一个可维护的游戏项目需要合理的架构设计。以下是经过实践验证的「管理器 + 事件驱动」架构。

**架构总览**：

```
┌─────────────────────────────────────┐
│            GameManager              │  ← 游戏总控（场景切换、状态管理）
├─────────────────────────────────────┤
│  ┌─────────┐ ┌─────────┐ ┌───────┐ │
│  │ EventBus │ │AudioMgr │ │ConfigMgr│ │  ← 全局服务层
│  └─────────┘ └─────────┘ └───────┘ │
├─────────────────────────────────────┤
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌────┐ │
│  │Player│ │Enemy │ │UI    │ │Save│ │  ← 业务逻辑层
│  └──────┘ └──────┘ └──────┘ └────┘ │
└─────────────────────────────────────┘
```

**核心管理器实现**：

```typescript
// GameManager.ts —— 游戏总控制器
import { _decorator, Component, director, game } from 'cc';
const { ccclass } = _decorator;

export enum GameState {
    BOOT,       // 启动
    LOADING,    // 加载中
    MENU,       // 主菜单
    PLAYING,    // 游戏中
    PAUSED,     // 暂停
    GAME_OVER,  // 游戏结束
}

@ccclass('GameManager')
export class GameManager extends Component {
    private static _instance: GameManager = null;
    static get instance(): GameManager { return this._instance; }

    private _state: GameState = GameState.BOOT;

    onLoad() {
        if (GameManager._instance) {
            this.destroy();
            return;
        }
        GameManager._instance = this;
        game.addPersistRootNode(this.node);
    }

    get state(): GameState { return this._state; }

    /** 切换游戏状态 */
    changeState(newState: GameState) {
        const oldState = this._state;
        this._state = newState;

        // 根据状态切换场景
        switch (newState) {
            case GameState.LOADING:
                director.loadScene('Loading');
                break;
            case GameState.MENU:
                director.loadScene('Menu');
                break;
            case GameState.PLAYING:
                director.loadScene('Game');
                break;
        }

        // 通知各模块状态变更
        EventBus.emit('game_state_changed', { oldState, newState });
    }

    pauseGame() {
        if (this._state === GameState.PLAYING) {
            this._state = GameState.PAUSED;
            director.pause();
            EventBus.emit('game_paused');
        }
    }

    resumeGame() {
        if (this._state === GameState.PAUSED) {
            this._state = GameState.PLAYING;
            director.resume();
            EventBus.emit('game_resumed');
        }
    }
}
```

**启动流程设计**：

```typescript
// BootScene.ts —— 启动场景，负责初始化所有管理器
@ccclass('BootScene')
export class BootScene extends Component {
    async start() {
        // 1. 初始化调试工具
        DebugUtils.init();

        // 2. 加载配置表
        await ConfigManager.loadConfig('levels', 'config/level');
        await ConfigManager.loadConfig('heroes', 'config/hero');

        // 3. 初始化全局事件总线
        EventBus.init();

        // 4. 加载存档数据
        await SaveManager.load();

        // 5. 进入主菜单
        GameManager.instance.changeState(GameState.MENU);
    }
}
```

### 10.14 数据持久化与存档系统

一个完整的存档系统需要考虑数据加密、版本兼容、自动保存等。

```typescript
// SaveManager.ts
import { sys } from 'cc';

export interface SaveData {
    version: number;           // 存档版本号（用于兼容处理）
    playerName: string;
    highScore: number;
    level: number;
    gold: number;
    settings: {
        musicVolume: number;
        sfxVolume: number;
        language: string;
    };
    lastSaveTime: number;
}

export class SaveManager {
    private static readonly SAVE_KEY = 'game_save';
    private static readonly CURRENT_VERSION = 1;
    private static _data: SaveData;

    /** 获取默认存档数据 */
    static getDefaultData(): SaveData {
        return {
            version: this.CURRENT_VERSION,
            playerName: 'Player',
            highScore: 0,
            level: 1,
            gold: 0,
            settings: {
                musicVolume: 1,
                sfxVolume: 1,
                language: 'zh',
            },
            lastSaveTime: Date.now(),
        };
    }

    /** 加载存档 */
    static async load(): Promise<SaveData> {
        try {
            const raw = sys.localStorage.getItem(this.SAVE_KEY);
            if (raw) {
                this._data = JSON.parse(raw);
                // 版本兼容处理
                this._data = this._migrate(this._data);
            } else {
                this._data = this.getDefaultData();
            }
        } catch (err) {
            console.warn('存档加载失败，使用默认数据:', err);
            this._data = this.getDefaultData();
        }
        return this._data;
    }

    /** 保存存档 */
    static save() {
        this._data.lastSaveTime = Date.now();
        const json = JSON.stringify(this._data);
        sys.localStorage.setItem(this.SAVE_KEY, json);
    }

    /** 自动保存（定期调用） */
    static autoSave() {
        // 每 30 秒自动保存一次
        this.save();
        setTimeout(() => this.autoSave(), 30000);
    }

    /** 版本迁移 */
    private static _migrate(data: any): SaveData {
        let current = data;

        // version 0 → 1：添加 settings 字段
        if (!current.version || current.version < 1) {
            current.settings = current.settings || {
                musicVolume: 1,
                sfxVolume: 1,
                language: 'zh',
            };
            current.version = 1;
        }

        return current as SaveData;
    }

    /** 获取存档数据 */
    static get data(): SaveData { return this._data; }

    /** 更新部分数据 */
    static update(partial: Partial<SaveData>) {
        Object.assign(this._data, partial);
        this.save();
    }

    /** 清除存档 */
    static clear() {
        sys.localStorage.removeItem(this.SAVE_KEY);
        this._data = this.getDefaultData();
    }

    /** 导出存档（用于云同步或调试） */
    static export(): string {
        return JSON.stringify(this._data, null, 2);
    }

    /** 导入存档 */
    static import(json: string): boolean {
        try {
            const data = JSON.parse(json);
            this._data = this._migrate(data);
            this.save();
            return true;
        } catch (err) {
            console.error('存档导入失败:', err);
            return false;
        }
    }
}
```

**使用示例**：

```typescript
// 游戏启动时加载存档
async start() {
    await SaveManager.load();
    // 应用存档中的设置
    AudioManager.setMusicVolume(SaveManager.data.settings.musicVolume);
}

// 更新分数
updateScore(score: number) {
    if (score > SaveManager.data.highScore) {
        SaveManager.update({ highScore: score });
    }
}

// 通关后保存进度
onLevelComplete() {
    SaveManager.update({
        level: SaveManager.data.level + 1,
        gold: SaveManager.data.gold + 100,
    });
}
```

### 本章小技巧

**1. Demo 开发先跑通核心玩法**：在添加 UI、特效、音效之前，先用纯色方块和 `console.log` 验证核心逻辑的正确性。消除逻辑、分数计算等核心系统跑通后，再逐步替换美术资源和添加视觉反馈。

**2. 事件驱动降低耦合**：UI 层和逻辑层之间通过 EventTarget 通信，避免直接引用。例如：消除完成后派发 `MATCH_COMPLETE` 事件，UI 和音效系统各自监听该事件，互不依赖。

**3. 构建发布前必做检查**：① 所有场景加入构建列表；② 删除未使用的资源（编辑器菜单「资源 > 移除未使用的资源」）；③ 确认 MD5 Cache 开启；④ 各平台包名和签名配置正确；⑤ 在目标机型真机测试至少一次。

**4. 性能优化靠数据说话**：不要凭感觉优化，先用 `profiler.showStats()` 查看 DrawCall、三角面数、脚本耗时，定位真正的瓶颈后再优化。90% 的性能问题集中在 DrawCall 过多和脚本 `update()` 过于频繁。

**5. 增量开发与版本回退**：每个功能模块完成后做一次 Git 提交，提交信息写清楚变更内容。这样如果后续修改引入 Bug，可以快速对比差异定位问题。建议使用 `git bisect` 二分法定位引入 Bug 的提交。

---

## 附录：常用快捷键与调试技巧

### 编辑器快捷键

| 快捷键（Windows） | 快捷键（Mac） | 功能 |
|--------|--------|------|
| `Ctrl+S` | `Cmd+S` | 保存场景 |
| `Ctrl+Z` | `Cmd+Z` | 撤销 |
| `Ctrl+Shift+Z` | `Cmd+Shift+Z` | 重做 |
| `Ctrl+D` | `Cmd+D` | 复制节点 |
| `W` | `W` | 移动工具 |
| `E` | `E` | 旋转工具 |
| `R` | `R` | 缩放工具 |
| `F` | `F` | 聚焦选中节点 |
| `Ctrl+Shift+P` | `Cmd+Shift+P` | 刷新预览 |
| `Ctrl+P` | `Cmd+P` | 播放/停止 |

### 调试技巧

**1. 控制台调试**

```typescript
console.log('普通日志');
console.warn('警告');
console.error('错误');
console.table([{ name: 'a', value: 1 }, { name: 'b', value: 2 }]);  // 表格输出
console.time('myTimer');  // 开始计时
// ... 要计时的代码 ...
console.timeEnd('myTimer');  // 结束计时，输出耗时
```

**2. 性能分析**

```typescript
// 显示帧率信息
// 在浏览器预览中，左下角有一个性能面板按钮
// 或使用代码：
import { profiler } from 'cc';
profiler.showStats();  // 显示 FPS、DrawCall 等
```

**3. 节点树查看**

在浏览器预览中，按 `Ctrl+Shift+I`（Mac: `Cmd+Option+I`）打开 DevTools，搜索 `cc` 或使用 `cc.director.getScene()` 查看场景结构。

**4. 常见问题排查**

| 问题 | 可能原因 | 解决 |
|------|----------|------|
| 脚本不生效 | 未保存/未挂载/类名不匹配 | 检查 `@ccclass` 名称与文件名一致 |
| 资源加载失败 | 路径错误/不在 resources 目录 | 确认资源在 `assets/resources/` 下 |
| 按钮点击无反应 | 未绑定事件/被遮挡 | 检查层级和 `interactable` 属性 |
| 动画不播放 | 未添加 Animation 组件 | 检查节点是否有 Animation 组件 |
| 物理碰撞无效 | 未启用物理引擎 | 项目设置中启用 2D 物理 |
| 粒子不显示 | 纹理缺失/参数为 0 | 检查 Texture 和粒子数量参数 |

---

## 附录：游戏开发资源大全

> 游戏开发离不开美术、音频、模型等素材。以下是全球常用的游戏开发资源网站，涵盖 2D 图片、3D 模型、音频、贴图、UI 素材、字体、图标等。

### 一、2D 图片与精灵（Sprite）

| 网站 | 说明 | 费用 |
|------|------|------|
| [OpenGameArt](https://opengameart.org) | 最大的开源游戏素材社区，包含精灵、背景、UI 等 | 免费 |
| [Kenney.nl](https://kenney.nl) | 高质量 2D/3D 游戏素材，一套风格统一 | 免费（CC0） |
| [Itch.io Assets](https://itch.io/game-assets/free) | 独立游戏开发者素材市场，大量免费资源 | 免费/付费 |
| [Craftpix](https://craftpix.net) | 精美的 2D 游戏素材，GUI、角色、背景 | 免费/付费 |
| [GameDev Market](https://www.gamedevmarket.net) | 游戏开发素材市场，涵盖 2D/3D/音频 | 免费/付费 |
| [Sprite Database](https://spritedatabase.net) | 经典游戏精灵图数据库（学习参考） | 免费 |

### 二、3D 模型

| 网站 | 说明 | 费用 |
|------|------|------|
| [Sketchfab](https://sketchfab.com) | 最大的 3D 模型展示平台，支持下载模型 | 免费/付费 |
| [Poly Haven](https://polyhaven.com) | 高质量 HDR 环境贴图、3D 模型、纹理（CC0） | 免费 |
| [Mixamo](https://www.mixamo.com) | Adobe 出品，免费角色动画和模型 | 免费 |
| [Quaternius](https://quaternius.com) | 低多边形风格 3D 模型合集 | 免费（CC0） |
| [TurboSquid](https://www.turbosquid.com) | 全球最大 3D 模型市场 | 免费/付费 |
| [CGTrader](https://www.cgtrader.com) | 3D 模型交易平台，部分免费 | 免费/付费 |
| [Free3D](https://free3d.com) | 免费 3D 模型下载 | 免费 |
| [Open3DModel](https://www.open3dmodel.com) | 免费 3D 模型下载 | 免费 |

### 三、纹理与材质（Texture & Material）

| 网站 | 说明 | 费用 |
|------|------|------|
| [Poliigon](https://www.poliigon.com) | 高质量 PBR 材质库 | 免费/付费 |
| [AmbientCG](https://ambientcg.com) | 免费 PBR 材质（CC0），含法线、粗糙度等贴图 | 免费 |
| [3D Textures](https://3dtextures.me) | 免费无缝 PBR 贴图 | 免费 |
| [Texture Haven](https://texturehaven.com) | Poly Haven 旗下的纹理库（已合并至 Poly Haven） | 免费（CC0） |
| [ShareTextures](https://www.sharetextures.com) | 免费 PBR 贴图，含多种通道 | 免费 |
| [Textures.com](https://www.textures.com) | 大型纹理库，部分免费 | 免费/付费 |
| [Substance 3D Assets](https://substance3d.adobe.com/assets) | Adobe 官方材质库 | 免费/付费 |

### 四、音频与音效（Audio & SFX）

| 网站 | 说明 | 费用 |
|------|------|------|
| [Freesound](https://freesound.org) | 社区驱动的音效库，内容丰富 | 免费（需注册） |
| [Zapsplat](https://www.zapsplat.com) | 专业音效库，每天免费下载 | 免费/付费 |
| [Mixkit](https://mixkit.co/free-sound-effects) | 高质量免费音效 | 免费 |
| [SoundBible](https://soundbible.com) | 免费音效下载 | 免费 |
| [Pixabay Sound Effects](https://pixabay.com/sound-effects) | 免费音效，无需署名 | 免费 |
| [Sonniss GDC](https://sonniss.com/gameaudiogdc) | 每年 GDC 发布的高质量音效包 | 免费 |

### 五、背景音乐（BGM）

| 网站 | 说明 | 费用 |
|------|------|------|
| [Incompetech](https://incompetech.com/music/royalty-free) | Kevin MacLeod 创作的大量免版税音乐 | 免费（需署名） |
| [DOVA-SYNDROME](https://dova-s.jp) | 日本免费 BGM 网站，风格多样 | 免费 |
| [PeriTune](https://peritune.com) | 日式 RPG 风格 BGM | 免费（需署名） |
| [MusMus](https://musmus.main.jp) | 日系免费 BGM，适合休闲游戏 | 免费 |
| [Pocket Sound](https://pocket-se.info) | 免费游戏音乐素材 | 免费 |
| [Purple Planet](https://www.purple-planet.com) | 免费背景音乐 | 免费 |
| [Epidemic Sound](https://www.epidemicsound.com) | 专业音乐/音效订阅服务 | 付费 |
| [Artlist](https://artlist.io) | 高质量音乐/音效订阅 | 付费 |

### 六、UI 素材与图标

| 网站 | 说明 | 费用 |
|------|------|------|
| [Game UI Database](https://www.gameuidatabase.com) | 游戏 UI 参考数据库，可按风格、类型筛选 | 免费 |
| [Interface in Game](https://interfaceingame.com) | 游戏界面截图收集站 | 免费 |
| [Flaticon](https://www.flaticon.com) | 海量矢量图标 | 免费/付费 |
| [Icons8](https://icons8.com) | 图标、插图、照片一站式资源 | 免费/付费 |
| [The Noun Project](https://thenounproject.com) | 图标库，覆盖广泛 | 免费/付费 |
| [Lucide](https://lucide.dev) | 开源 SVG 图标库（Cocos 项目推荐） | 免费 |
| [Feather Icons](https://feathericons.com) | 简洁开源 SVG 图标 | 免费 |

### 七、字体（Font）

| 网站 | 说明 | 费用 |
|------|------|------|
| [Google Fonts](https://fonts.google.com) | 谷歌开源字体库，支持中文 | 免费 |
| [DaFont](https://www.dafont.com) | 免费字体下载，风格多样 | 免费 |
| [Font Squirrel](https://www.fontsquirrel.com) | 免费商用字体 | 免费 |
| [1001 Fonts](https://www.1001fonts.com) | 免费字体，可商用筛选 | 免费 |
| [字体天下](https://www.fonts.net.cn) | 中文字体下载 | 免费/付费 |
| [猫啃网](https://www.maoken.com) | 免费商用中文字体收集 | 免费 |

### 八、游戏开发工具与生成器

| 工具 | 说明 | 费用 |
|------|------|------|
| [Tiled](https://www.mapeditor.org) | 瓦片地图编辑器，支持 Cocos 导出的 TMX 格式 | 免费 |
| [TexturePacker](https://www.codeandweb.com/texturepacker) | 图集打包工具，减少 DrawCall | 付费 |
| [Shoebox](http://shoeboxapp.com) | 免费位图字体/精灵图集工具 | 免费 |
| [BFXR](https://www.bfxr.net) | 在线 8-bit 风格音效生成器 | 免费 |
| [ChipTone](https://sfbgames.itch.io/chiptone) | 在线音效合成器 | 免费 |
| [Piskel](https://www.piskelapp.com) | 在线像素画编辑器 | 免费 |
| [Aseprite](https://www.aseprite.org) | 专业像素动画编辑器 | 付费 |
| [NormalMap Online](https://cpetry.github.io/NormalMap-Online) | 在线法线贴图生成 | 免费 |
| [Materialize](https://boundingboxsoftware.com/materialize) | 从图片生成 PBR 材质贴图 | 免费 |
| [ArmorPaint](https://armorpaint.org) | 开源 3D 纹理绘制工具 | 免费/付费 |

### 九、灵感与学习参考

| 网站 | 说明 |
|------|------|
| [Pinterest](https://www.pinterest.com) | 搜索「game art」「game ui」等关键词获取灵感 |
| [Dribbble](https://dribbble.com) | 设计师作品展示，搜索「game ui」 |
| [Behance](https://www.behance.net) | Adobe 设计社区，大量游戏美术案例 |
| [ArtStation](https://www.artstation.com) | 专业游戏美术作品展示 |
| [Game Developer](https://www.gamedeveloper.com) | 游戏开发行业文章 |
| [GDC Vault](https://www.gdcvault.com) | GDC 演讲视频，大量开发经验分享 |
| [80.lv](https://80.lv) | 游戏开发技术文章和美术分享 |

### 十、资源使用注意事项

1. **许可证检查**：使用前务必确认素材的许可证（CC0、MIT、需署名、仅非商业用途等）
2. **CC0 最安全**：CC0 协议的素材可自由使用，无需署名
3. **署名要求**：部分免费素材要求署名，记得在游戏致谢中标注
4. **商用注意**：商业项目避免使用「仅非商业用途」的素材
5. **格式兼容**：Cocos Creator 支持 PNG/JPG（图片）、MP3/OGG/WAV（音频）、FBX/GLTF（模型）
6. **资源优化**：下载的素材通常需要二次处理（缩放、压缩、图集打包）以适配移动端性能

---

## 总结

通过本教程，你应该已经掌握了：

1. **Cocos Creator 编辑器**：基本使用、项目结构最佳实践、编辑器高级技巧、构建发布配置
2. **核心概念**：节点树、组件系统、预制体、渲染管线、性能监控、场景管理
3. **TypeScript 脚本编程**：组件生命周期、事件系统、手势识别、统一输入管理、装饰器模式、模块化组织、代码调试
4. **UI 系统**：Sprite、Label、Button、Layout、ScrollView、RichText 富文本、自动图集、屏幕适配、Graphics 绘制、UI 动效
5. **动画系统**：关键帧动画、Tween 缓动、Spine/DragonBones 骨骼动画、粒子、序列帧、动画混合、动画状态机、性能优化、常见效果实战
6. **物理、音频、资源管理**：2D 物理、碰撞/射线检测、关节系统、物理调试、音频淡入淡出/空间音频、资源加载进度、Asset Bundle、对象池、网络通信、配置表驱动
7. **Shader 编程**：GLSL 基础、溶解、波纹、扫光、模糊、马赛克、描边、色相调整等创意效果
8. **3D 开发基础**：3D 场景、模型导入、相机、光照、材质、天空盒、3D 物理、3D 拾取、3D 粒子、LOD 优化
9. **硬件能力**：麦克风、摄像头、NFC、蓝牙、陀螺仪、震动反馈、剪贴板、系统分享的平台 API 调用与统一适配层
10. **完整 Demo 开发**：从零实现三消游戏「星空消除」，含项目架构设计、数据持久化/存档系统、性能优化和微信小游戏适配

附录中提供了**编辑器快捷键**、**调试技巧**以及**全球游戏开发资源大全**（素材、模型、音频、贴图等），方便你在开发中快速查找所需资源。

Cocos Creator 是一个功能丰富的游戏引擎，本教程覆盖了 2D 游戏开发中最常用的知识点。建议你打开编辑器，跟着教程动手实践，从修改 Demo 开始，逐步开发自己的游戏作品。

祝开发顺利！
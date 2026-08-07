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
    // UI 更新逻辑处理
});
EventBus.on('score_changed', (score: number) => {
    // 音效播放逻辑处理
});
// 触发
EventBus.emit('score_changed', 100);
// Singleton.ts —— 通用单例基类
export abstract class Singleton<T> {
    // 将实例保存在"子类构造函数"上（this 指向子类），
    // 这样每个子类各自独立一份 singleton，互不干扰。
    public static getInstance<T>(this: { new (): T } & { _instance?: T }): T {
        if (!this._instance) {
            this._instance = new this();
        }
        return this._instance as T;
    }

    public static destroyInstance<T>(this: { _instance?: T }): void {
        this._instance = undefined;
    }
}

// 使用示例
import { AudioClip } from 'cc';
export class AudioManager extends Singleton<AudioManager> {
    private _musicVolume: number = 1;

    playMusic(clip: AudioClip) {
        // ...
    }
}

// 调用
const audioMgr = AudioManager.getInstance();
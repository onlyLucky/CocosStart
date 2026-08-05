import { _decorator, Component, Node } from 'cc';
import { GameEvent } from '../utils/GameEvent';
const { ccclass, property } = _decorator;

@ccclass('main')
export class main extends Component {
    start() {
        console.log('main start');
    }

    update(deltaTime: number) {
        
    }

    onLoad() {
        GameEvent.on('ArrowLeft', this.onArrowLeft, this);
        GameEvent.on('ArrowRight', this.onArrowRight, this);
        GameEvent.on('Space', this.onSpace, this);
    }

    onArrowLeft() {
        console.log('[main] receive ArrowLeft');
    }

    onArrowRight() {
        console.log('[main] receive ArrowRight');
    }

    onSpace() {
        console.log('[main] receive Space');
    }

    onDestroy() {
        GameEvent.off('ArrowLeft', this.onArrowLeft, this);
        GameEvent.off('ArrowRight', this.onArrowRight, this);
        GameEvent.off('Space', this.onSpace, this);
    }
}


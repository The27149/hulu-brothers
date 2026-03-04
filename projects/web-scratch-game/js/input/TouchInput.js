/**
 * 触控输入处理器
 */
import { InputHandler } from './InputHandler.js';

export class TouchInput extends InputHandler {
    constructor(canvas, onScratch) {
        super(canvas, onScratch);
        this.setupListeners();
    }
    
    /**
     * 处理刮擦事件
     */
    handleScratch(e) {
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        this.onScratch(x, y, this.lastX, this.lastY);
        
        this.lastX = x;
        this.lastY = y;
    }
    
    /**
     * 设置事件监听
     */
    setupListeners() {
        this.canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.startScratch(e.touches[0]);
        });
        
        this.canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            this.scratching(e.touches[0]);
        });
        
        this.canvas.addEventListener('touchend', () => this.stopScratch());
        this.canvas.addEventListener('touchcancel', () => this.stopScratch());
    }
    
    /**
     * 清理事件监听
     */
    cleanup() {
        this.canvas.removeEventListener('touchstart', this.startScratch);
        this.canvas.removeEventListener('touchmove', this.scratching);
        this.canvas.removeEventListener('touchend', this.stopScratch);
        this.canvas.removeEventListener('touchcancel', this.stopScratch);
    }
}
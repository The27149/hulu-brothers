/**
 * 鼠标输入处理器
 */
import { InputHandler } from './InputHandler.js';

export class MouseInput extends InputHandler {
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
        this.canvas.addEventListener('mousedown', (e) => this.startScratch(e));
        this.canvas.addEventListener('mousemove', (e) => this.scratching(e));
        this.canvas.addEventListener('mouseup', () => this.stopScratch());
        this.canvas.addEventListener('mouseleave', () => this.stopScratch());
    }
    
    /**
     * 清理事件监听
     */
    cleanup() {
        this.canvas.removeEventListener('mousedown', this.startScratch);
        this.canvas.removeEventListener('mousemove', this.scratching);
        this.canvas.removeEventListener('mouseup', this.stopScratch);
        this.canvas.removeEventListener('mouseleave', this.stopScratch);
    }
}
/**
 * 输入处理器基类
 */
export class InputHandler {
    constructor(canvas, onScratch) {
        this.canvas = canvas;
        this.onScratch = onScratch;
        this.isScratching = false;
        this.lastX = null;
        this.lastY = null;
    }
    
    /**
     * 开始刮擦
     */
    startScratch(e) {
        this.isScratching = true;
        this.lastX = null;
        this.lastY = null;
        this.handleScratch(e);
    }
    
    /**
     * 刮擦中
     */
    scratching(e) {
        if (!this.isScratching) return;
        this.handleScratch(e);
    }
    
    /**
     * 停止刮擦
     */
    stopScratch() {
        this.isScratching = false;
        this.lastX = null;
        this.lastY = null;
    }
    
    /**
     * 处理刮擦事件
     */
    handleScratch(e) {
        // 子类实现
    }
    
    /**
     * 设置事件监听
     */
    setupListeners() {
        // 子类实现
    }
    
    /**
     * 清理事件监听
     */
    cleanup() {
        // 子类实现
    }
}
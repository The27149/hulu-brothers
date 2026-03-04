/**
 * 刮擦渲染器
 */
import { CanvasUtils } from '../utils/CanvasUtils.js';
import { GameConfig } from '../game/GameConfig.js';

export class ScratchRenderer {
    /**
     * 渲染刮刮层
     */
    static renderScratchLayer(ctx, width, height) {
        CanvasUtils.clearCanvas(ctx, width, height);
        CanvasUtils.setCompositeOperation(ctx, 'source-over');
        
        // 绘制灰色刮刮层
        CanvasUtils.drawRect(ctx, 0, 0, width, height, '#C0C0C0');
        
        // 添加纹理效果
        ctx.fillStyle = '#A0A0A0';
        for (let i = 0; i < 3000; i++) {
            const x = Math.random() * width;
            const y = Math.random() * height;
            ctx.fillRect(x, y, 2, 2);
        }
        
        // 添加文字提示
        CanvasUtils.drawText(ctx, '刮开此处查看号码', width / 2, height / 2, 24, 'Arial', '#666666');
    }
    
    /**
     * 执行刮擦
     */
    static scratch(ctx, x, y, brushSize) {
        CanvasUtils.setCompositeOperation(ctx, 'destination-out');
        CanvasUtils.drawCircle(ctx, x, y, brushSize, null, null, 0);
    }
    
    /**
     * 执行带插值的刮擦
     */
    static scratchWithInterpolation(ctx, x, y, lastX, lastY, brushSize) {
        if (lastX !== null && lastY !== null) {
            const dx = x - lastX;
            const dy = y - lastY;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance > brushSize) {
                const steps = Math.ceil(distance / (brushSize * GameConfig.brush.interpolationStep));
                for (let i = 0; i < steps; i++) {
                    const t = i / steps;
                    const interpX = lastX + dx * t;
                    const interpY = lastY + dy * t;
                    this.scratch(ctx, interpX, interpY, brushSize);
                }
            }
        }
        
        this.scratch(ctx, x, y, brushSize);
    }
    
    /**
     * 清除刮刮层
     */
    static clearScratchLayer(ctx, width, height) {
        CanvasUtils.clearCanvas(ctx, width, height);
    }
}
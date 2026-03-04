/**
 * Canvas工具类
 */
export class CanvasUtils {
    /**
     * 绘制圆形
     */
    static drawCircle(ctx, x, y, radius, fillStyle, strokeStyle, lineWidth) {
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        if (fillStyle) {
            ctx.fillStyle = fillStyle;
            ctx.fill();
        }
        if (strokeStyle) {
            ctx.strokeStyle = strokeStyle;
            ctx.lineWidth = lineWidth || 1;
            ctx.stroke();
        }
    }
    
    /**
     * 绘制矩形
     */
    static drawRect(ctx, x, y, width, height, fillStyle, strokeStyle, lineWidth) {
        if (fillStyle) {
            ctx.fillStyle = fillStyle;
            ctx.fillRect(x, y, width, height);
        }
        if (strokeStyle) {
            ctx.strokeStyle = strokeStyle;
            ctx.lineWidth = lineWidth || 1;
            ctx.strokeRect(x, y, width, height);
        }
    }
    
    /**
     * 绘制文本
     */
    static drawText(ctx, text, x, y, fontSize, fontFamily, fillStyle, align = 'center', baseline = 'middle') {
        ctx.font = `${fontSize}px ${fontFamily}`;
        ctx.fillStyle = fillStyle;
        ctx.textAlign = align;
        ctx.textBaseline = baseline;
        ctx.fillText(text, x, y);
    }
    
    /**
     * 清除画布
     */
    static clearCanvas(ctx, width, height) {
        ctx.clearRect(0, 0, width, height);
    }
    
    /**
     * 设置混合模式
     */
    static setCompositeOperation(ctx, operation) {
        ctx.globalCompositeOperation = operation;
    }
    
    /**
     * 获取画布像素数据
     */
    static getImageData(ctx, width, height) {
        return ctx.getImageData(0, 0, width, height);
    }
    
    /**
     * 计算透明像素数量
     */
    static countTransparentPixels(imageData) {
        const pixels = imageData.data;
        let count = 0;
        for (let i = 3; i < pixels.length; i += 4) {
            if (pixels[i] === 0) {
                count++;
            }
        }
        return count;
    }
}
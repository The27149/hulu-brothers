/**
 * 进度计算器
 */
import { CanvasUtils } from '../utils/CanvasUtils.js';
import { GameConfig } from '../game/GameConfig.js';

export class ProgressCalculator {
    /**
     * 计算刮开进度
     */
    static calculateProgress(ctx, width, height) {
        const imageData = CanvasUtils.getImageData(ctx, width, height);
        const transparentPixels = CanvasUtils.countTransparentPixels(imageData);
        const totalPixels = width * height;
        return transparentPixels / totalPixels;
    }
    
    /**
     * 检查是否达到清除阈值
     */
    static shouldClear(progress) {
        return progress >= GameConfig.progress.threshold;
    }
    
    /**
     * 格式化进度百分比
     */
    static formatProgress(progress) {
        return Math.floor(progress * 100) + '%';
    }
}
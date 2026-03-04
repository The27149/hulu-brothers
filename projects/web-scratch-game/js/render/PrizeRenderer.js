/**
 * 奖品渲染器
 */
import { GameMode } from '../game/GameMode.js';
import { GameConfig } from '../game/GameConfig.js';
import { CanvasUtils } from '../utils/CanvasUtils.js';

export class PrizeRenderer {
    /**
     * 渲染奖品区域
     */
    static renderPrizeZone(ctx, width, height) {
        // 绘制背景
        CanvasUtils.drawRect(ctx, 0, 0, width, height, '#FFD700');
        
        // 绘制外边框
        CanvasUtils.drawRect(ctx, 5, 5, width - 10, height - 10, null, '#FF6B6B', 4);
    }
    
    /**
     * 渲染中奖区
     */
    static renderWinZone(ctx, winNumbers) {
        const startY = 50;
        const cellSize = GameConfig.numbers.winCellSize;
        const gap = GameConfig.numbers.winGap;
        
        // 绘制标签
        CanvasUtils.drawText(ctx, '中奖号码', 100, 35, 18, 'Arial', '#FF6B6B');
        
        // 绘制中奖号码格子
        winNumbers.forEach((value, index) => {
            const x = 50 + index * (cellSize + gap);
            const y = startY;
            
            // 绘制格子背景
            CanvasUtils.drawRect(ctx, x, y, cellSize, cellSize, '#FFF', '#FF6B6B', 3);
            
            // 绘制号码内容
            this.renderNumberContent(ctx, value, x + cellSize / 2, y + cellSize / 2, 35);
        });
    }
    
    /**
     * 渲染玩家号码区
     */
    static renderPlayerNumbers(ctx, playerNumbers) {
        const startY = 150;
        const cellSize = GameConfig.numbers.cellSize;
        const gap = GameConfig.numbers.gap;
        const cols = GameConfig.numbers.columns;
        
        // 绘制标签
        CanvasUtils.drawText(ctx, '你的号码', 300, 140, 18, 'Arial', '#FF6B6B');
        
        // 绘制号码格子
        playerNumbers.forEach((value, index) => {
            const col = index % cols;
            const row = Math.floor(index / cols);
            const x = 25 + col * (cellSize + gap);
            const y = startY + row * (cellSize + gap);
            
            // 绘制格子背景
            CanvasUtils.drawRect(ctx, x, y, cellSize, cellSize, '#FFF', '#FF6B6B', 2);
            
            // 绘制号码内容
            this.renderNumberContent(ctx, value, x + cellSize / 2, y + cellSize / 2, 25);
        });
    }
    
    /**
     * 渲染号码内容
     */
    static renderNumberContent(ctx, value, x, y, size) {
        const mode = this.getCurrentMode();
        
        switch(mode) {
            case GameMode.NUMBER:
                CanvasUtils.drawText(ctx, value, x, y, size, 'Arial', '#FF6B6B');
                break;
                
            case GameMode.DIAMOND:
                if (value === 'diamond') {
                    this.renderDiamond(ctx, x, y, size * 0.7);
                } else {
                    this.renderStar(ctx, x, y, size * 0.7);
                }
                break;
                
            case GameMode.TEXT:
            case GameMode.LINE:
                CanvasUtils.drawText(ctx, value, x, y, size, 'Arial', '#FF6B6B');
                break;
                
            case GameMode.AMOUNT:
                CanvasUtils.drawText(ctx, value, x, y, size * 0.6, 'Arial', '#FF6B6B');
                break;
        }
    }
    
    /**
     * 渲染钻石
     */
    static renderDiamond(ctx, x, y, size) {
        ctx.beginPath();
        ctx.moveTo(x, y - size);
        ctx.lineTo(x + size * 0.7, y);
        ctx.lineTo(x, y + size);
        ctx.lineTo(x - size * 0.7, y);
        ctx.closePath();
        
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, size);
        gradient.addColorStop(0, '#FFF');
        gradient.addColorStop(0.5, '#87CEEB');
        gradient.addColorStop(1, '#4169E1');
        
        ctx.fillStyle = gradient;
        ctx.fill();
        ctx.strokeStyle = '#4169E1';
        ctx.lineWidth = 2;
        ctx.stroke();
    }
    
    /**
     * 渲染星星
     */
    static renderStar(ctx, x, y, size) {
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            ctx.lineTo(x + size * Math.cos((18 + i * 72) * Math.PI / 180), 
                      y - size * Math.sin((18 + i * 72) * Math.PI / 180));
            ctx.lineTo(x + size * 0.5 * Math.cos((54 + i * 72) * Math.PI / 180), 
                      y - size * 0.5 * Math.sin((54 + i * 72) * Math.PI / 180));
        }
        ctx.closePath();
        
        ctx.fillStyle = '#FFD700';
        ctx.fill();
        ctx.strokeStyle = '#FFA500';
        ctx.lineWidth = 2;
        ctx.stroke();
    }
    
    /**
     * 设置当前模式（用于渲染器内部使用）
     */
    static setCurrentMode(mode) {
        this.currentMode = mode;
    }
    
    /**
     * 获取当前模式
     */
    static getCurrentMode() {
        return this.currentMode || GameMode.NUMBER;
    }
}
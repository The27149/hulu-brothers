/**
 * 奖品渲染器
 */
window.PrizeRenderer = {
    currentMode: window.GameMode.NUMBER,
    
    setCurrentMode(mode) {
        this.currentMode = mode;
    },
    
    renderPrizeZone(ctx, width, height) {
        // 绘制背景
        window.CanvasUtils.drawRect(ctx, 0, 0, width, height, '#FFF8E7');
        
        // 绘制中奖区背景（明显的区分）
        ctx.fillStyle = '#FFE5B4';
        ctx.fillRect(20, 20, width - 40, 100);
        
        // 绘制中奖区边框
        ctx.strokeStyle = '#FFB366';
        ctx.lineWidth = 3;
        ctx.strokeRect(20, 20, width - 40, 100);
        
        // 绘制玩家号码区背景
        ctx.fillStyle = '#FFF9E6';
        ctx.fillRect(20, 140, width - 40, height - 170);
        
        // 绘制玩家号码区边框
        ctx.strokeStyle = '#FFD4B8';
        ctx.lineWidth = 3;
        ctx.strokeRect(20, 140, width - 40, height - 170);
    },
    
    renderWinZone(ctx, winNumbers) {
        const startX = 300;
        const startY = 50;
        
        // 绘制中奖区标题
        window.CanvasUtils.drawText(ctx, '中奖号码', startX, 35, 20, 'Arial', '#E74C3C', 'center', 'top');
        
        // 绘制中奖号码（大字体，无框，不显示金额）
        winNumbers.forEach((value, index) => {
            const x = startX;
            const y = startY + 40;
            
            // 绘制号码内容（大字体）
            this.renderNumberContent(ctx, value, x, y, 48);
        });
    },
    
    renderPlayerNumbers(ctx, playerNumbers) {
        const startY = 160;
        const startX = 40;
        const endX = 560;
        const cellWidth = 65;
        const cellHeight = 70;
        const gap = 12;
        const cols = 8;
        
        // 计算居中偏移
        const totalWidth = cols * cellWidth + (cols - 1) * gap;
        const offsetX = (endX - startX - totalWidth) / 2 + startX;
        
        playerNumbers.forEach((value, index) => {
            const col = index % cols;
            const row = Math.floor(index / cols);
            const x = offsetX + col * (cellWidth + gap);
            const y = startY + row * (cellHeight + gap);
            
            // 绘制号码内容（大字体，无框）
            this.renderNumberContent(ctx, value, x + cellWidth / 2, y + cellHeight / 2 - 5, 32);
            
            // 绘制金额
            const amount = this.getNumberAmount(value);
            window.CanvasUtils.drawText(ctx, amount, x + cellWidth / 2, y + cellHeight - 10, 14, 'Arial', '#E67E22', 'center', 'bottom');
        });
    },
    
    renderNumberContent(ctx, value, x, y, size) {
        switch(this.currentMode) {
            case window.GameMode.NUMBER:
                // 数字使用渐变文字
                const gradient = ctx.createLinearGradient(x - size, y, x + size, y);
                gradient.addColorStop(0, '#E74C3C');
                gradient.addColorStop(1, '#C0392B');
                ctx.fillStyle = gradient;
                ctx.font = `bold ${size}px Arial`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(value, x, y);
                // 添加阴影效果
                ctx.shadowColor = 'rgba(231, 76, 60, 0.3)';
                ctx.shadowBlur = 5;
                ctx.shadowOffsetY = 2;
                ctx.fillText(value, x, y);
                ctx.shadowColor = 'transparent';
                ctx.shadowBlur = 0;
                ctx.shadowOffsetY = 0;
                break;
                
            case window.GameMode.DIAMOND:
                if (value === 'diamond') {
                    this.renderDiamond(ctx, x, y, size * 0.9);
                } else {
                    this.renderStar(ctx, x, y, size * 0.9);
                }
                break;
                
            case window.GameMode.TEXT:
            case window.GameMode.LINE:
                // 文字使用渐变
                const textGradient = ctx.createLinearGradient(x - size, y, x + size, y);
                textGradient.addColorStop(0, '#E74C3C');
                textGradient.addColorStop(1, '#C0392B');
                ctx.fillStyle = textGradient;
                ctx.font = `bold ${size}px Arial`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(value, x, y);
                ctx.shadowColor = 'rgba(231, 76, 60, 0.3)';
                ctx.shadowBlur = 5;
                ctx.shadowOffsetY = 2;
                ctx.fillText(value, x, y);
                ctx.shadowColor = 'transparent';
                ctx.shadowBlur = 0;
                ctx.shadowOffsetY = 0;
                break;
                
            case window.GameMode.AMOUNT:
                const amountGradient = ctx.createLinearGradient(x - size, y, x + size, y);
                amountGradient.addColorStop(0, '#E74C3C');
                amountGradient.addColorStop(1, '#C0392B');
                ctx.fillStyle = amountGradient;
                ctx.font = `bold ${size * 0.8}px Arial`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(value, x, y);
                ctx.shadowColor = 'rgba(231, 76, 60, 0.3)';
                ctx.shadowBlur = 5;
                ctx.shadowOffsetY = 2;
                ctx.fillText(value, x, y);
                ctx.shadowColor = 'transparent';
                ctx.shadowBlur = 0;
                ctx.shadowOffsetY = 0;
                break;
        }
    },
    
    getNumberAmount(value) {
        switch(value) {
            case 'diamond':
                return '50元';
            case 'star':
                return '10元';
            default:
                if (typeof value === 'string' && value.includes('元')) {
                    return value;
                }
                if (typeof value === 'number') {
                    return value * 5 + '元';
                }
                return value;
        }
    },
    
    renderDiamond(ctx, x, y, size) {
        ctx.beginPath();
        ctx.moveTo(x, y - size);
        ctx.lineTo(x + size * 0.7, y);
        ctx.lineTo(x, y + size);
        ctx.lineTo(x - size * 0.7, y);
        ctx.closePath();
        
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, size);
        gradient.addColorStop(0, '#B9F2FF');
        gradient.addColorStop(0.5, '#4FC3F7');
        gradient.addColorStop(1, '#0288D1');
        
        ctx.fillStyle = gradient;
        ctx.fill();
        ctx.strokeStyle = '#0277BD';
        ctx.lineWidth = 2;
        ctx.stroke();
    },
    
    renderStar(ctx, x, y, size) {
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            ctx.lineTo(x + size * Math.cos((18 + i * 72) * Math.PI / 180), 
                      y - size * Math.sin((18 + i * 72) * Math.PI / 180));
            ctx.lineTo(x + size * 0.5 * Math.cos((54 + i * 72) * Math.PI / 180), 
                      y - size * 0.5 * Math.sin((54 + i * 72) * Math.PI / 180));
        }
        ctx.closePath();
        
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, size);
        gradient.addColorStop(0, '#FFF59D');
        gradient.addColorStop(0.5, '#FFEE58');
        gradient.addColorStop(1, '#FDD835');
        
        ctx.fillStyle = gradient;
        ctx.fill();
        ctx.strokeStyle = '#FBC02D';
        ctx.lineWidth = 2;
        ctx.stroke();
    }
};

/**
 * 刮擦渲染器
 */
window.ScratchRenderer = {
    renderScratchLayer(ctx, width, height) {
        window.CanvasUtils.clearCanvas(ctx, width, height);
        window.CanvasUtils.setCompositeOperation(ctx, 'source-over');
        
        // 绘制中奖区背景（明显的区分）
        ctx.fillStyle = '#C0C0C0';
        ctx.fillRect(20, 20, width - 40, 100);
        
        // 绘制中奖区边框
        ctx.strokeStyle = '#999999';
        ctx.lineWidth = 3;
        ctx.strokeRect(20, 20, width - 40, 100);
        
        // 绘制中奖区标注文字
        ctx.fillStyle = '#666666';
        ctx.font = 'bold 18px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('中奖区', width / 2, 70);
        
        // 绘制玩家号码区背景
        ctx.fillStyle = '#D0D0D0';
        ctx.fillRect(20, 140, width - 40, height - 170);
        
        // 绘制玩家号码区边框
        ctx.strokeStyle = '#999999';
        ctx.lineWidth = 3;
        ctx.strokeRect(20, 140, width - 40, height - 170);
        
        // 绘制号码区标注文字
        ctx.fillStyle = '#666666';
        ctx.font = 'bold 18px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('号码区', width / 2, 180);
        
        // 添加纹理效果
        ctx.fillStyle = '#A0A0A0';
        for (let i = 0; i < 200; i++) {
            const x = Math.random() * width;
            const y = Math.random() * height;
            ctx.fillRect(x, y, 2, 2);
        }
        
        // 添加刮开提示
        ctx.fillStyle = '#666666';
        ctx.font = 'bold 16px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('刮开此处查看', width / 2, height / 2);
    },
    
    scratch(ctx, x, y, brushSize) {
        window.CanvasUtils.setCompositeOperation(ctx, 'destination-out');
        window.CanvasUtils.drawCircle(ctx, x, y, brushSize);
    },
    
    scratchWithInterpolation(ctx, x, y, lastX, lastY, brushSize) {
        if (lastX !== null && lastY !== null) {
            const dx = x - lastX;
            const dy = y - lastY;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance > brushSize) {
                const steps = Math.ceil(distance / (brushSize * window.GameConfig.brush.interpolationStep));
                for (let i = 0; i < steps; i++) {
                    const t = i / steps;
                    const interpX = lastX + dx * t;
                    const interpY = lastY + dy * t;
                    this.scratch(ctx, interpX, interpY, brushSize);
                }
            }
        }
        
        this.scratch(ctx, x, y, brushSize);
    },
    
    clearScratchLayer(ctx, width, height) {
        window.CanvasUtils.clearCanvas(ctx, width, height);
    }
};
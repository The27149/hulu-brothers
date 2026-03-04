/**
 * 数学工具
 */
window.MathUtils = {
    randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },
    
    shuffleArray(array) {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    },
    
    randomChoice(array) {
        return array[window.MathUtils.randomInt(0, array.length - 1)];
    }
};

/**
 * Canvas工具
 */
window.CanvasUtils = {
    drawRect(ctx, x, y, width, height, fillStyle, strokeStyle, lineWidth) {
        if (fillStyle) {
            ctx.fillStyle = fillStyle;
            ctx.fillRect(x, y, width, height);
        }
        if (strokeStyle) {
            ctx.strokeStyle = strokeStyle;
            ctx.lineWidth = lineWidth || 1;
            ctx.strokeRect(x, y, width, height);
        }
    },
    
    drawText(ctx, text, x, y, fontSize, fontFamily, fillStyle, align, baseline) {
        ctx.font = `${fontSize}px ${fontFamily}`;
        ctx.fillStyle = fillStyle;
        ctx.textAlign = align || 'center';
        ctx.textBaseline = baseline || 'middle';
        ctx.fillText(text, x, y);
    },
    
    drawCircle(ctx, x, y, radius) {
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
    },
    
    clearCanvas(ctx, width, height) {
        ctx.clearRect(0, 0, width, height);
    },
    
    setCompositeOperation(ctx, operation) {
        ctx.globalCompositeOperation = operation;
    },
    
    getImageData(ctx, width, height) {
        return ctx.getImageData(0, 0, width, height);
    },
    
    countTransparentPixels(imageData) {
        const pixels = imageData.data;
        let count = 0;
        for (let i = 3; i < pixels.length; i += 4) {
            if (pixels[i] === 0) {
                count++;
            }
        }
        return count;
    }
};
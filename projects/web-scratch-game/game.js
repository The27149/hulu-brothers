/**
 * 刮刮乐游戏
 * 整合版本，无需模块
 */

// ==================== 游戏配置 ====================
const GameConfig = {
    canvas: {
        width: 600,
        height: 500
    },
    brush: {
        size: 15,
        interpolationStep: 0.5
    },
    progress: {
        threshold: 0.85
    },
    numbers: {
        total: 25,
        columns: 8,
        cellSize: 60,
        gap: 8,
        winCellSize: 70,
        winGap: 10
    },
    rewards: {
        number: 20,
        diamond: 50,
        text: 30,
        line: 100,
        amount: '累计'
    }
};

// ==================== 游戏模式 ====================
const GameMode = {
    NUMBER: 'number',
    DIAMOND: 'diamond',
    TEXT: 'text',
    LINE: 'line',
    AMOUNT: 'amount'
};

const GameModeConfig = {
    [GameMode.NUMBER]: {
        name: '数字匹配',
        rule: '玩法说明：刮开整个区域，找到与中奖号码相同的号码即中奖！',
        winCount: 1
    },
    [GameMode.DIAMOND]: {
        name: '钻石图案',
        rule: '玩法说明：刮开整个区域，找到与中奖图案相同的图案即中奖！',
        winCount: 1
    },
    [GameMode.TEXT]: {
        name: '文字短语',
        rule: '玩法说明：刮开整个区域，找到与中奖文字相同的文字即中奖！',
        winCount: 1
    },
    [GameMode.LINE]: {
        name: '连线模式',
        rule: '玩法说明：刮开整个区域，如果有3个相同符号连成一线即中奖！',
        winCount: 1
    },
    [GameMode.AMOUNT]: {
        name: '金额显示',
        rule: '玩法说明：刮开整个区域，累计显示的金额获得奖励！',
        winCount: 2
    }
};

// ==================== 数学工具 ====================
const MathUtils = {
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
        return array[MathUtils.randomInt(0, array.length - 1)];
    }
};

// ==================== Canvas工具 ====================
const CanvasUtils = {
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

// ==================== 号码生成器 ====================
const NumberGenerator = {
    generateWinNumbers(mode, count = 1) {
        const winNumbers = [];
        
        for (let i = 0; i < count; i++) {
            let winValue;
            
            switch(mode) {
                case GameMode.NUMBER:
                    winValue = MathUtils.randomInt(0, 9);
                    break;
                case GameMode.DIAMOND:
                    winValue = 'diamond';
                    break;
                case GameMode.TEXT:
                    const texts = ['喜', '福', '财', '吉', '运'];
                    winValue = MathUtils.randomChoice(texts);
                    break;
                case GameMode.LINE:
                    winValue = '发';
                    break;
                case GameMode.AMOUNT:
                    const amounts = ['5元', '10元', '20元', '50元', '100元'];
                    winValue = MathUtils.randomChoice(amounts);
                    break;
            }
            
            winNumbers.push(winValue);
        }
        
        return winNumbers;
    },
    
    generatePlayerNumbers(mode, total, winNumbers) {
        const playerNumbers = [];
        
        for (let i = 0; i < total; i++) {
            let playerValue;
            
            switch(mode) {
                case GameMode.NUMBER:
                    if (i < 2) {
                        playerValue = winNumbers[0];
                    } else {
                        playerValue = MathUtils.randomInt(0, 9);
                    }
                    break;
                    
                case GameMode.DIAMOND:
                    if (i < 2) {
                        playerValue = 'diamond';
                    } else {
                        playerValue = Math.random() < 0.2 ? 'diamond' : 'star';
                    }
                    break;
                    
                case GameMode.TEXT:
                    const texts = ['喜', '福', '财', '吉', '运'];
                    if (i < 2) {
                        playerValue = winNumbers[0];
                    } else {
                        playerValue = MathUtils.randomChoice(texts);
                    }
                    break;
                    
                case GameMode.LINE:
                    const symbols = ['发', '财', '进', '宝'];
                    playerValue = MathUtils.randomChoice(symbols);
                    break;
                    
                case GameMode.AMOUNT:
                    const amounts = ['5元', '10元', '20元', '50元', '100元', '谢谢'];
                    playerValue = MathUtils.randomChoice(amounts);
                    break;
            }
            
            playerNumbers.push(playerValue);
        }
        
        if (mode !== GameMode.LINE) {
            return MathUtils.shuffleArray(playerNumbers);
        }
        
        return playerNumbers;
    }
};

// ==================== 中奖检测器 ====================
const WinChecker = {
    checkWin(mode, winNumbers, playerNumbers) {
        switch(mode) {
            case GameMode.NUMBER:
                return this.checkNumberMatch(winNumbers, playerNumbers);
            case GameMode.DIAMOND:
                return this.checkDiamondMatch(winNumbers, playerNumbers);
            case GameMode.TEXT:
                return this.checkTextMatch(winNumbers, playerNumbers);
            case GameMode.LINE:
                return this.checkLineMatch(playerNumbers);
            case GameMode.AMOUNT:
                return this.checkAmountMatch(playerNumbers);
            default:
                return false;
        }
    },
    
    getWinAmount(mode, winNumbers, playerNumbers) {
        if (!this.checkWin(mode, winNumbers, playerNumbers)) {
            return 0;
        }
        
        switch(mode) {
            case GameMode.NUMBER:
                return GameConfig.rewards.number;
            case GameMode.DIAMOND:
                return GameConfig.rewards.diamond;
            case GameMode.TEXT:
                return GameConfig.rewards.text;
            case GameMode.LINE:
                return GameConfig.rewards.line;
            case GameMode.AMOUNT:
                return this.calculateAmount(playerNumbers);
            default:
                return 0;
        }
    },
    
    checkNumberMatch(winNumbers, playerNumbers) {
        return playerNumbers.includes(winNumbers[0]);
    },
    
    checkDiamondMatch(winNumbers, playerNumbers) {
        return playerNumbers.includes('diamond');
    },
    
    checkTextMatch(winNumbers, playerNumbers) {
        return playerNumbers.includes(winNumbers[0]);
    },
    
    checkLineMatch(playerNumbers) {
        const cols = GameConfig.numbers.columns;
        const rows = Math.ceil(playerNumbers.length / cols);
        
        // 检查水平线
        for (let row = 0; row < rows; row++) {
            for (let col = 0; col <= cols - 3; col++) {
                const idx1 = row * cols + col;
                const idx2 = row * cols + col + 1;
                const idx3 = row * cols + col + 2;
                if (idx3 < playerNumbers.length) {
                    if (playerNumbers[idx1] === playerNumbers[idx2] && 
                        playerNumbers[idx2] === playerNumbers[idx3]) {
                        return true;
                    }
                }
            }
        }
        
        // 检查垂直线
        for (let col = 0; col < cols; col++) {
            for (let row = 0; row <= rows - 3; row++) {
                const idx1 = row * cols + col;
                const idx2 = (row + 1) * cols + col;
                const idx3 = (row + 2) * cols + col;
                if (idx3 < playerNumbers.length) {
                    if (playerNumbers[idx1] === playerNumbers[idx2] && 
                        playerNumbers[idx2] === playerNumbers[idx3]) {
                        return true;
                    }
                }
            }
        }
        
        // 检查对角线
        for (let row = 0; row <= rows - 3; row++) {
            for (let col = 0; col <= cols - 3; col++) {
                const idx1 = row * cols + col;
                const idx2 = (row + 1) * cols + col + 1;
                const idx3 = (row + 2) * cols + col + 2;
                if (idx3 < playerNumbers.length) {
                    if (playerNumbers[idx1] === playerNumbers[idx2] && 
                        playerNumbers[idx2] === playerNumbers[idx3]) {
                        return true;
                    }
                }
                
                const idx4 = row * cols + col + 2;
                const idx5 = (row + 1) * cols + col + 1;
                const idx6 = (row + 2) * cols + col;
                if (idx6 < playerNumbers.length) {
                    if (playerNumbers[idx4] === playerNumbers[idx5] && 
                        playerNumbers[idx5] === playerNumbers[idx6]) {
                        return true;
                    }
                }
            }
        }
        
        return false;
    },
    
    checkAmountMatch(playerNumbers) {
        return this.calculateAmount(playerNumbers) > 0;
    },
    
    calculateAmount(playerNumbers) {
        return playerNumbers.reduce((sum, val) => {
            if (val !== '谢谢') {
                return sum + parseInt(val);
            }
            return sum;
        }, 0);
    }
};

// ==================== 进度计算器 ====================
const ProgressCalculator = {
    calculateProgress(ctx, width, height) {
        const imageData = CanvasUtils.getImageData(ctx, width, height);
        const transparentPixels = CanvasUtils.countTransparentPixels(imageData);
        const totalPixels = width * height;
        return transparentPixels / totalPixels;
    },
    
    shouldClear(progress) {
        return progress >= GameConfig.progress.threshold;
    },
    
    formatProgress(progress) {
        return Math.floor(progress * 100) + '%';
    }
};

// ==================== 奖品渲染器 ====================
const PrizeRenderer = {
    currentMode: GameMode.NUMBER,
    
    setCurrentMode(mode) {
        this.currentMode = mode;
    },
    
    renderPrizeZone(ctx, width, height) {
        CanvasUtils.drawRect(ctx, 0, 0, width, height, '#FFD700');
        CanvasUtils.drawRect(ctx, 5, 5, width - 10, height - 10, null, '#FF6B6B', 4);
    },
    
    renderWinZone(ctx, winNumbers) {
        const startY = 50;
        const cellSize = GameConfig.numbers.winCellSize;
        const gap = GameConfig.numbers.winGap;
        
        CanvasUtils.drawText(ctx, '中奖号码', 100, 35, 18, 'Arial', '#FF6B6B');
        
        winNumbers.forEach((value, index) => {
            const x = 50 + index * (cellSize + gap);
            const y = startY;
            
            CanvasUtils.drawRect(ctx, x, y, cellSize, cellSize, '#FFF', '#FF6B6B', 3);
            this.renderNumberContent(ctx, value, x + cellSize / 2, y + cellSize / 2, 35);
        });
    },
    
    renderPlayerNumbers(ctx, playerNumbers) {
        const startY = 150;
        const cellSize = GameConfig.numbers.cellSize;
        const gap = GameConfig.numbers.gap;
        const cols = GameConfig.numbers.columns;
        
        CanvasUtils.drawText(ctx, '你的号码', 300, 140, 18, 'Arial', '#FF6B6B');
        
        playerNumbers.forEach((value, index) => {
            const col = index % cols;
            const row = Math.floor(index / cols);
            const x = 25 + col * (cellSize + gap);
            const y = startY + row * (cellSize + gap);
            
            CanvasUtils.drawRect(ctx, x, y, cellSize, cellSize, '#FFF', '#FF6B6B', 2);
            this.renderNumberContent(ctx, value, x + cellSize / 2, y + cellSize / 2, 25);
        });
    },
    
    renderNumberContent(ctx, value, x, y, size) {
        switch(this.currentMode) {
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
    },
    
    renderDiamond(ctx, x, y, size) {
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
        
        ctx.fillStyle = '#FFD700';
        ctx.fill();
        ctx.strokeStyle = '#FFA500';
        ctx.lineWidth = 2;
        ctx.stroke();
    }
};

// ==================== 刮擦渲染器 ====================
const ScratchRenderer = {
    renderScratchLayer(ctx, width, height) {
        CanvasUtils.clearCanvas(ctx, width, height);
        CanvasUtils.setCompositeOperation(ctx, 'source-over');
        
        CanvasUtils.drawRect(ctx, 0, 0, width, height, '#C0C0C0');
        
        ctx.fillStyle = '#A0A0A0';
        for (let i = 0; i < 3000; i++) {
            const x = Math.random() * width;
            const y = Math.random() * height;
            ctx.fillRect(x, y, 2, 2);
        }
        
        CanvasUtils.drawText(ctx, '刮开此处查看号码', width / 2, height / 2, 24, 'Arial', '#666666');
    },
    
    scratch(ctx, x, y, brushSize) {
        CanvasUtils.setCompositeOperation(ctx, 'destination-out');
        CanvasUtils.drawCircle(ctx, x, y, brushSize);
    },
    
    scratchWithInterpolation(ctx, x, y, lastX, lastY, brushSize) {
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
    },
    
    clearScratchLayer(ctx, width, height) {
        CanvasUtils.clearCanvas(ctx, width, height);
    }
};

// ==================== 游戏主类 ====================
class Game {
    constructor() {
        this.prizeCanvas = document.getElementById('prizeCanvas');
        this.scratchCanvas = document.getElementById('scratchCanvas');
        this.prizeCtx = this.prizeCanvas.getContext('2d');
        this.scratchCtx = this.scratchCanvas.getContext('2d');
        this.gameRule = document.getElementById('gameRule');
        this.resetBtn = document.getElementById('resetBtn');
        this.progressText = document.getElementById('progressText');
        this.resultText = document.getElementById('resultText');
        this.modeButtons = document.querySelectorAll('.mode-btn');
        
        this.currentMode = GameMode.NUMBER;
        this.winNumbers = [];
        this.playerNumbers = [];
        
        this.isScratching = false;
        this.lastX = null;
        this.lastY = null;
        
        this.init();
    }
    
    init() {
        this.setupModeSelector();
        this.setupInputHandlers();
        this.resetBtn.addEventListener('click', () => this.resetGame());
        this.resetGame();
    }
    
    setupModeSelector() {
        this.modeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.modeButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentMode = btn.dataset.mode;
                this.resetGame();
            });
        });
        
        this.modeButtons[0].classList.add('active');
    }
    
    setupInputHandlers() {
        // 鼠标事件
        this.scratchCanvas.addEventListener('mousedown', (e) => this.startScratch(e));
        this.scratchCanvas.addEventListener('mousemove', (e) => this.scratching(e));
        this.scratchCanvas.addEventListener('mouseup', () => this.stopScratch());
        this.scratchCanvas.addEventListener('mouseleave', () => this.stopScratch());
        
        // 触摸事件
        this.scratchCanvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.startScratch(e.touches[0]);
        });
        this.scratchCanvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            this.scratching(e.touches[0]);
        });
        this.scratchCanvas.addEventListener('touchend', () => this.stopScratch());
        this.scratchCanvas.addEventListener('touchcancel', () => this.stopScratch());
    }
    
    startScratch(e) {
        this.isScratching = true;
        this.lastX = null;
        this.lastY = null;
        this.handleScratch(e);
    }
    
    scratching(e) {
        if (!this.isScratching) return;
        this.handleScratch(e);
    }
    
    stopScratch() {
        this.isScratching = false;
        this.lastX = null;
        this.lastY = null;
    }
    
    handleScratch(e) {
        const rect = this.scratchCanvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        ScratchRenderer.scratchWithInterpolation(
            this.scratchCtx, 
            x, y, 
            this.lastX, this.lastY, 
            GameConfig.brush.size
        );
        
        this.lastX = x;
        this.lastY = y;
        
        this.updateProgress();
    }
    
    resetGame() {
        this.resultText.className = 'result';
        this.resultText.style.display = 'none';
        this.winNumbers = [];
        this.playerNumbers = [];
        
        this.updateGameRule();
        this.generateNumbers();
        this.renderPrizeZone();
        this.renderScratchLayer();
        this.updateProgress();
    }
    
    updateGameRule() {
        const config = GameModeConfig[this.currentMode];
        this.gameRule.textContent = config.rule;
    }
    
    generateNumbers() {
        const config = GameModeConfig[this.currentMode];
        this.winNumbers = NumberGenerator.generateWinNumbers(this.currentMode, config.winCount);
        this.playerNumbers = NumberGenerator.generatePlayerNumbers(
            this.currentMode, 
            GameConfig.numbers.total, 
            this.winNumbers
        );
    }
    
    renderPrizeZone() {
        const { width, height } = GameConfig.canvas;
        
        PrizeRenderer.setCurrentMode(this.currentMode);
        PrizeRenderer.renderPrizeZone(this.prizeCtx, width, height);
        PrizeRenderer.renderWinZone(this.prizeCtx, this.winNumbers);
        PrizeRenderer.renderPlayerNumbers(this.prizeCtx, this.playerNumbers);
    }
    
    renderScratchLayer() {
        const { width, height } = GameConfig.canvas;
        ScratchRenderer.renderScratchLayer(this.scratchCtx, width, height);
    }
    
    updateProgress() {
        const { width, height } = GameConfig.canvas;
        const progress = ProgressCalculator.calculateProgress(this.scratchCtx, width, height);
        
        this.progressText.textContent = ProgressCalculator.formatProgress(progress);
        
        if (ProgressCalculator.shouldClear(progress)) {
            ScratchRenderer.clearScratchLayer(this.scratchCtx, width, height);
            this.progressText.textContent = '100%';
            this.checkWinResult();
        }
    }
    
    checkWinResult() {
        const isWin = WinChecker.checkWin(this.currentMode, this.winNumbers, this.playerNumbers);
        const winAmount = WinChecker.getWinAmount(this.currentMode, this.winNumbers, this.playerNumbers);
        
        const message = isWin 
            ? `恭喜中奖！获得${winAmount}元` 
            : '未中奖，再接再厉！';
        
        this.resultText.textContent = message;
        this.resultText.className = isWin ? 'result win' : 'result lose';
        this.resultText.style.display = 'block';
    }
}

// ==================== 初始化 ====================
window.addEventListener('load', () => {
    new Game();
});
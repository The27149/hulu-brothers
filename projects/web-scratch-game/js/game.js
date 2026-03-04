/**
 * 游戏主类
 */
window.Game = class {
    constructor() {
        this.prizeCanvas = document.getElementById('prizeCanvas');
        this.scratchCanvas = document.getElementById('scratchCanvas');
        this.prizeCtx = this.prizeCanvas.getContext('2d');
        this.scratchCtx = this.scratchCanvas.getContext('2d');
        this.gameRule = document.getElementById('gameRule');
        this.resetBtn = document.getElementById('resetBtn');
        this.progressText = document.getElementById('progressText');
        this.resultText = document.getElementById('resultText');
        
        this.currentMode = window.GameMode.NUMBER;
        this.winNumbers = [];
        this.playerNumbers = [];
        
        this.isScratching = false;
        this.lastX = null;
        this.lastY = null;
        
        this.init();
    }
    
    init() {
        this.setupInputHandlers();
        this.resetBtn.addEventListener('click', () => this.resetGame());
        this.resetGame();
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
        
        window.ScratchRenderer.scratchWithInterpolation(
            this.scratchCtx, 
            x, y, 
            this.lastX, this.lastY, 
            window.GameConfig.brush.size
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
        
        this.generateNumbers();
        this.renderPrizeZone();
        this.renderScratchLayer();
        this.updateProgress();
    }
    
    generateNumbers() {
        const config = window.GameModeConfig[this.currentMode];
        this.winNumbers = window.NumberGenerator.generateWinNumbers(this.currentMode, config.winCount);
        this.playerNumbers = window.NumberGenerator.generatePlayerNumbers(
            this.currentMode, 
            window.GameConfig.numbers.total, 
            this.winNumbers
        );
    }
    
    renderPrizeZone() {
        const { width, height } = window.GameConfig.canvas;
        
        window.PrizeRenderer.setCurrentMode(this.currentMode);
        window.PrizeRenderer.renderPrizeZone(this.prizeCtx, width, height);
        window.PrizeRenderer.renderWinZone(this.prizeCtx, this.winNumbers);
        window.PrizeRenderer.renderPlayerNumbers(this.prizeCtx, this.playerNumbers);
    }
    
    renderScratchLayer() {
        const { width, height } = window.GameConfig.canvas;
        window.ScratchRenderer.renderScratchLayer(this.scratchCtx, width, height);
    }
    
    updateProgress() {
        const { width, height } = window.GameConfig.canvas;
        const progress = window.ProgressCalculator.calculateProgress(this.scratchCtx, width, height);
        
        this.progressText.textContent = window.ProgressCalculator.formatProgress(progress);
        
        if (window.ProgressCalculator.shouldClear(progress)) {
            window.ScratchRenderer.clearScratchLayer(this.scratchCtx, width, height);
            this.progressText.textContent = '100%';
            this.checkWinResult();
        }
    }
    
    checkWinResult() {
        const result = window.WinChecker.checkWin(this.winNumbers, this.playerNumbers);
        
        if (result.isWin) {
            const message = `恭喜中奖！找到${result.matches.length}个匹配号码，共获得${result.totalAmount}元`;
            this.resultText.textContent = message;
            this.resultText.className = 'result win';
            this.resultText.style.display = 'block';
        } else {
            this.resultText.textContent = '未中奖，再接再厉！';
            this.resultText.className = 'result lose';
            this.resultText.style.display = 'block';
        }
    }
};

/**
 * 初始化游戏
 */
window.addEventListener('load', () => {
    new window.Game();
});
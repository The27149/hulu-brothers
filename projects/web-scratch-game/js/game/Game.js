/**
 * 游戏主类
 */
import { GameMode, GameModeConfig } from './GameMode.js';
import { GameConfig } from './GameConfig.js';
import { NumberGenerator } from '../logic/NumberGenerator.js';
import { WinChecker } from '../logic/WinChecker.js';
import { ProgressCalculator } from '../logic/ProgressCalculator.js';
import { PrizeRenderer } from '../render/PrizeRenderer.js';
import { ScratchRenderer } from '../render/ScratchRenderer.js';
import { MouseInput } from '../input/MouseInput.js';
import { TouchInput } from '../input/TouchInput.js';

export class Game {
    constructor() {
        // DOM元素
        this.prizeCanvas = document.getElementById('prizeCanvas');
        this.scratchCanvas = document.getElementById('scratchCanvas');
        this.prizeCtx = this.prizeCanvas.getContext('2d');
        this.scratchCtx = this.scratchCanvas.getContext('2d');
        this.gameRule = document.getElementById('gameRule');
        this.resetBtn = document.getElementById('resetBtn');
        this.progressText = document.getElementById('progressText');
        this.resultText = document.getElementById('resultText');
        this.modeButtons = document.querySelectorAll('.mode-btn');
        
        // 游戏状态
        this.currentMode = GameMode.NUMBER;
        this.winNumbers = [];
        this.playerNumbers = [];
        
        // 输入处理器
        this.mouseInput = null;
        this.touchInput = null;
        
        this.init();
    }
    
    /**
     * 初始化游戏
     */
    init() {
        this.setupModeSelector();
        this.setupInputHandlers();
        this.resetBtn.addEventListener('click', () => this.resetGame());
        this.resetGame();
    }
    
    /**
     * 设置模式选择器
     */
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
    
    /**
     * 设置输入处理器
     */
    setupInputHandlers() {
        const onScratch = (x, y, lastX, lastY) => {
            ScratchRenderer.scratchWithInterpolation(
                this.scratchCtx, 
                x, y, 
                lastX, lastY, 
                GameConfig.brush.size
            );
            this.updateProgress();
        };
        
        this.mouseInput = new MouseInput(this.scratchCanvas, onScratch);
        this.touchInput = new TouchInput(this.scratchCanvas, onScratch);
    }
    
    /**
     * 重置游戏
     */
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
    
    /**
     * 更新游戏规则
     */
    updateGameRule() {
        const config = GameModeConfig[this.currentMode];
        this.gameRule.textContent = config.rule;
    }
    
    /**
     * 生成号码
     */
    generateNumbers() {
        const config = GameModeConfig[this.currentMode];
        this.winNumbers = NumberGenerator.generateWinNumbers(this.currentMode, config.winCount);
        this.playerNumbers = NumberGenerator.generatePlayerNumbers(
            this.currentMode, 
            GameConfig.numbers.total, 
            this.winNumbers
        );
    }
    
    /**
     * 渲染奖品区域
     */
    renderPrizeZone() {
        const { width, height } = GameConfig.canvas;
        
        PrizeRenderer.setCurrentMode(this.currentMode);
        PrizeRenderer.renderPrizeZone(this.prizeCtx, width, height);
        PrizeRenderer.renderWinZone(this.prizeCtx, this.winNumbers);
        PrizeRenderer.renderPlayerNumbers(this.prizeCtx, this.playerNumbers);
    }
    
    /**
     * 渲染刮刮层
     */
    renderScratchLayer() {
        const { width, height } = GameConfig.canvas;
        ScratchRenderer.renderScratchLayer(this.scratchCtx, width, height);
    }
    
    /**
     * 更新进度
     */
    updateProgress() {
        const { width, height } = GameConfig.canvas;
        const progress = ProgressCalculator.calculateProgress(this.scratchCtx, width, height);
        
        this.progressText.textContent = ProgressCalculator.formatProgress(progress);
        
        // 检查是否需要清除刮刮层
        if (ProgressCalculator.shouldClear(progress)) {
            ScratchRenderer.clearScratchLayer(this.scratchCtx, width, height);
            this.progressText.textContent = '100%';
            this.checkWinResult();
        }
    }
    
    /**
     * 检查中奖结果
     */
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
    
    /**
     * 销毁游戏
     */
    destroy() {
        if (this.mouseInput) {
            this.mouseInput.cleanup();
        }
        if (this.touchInput) {
            this.touchInput.cleanup();
        }
        this.resetBtn.removeEventListener('click', this.resetGame);
    }
}
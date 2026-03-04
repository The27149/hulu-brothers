class ScratchGame {
    constructor() {
        this.winPrizeCanvas = document.getElementById('winPrizeCanvas');
        this.winScratchCanvas = document.getElementById('winScratchCanvas');
        this.winPrizeCtx = this.winPrizeCanvas.getContext('2d');
        this.winScratchCtx = this.winScratchCanvas.getContext('2d');
        
        this.playerNumbersContainer = document.getElementById('playerNumbers');
        this.gameRule = document.getElementById('gameRule');
        this.resetBtn = document.getElementById('resetBtn');
        this.progressText = document.getElementById('progressText');
        this.resultText = document.getElementById('resultText');
        this.modeButtons = document.querySelectorAll('.mode-btn');
        
        this.brushSize = 15;
        this.currentMode = 'number';
        this.winNumber = null;
        this.playerNumbers = [];
        this.scratchCells = [];
        this.totalScratchedCells = 0;
        this.totalCells = 0;
        
        this.init();
    }
    
    init() {
        this.setupModeSelector();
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
        
        // 默认选中第一个模式
        this.modeButtons[0].classList.add('active');
    }
    
    resetGame() {
        this.resultText.className = 'result';
        this.resultText.style.display = 'none';
        this.totalScratchedCells = 0;
        this.scratchCells = [];
        this.playerNumbers = [];
        
        // 根据模式更新规则说明
        this.updateGameRule();
        
        // 绘制中奖区
        this.drawWinZone();
        this.drawScratchLayer(this.winScratchCtx, this.winScratchCanvas);
        
        // 绘制玩家号码区
        this.drawPlayerZone();
        
        // 计算总格子数
        this.totalCells = 1 + this.playerNumbers.length; // 中奖区 + 玩家号码区
        this.updateProgress();
    }
    
    updateGameRule() {
        const rules = {
            'number': '玩法说明：先刮开中奖区查看中奖号码，再刮开你的号码，如果号码相同即中奖！',
            'diamond': '玩法说明：先刮开中奖区查看目标图案，再刮开你的号码，如果找到相同图案即中奖！',
            'text': '玩法说明：先刮开中奖区查看中奖文字，再刮开你的号码，如果文字相同即中奖！',
            'line': '玩法说明：刮开所有格子，如果在任意一行、列或对角线出现3个相同符号即中奖！',
            'amount': '玩法说明：刮开所有格子，根据显示的金额获得奖励！'
        };
        this.gameRule.textContent = rules[this.currentMode];
    }
    
    drawWinZone() {
        const ctx = this.winPrizeCtx;
        const canvas = this.winPrizeCanvas;
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // 绘制背景
        ctx.fillStyle = '#FFD700';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // 根据模式生成中奖内容
        switch(this.currentMode) {
            case 'number':
                this.winNumber = Math.floor(Math.random() * 10);
                this.drawNumber(ctx, this.winNumber, canvas.width / 2, canvas.height / 2, 40);
                break;
            case 'diamond':
                this.winNumber = 'diamond';
                this.drawDiamond(ctx, canvas.width / 2, canvas.height / 2, 30);
                break;
            case 'text':
                const texts = ['喜', '福', '财', '吉', '运'];
                this.winNumber = texts[Math.floor(Math.random() * texts.length)];
                this.drawText(ctx, this.winNumber, canvas.width / 2, canvas.height / 2, 50);
                break;
            case 'line':
                this.winNumber = '发';
                this.drawText(ctx, '目标', canvas.width / 2, canvas.height / 2 - 15, 20);
                this.drawText(ctx, this.winNumber, canvas.width / 2, canvas.height / 2 + 15, 30);
                break;
            case 'amount':
                const amounts = ['5元', '10元', '20元', '50元', '100元'];
                this.winNumber = amounts[Math.floor(Math.random() * amounts.length)];
                this.drawText(ctx, this.winNumber, canvas.width / 2, canvas.height / 2, 24);
                break;
        }
        
        // 添加边框
        ctx.strokeStyle = '#FF6B6B';
        ctx.lineWidth = 3;
        ctx.strokeRect(3, 3, canvas.width - 6, canvas.height - 6);
    }
    
    drawPlayerZone() {
        // 清空玩家号码区
        this.playerNumbersContainer.innerHTML = '';
        
        // 根据模式生成玩家号码
        const playerCount = this.currentMode === 'line' ? 9 : 5;
        
        for (let i = 0; i < playerCount; i++) {
            let playerValue;
            
            switch(this.currentMode) {
                case 'number':
                    // 生成玩家号码，确保有一个与中奖号码相同
                    if (i === 0) {
                        playerValue = this.winNumber;
                    } else {
                        let newVal;
                        do {
                            newVal = Math.floor(Math.random() * 10);
                        } while (newVal === this.winNumber);
                        playerValue = newVal;
                    }
                    break;
                    
                case 'diamond':
                    // 生成玩家图案，确保有一个钻石
                    if (i === 0) {
                        playerValue = 'diamond';
                    } else {
                        playerValue = 'star';
                    }
                    break;
                    
                case 'text':
                    const texts = ['喜', '福', '财', '吉', '运'];
                    if (i === 0) {
                        playerValue = this.winNumber;
                    } else {
                        let newVal;
                        do {
                            newVal = texts[Math.floor(Math.random() * texts.length)];
                        } while (newVal === this.winNumber);
                        playerValue = newVal;
                    }
                    break;
                    
                case 'line':
                    const symbols = ['发', '财', '进', '宝'];
                    playerValue = symbols[Math.floor(Math.random() * symbols.length)];
                    break;
                    
                case 'amount':
                    const amounts = ['5元', '10元', '20元', '50元', '100元', '谢谢'];
                    playerValue = amounts[Math.floor(Math.random() * amounts.length)];
                    break;
            }
            
            this.playerNumbers.push(playerValue);
            this.createPlayerCell(playerValue, i);
        }
        
        // 打乱玩家号码顺序
        if (this.currentMode !== 'line') {
            this.shufflePlayerNumbers();
        }
    }
    
    createPlayerCell(value, index) {
        const cell = document.createElement('div');
        cell.className = 'number-cell';
        cell.dataset.index = index;
        cell.dataset.value = value;
        
        const prizeCanvas = document.createElement('canvas');
        prizeCanvas.className = 'prize-canvas';
        prizeCanvas.width = 80;
        prizeCanvas.height = 80;
        
        const scratchCanvas = document.createElement('canvas');
        scratchCanvas.className = 'scratch-canvas';
        scratchCanvas.width = 80;
        scratchCanvas.height = 80;
        
        cell.appendChild(prizeCanvas);
        cell.appendChild(scratchCanvas);
        this.playerNumbersContainer.appendChild(cell);
        
        // 绘制玩家号码
        const ctx = prizeCanvas.getContext('2d');
        ctx.fillStyle = '#FFD700';
        ctx.fillRect(0, 0, 80, 80);
        
        switch(this.currentMode) {
            case 'number':
                this.drawNumber(ctx, value, 40, 40, 30);
                break;
            case 'diamond':
                if (value === 'diamond') {
                    this.drawDiamond(ctx, 40, 40, 25);
                } else {
                    this.drawStar(ctx, 40, 40, 25);
                }
                break;
            case 'text':
            case 'line':
                this.drawText(ctx, value, 40, 40, 35);
                break;
            case 'amount':
                this.drawText(ctx, value, 40, 40, 18);
                break;
        }
        
        // 添加边框
        ctx.strokeStyle = '#FF6B6B';
        ctx.lineWidth = 2;
        ctx.strokeRect(2, 2, 76, 76);
        
        // 绘制刮刮层
        const scratchCtx = scratchCanvas.getContext('2d');
        this.drawScratchLayer(scratchCtx, scratchCanvas);
        
        // 添加刮擦事件
        this.setupScratchEvents(scratchCanvas, scratchCtx, index);
        
        // 保存引用
        this.scratchCells.push({
            canvas: scratchCanvas,
            ctx: scratchCtx,
            scratched: false,
            index: index
        });
    }
    
    shufflePlayerNumbers() {
        const cells = this.playerNumbersContainer.querySelectorAll('.number-cell');
        const values = this.playerNumbers;
        
        // 打乱数组
        for (let i = values.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [values[i], values[j]] = [values[j], values[i]];
        }
        
        // 更新单元格
        cells.forEach((cell, index) => {
            cell.dataset.value = values[index];
            const prizeCanvas = cell.querySelector('.prize-canvas');
            const ctx = prizeCanvas.getContext('2d');
            
            ctx.clearRect(0, 0, 80, 80);
            ctx.fillStyle = '#FFD700';
            ctx.fillRect(0, 0, 80, 80);
            
            switch(this.currentMode) {
                case 'number':
                    this.drawNumber(ctx, values[index], 40, 40, 30);
                    break;
                case 'diamond':
                    if (values[index] === 'diamond') {
                        this.drawDiamond(ctx, 40, 40, 25);
                    } else {
                        this.drawStar(ctx, 40, 40, 25);
                    }
                    break;
                case 'text':
                    this.drawText(ctx, values[index], 40, 40, 35);
                    break;
                case 'amount':
                    this.drawText(ctx, values[index], 40, 40, 18);
                    break;
            }
            
            ctx.strokeStyle = '#FF6B6B';
            ctx.lineWidth = 2;
            ctx.strokeRect(2, 2, 76, 76);
        });
    }
    
    drawScratchLayer(ctx, canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.globalCompositeOperation = 'source-over';
        
        // 绘制灰色刮刮层
        ctx.fillStyle = '#C0C0C0';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // 添加纹理效果
        ctx.fillStyle = '#A0A0A0';
        for (let i = 0; i < 200; i++) {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height;
            ctx.fillRect(x, y, 2, 2);
        }
        
        // 添加文字提示
        ctx.fillStyle = '#666666';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('刮开', canvas.width / 2, canvas.height / 2);
    }
    
    setupScratchEvents(canvas, ctx, index) {
        let isScratching = false;
        
        const scratch = (e) => {
            if (!isScratching) return;
            
            const rect = canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            ctx.globalCompositeOperation = 'destination-out';
            ctx.beginPath();
            ctx.arc(x, y, this.brushSize, 0, Math.PI * 2);
            ctx.fill();
            
            this.checkScratchProgress(canvas, ctx, index);
        };
        
        canvas.addEventListener('mousedown', (e) => {
            isScratching = true;
            scratch(e);
        });
        
        canvas.addEventListener('mousemove', scratch);
        
        canvas.addEventListener('mouseup', () => isScratching = false);
        canvas.addEventListener('mouseleave', () => isScratching = false);
        
        // 触摸事件
        canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            isScratching = true;
            scratch(e.touches[0]);
        });
        
        canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            scratch(e.touches[0]);
        });
        
        canvas.addEventListener('touchend', () => isScratching = false);
        
        // 中奖区也需要刮擦事件
        if (canvas === this.winScratchCanvas) {
            this.winScratchEvents = { canvas, ctx, scratch, isScratching: () => isScratching, setScratching: (v) => isScratching = v };
        }
    }
    
    // 为中奖区添加刮擦事件
    setupWinScratchEvents() {
        let isScratching = false;
        const canvas = this.winScratchCanvas;
        const ctx = this.winScratchCtx;
        
        const scratch = (e) => {
            if (!isScratching) return;
            
            const rect = canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            ctx.globalCompositeOperation = 'destination-out';
            ctx.beginPath();
            ctx.arc(x, y, this.brushSize, 0, Math.PI * 2);
            ctx.fill();
            
            this.checkScratchProgress(canvas, ctx, 'win');
        };
        
        canvas.addEventListener('mousedown', (e) => {
            isScratching = true;
            scratch(e);
        });
        
        canvas.addEventListener('mousemove', scratch);
        
        canvas.addEventListener('mouseup', () => isScratching = false);
        canvas.addEventListener('mouseleave', () => isScratching = false);
        
        canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            isScratching = true;
            scratch(e.touches[0]);
        });
        
        canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            scratch(e.touches[0]);
        });
        
        canvas.addEventListener('touchend', () => isScratching = false);
    }
    
    checkScratchProgress(canvas, ctx, index) {
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const pixels = imageData.data;
        let transparentPixels = 0;
        
        for (let i = 3; i < pixels.length; i += 4) {
            if (pixels[i] === 0) {
                transparentPixels++;
            }
        }
        
        const progress = transparentPixels / (pixels.length / 4);
        
        // 如果刮开超过70%，完全清除
        if (progress >= 0.7) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            if (index === 'win') {
                if (!this.scratchCells.find(c => c.index === 'win')) {
                    this.scratchCells.push({ canvas, ctx, scratched: true, index: 'win' });
                    this.totalScratchedCells++;
                }
            } else {
                const cell = this.scratchCells.find(c => c.index === index);
                if (cell && !cell.scratched) {
                    cell.scratched = true;
                    this.totalScratchedCells++;
                }
            }
            
            this.updateProgress();
        }
    }
    
    updateProgress() {
        const progress = Math.floor((this.totalScratchedCells / this.totalCells) * 100);
        this.progressText.textContent = progress + '%';
        
        // 如果全部刮开，检查中奖结果
        if (this.totalScratchedCells >= this.totalCells) {
            this.checkWinResult();
        }
    }
    
    checkWinResult() {
        let isWin = false;
        let winAmount = '';
        
        switch(this.currentMode) {
            case 'number':
                isWin = this.playerNumbers.includes(this.winNumber);
                winAmount = isWin ? '恭喜中奖！获得20元' : '未中奖，再接再厉！';
                break;
                
            case 'diamond':
                isWin = this.playerNumbers.includes('diamond');
                winAmount = isWin ? '恭喜中奖！获得50元' : '未中奖，再接再厉！';
                break;
                
            case 'text':
                isWin = this.playerNumbers.includes(this.winNumber);
                winAmount = isWin ? '恭喜中奖！获得30元' : '未中奖，再接再厉！';
                break;
                
            case 'line':
                // 检查是否有3个相同符号连线
                isWin = this.checkLineWin();
                winAmount = isWin ? '恭喜中奖！获得100元' : '未中奖，再接再厉！';
                break;
                
            case 'amount':
                const total = this.playerNumbers.reduce((sum, val) => {
                    if (val !== '谢谢') {
                        return sum + parseInt(val);
                    }
                    return sum;
                }, 0);
                isWin = total > 0;
                winAmount = isWin ? `恭喜中奖！获得${total}元` : '未中奖，再接再厉！';
                break;
        }
        
        this.resultText.textContent = winAmount;
        this.resultText.className = isWin ? 'result win' : 'result lose';
        this.resultText.style.display = 'block';
    }
    
    checkLineWin() {
        const cells = this.playerNumbers;
        
        // 检查行
        for (let row = 0; row < 3; row++) {
            if (cells[row * 3] === cells[row * 3 + 1] && cells[row * 3 + 1] === cells[row * 3 + 2]) {
                return true;
            }
        }
        
        // 检查列
        for (let col = 0; col < 3; col++) {
            if (cells[col] === cells[col + 3] && cells[col + 3] === cells[col + 6]) {
                return true;
            }
        }
        
        // 检查对角线
        if (cells[0] === cells[4] && cells[4] === cells[8]) return true;
        if (cells[2] === cells[4] && cells[4] === cells[6]) return true;
        
        return false;
    }
    
    // 辅助绘制方法
    drawNumber(ctx, num, x, y, size) {
        ctx.fillStyle = '#FFF';
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FF6B6B';
        ctx.lineWidth = 3;
        ctx.stroke();
        
        ctx.fillStyle = '#FF6B6B';
        ctx.font = `bold ${size}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(num, x, y);
    }
    
    drawDiamond(ctx, x, y, size) {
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
    
    drawStar(ctx, x, y, size) {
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
    
    drawText(ctx, text, x, y, size) {
        ctx.fillStyle = '#FF6B6B';
        ctx.font = `bold ${size}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, x, y);
    }
}

// 初始化游戏
window.addEventListener('load', () => {
    new ScratchGame();
});
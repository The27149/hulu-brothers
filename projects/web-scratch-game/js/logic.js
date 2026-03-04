/**
 * 号码生成器
 */
window.NumberGenerator = {
    generateWinNumbers(mode, count = 1) {
        const winNumbers = [];
        
        for (let i = 0; i < count; i++) {
            let winValue;
            
            switch(mode) {
                case window.GameMode.NUMBER:
                    winValue = window.MathUtils.randomInt(0, 9);
                    break;
                case window.GameMode.DIAMOND:
                    winValue = 'diamond';
                    break;
                case window.GameMode.TEXT:
                    const texts = ['喜', '福', '财', '吉', '运'];
                    winValue = window.MathUtils.randomChoice(texts);
                    break;
                case window.GameMode.LINE:
                    winValue = '发';
                    break;
                case window.GameMode.AMOUNT:
                    const amounts = ['5元', '10元', '20元', '50元', '100元'];
                    winValue = window.MathUtils.randomChoice(amounts);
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
                case window.GameMode.NUMBER:
                    if (i < 2) {
                        playerValue = winNumbers[0];
                    } else {
                        playerValue = window.MathUtils.randomInt(0, 9);
                    }
                    break;
                    
                case window.GameMode.DIAMOND:
                    if (i < 2) {
                        playerValue = 'diamond';
                    } else {
                        playerValue = Math.random() < 0.2 ? 'diamond' : 'star';
                    }
                    break;
                    
                case window.GameMode.TEXT:
                    const texts = ['喜', '福', '财', '吉', '运'];
                    if (i < 2) {
                        playerValue = winNumbers[0];
                    } else {
                        playerValue = window.MathUtils.randomChoice(texts);
                    }
                    break;
                    
                case window.GameMode.LINE:
                    const symbols = ['发', '财', '进', '宝'];
                    playerValue = window.MathUtils.randomChoice(symbols);
                    break;
                    
                case window.GameMode.AMOUNT:
                    const amounts = ['5元', '10元', '20元', '50元', '100元', '谢谢'];
                    playerValue = window.MathUtils.randomChoice(amounts);
                    break;
            }
            
            playerNumbers.push(playerValue);
        }
        
        if (mode !== window.GameMode.LINE) {
            return window.MathUtils.shuffleArray(playerNumbers);
        }
        
        return playerNumbers;
    }
};

/**
 * 中奖检测器
 */
window.WinChecker = {
    currentMode: window.GameMode.NUMBER,
    
    setCurrentMode(mode) {
        this.currentMode = mode;
    },
    
    checkWin(winNumbers, playerNumbers) {
        let result = {
            isWin: false,
            matches: [],
            totalAmount: 0
        };
        
        if (!winNumbers || !playerNumbers || winNumbers.length === 0 || playerNumbers.length === 0) {
            return result;
        }
        
        switch(this.currentMode) {
            case window.GameMode.NUMBER:
                result = this.checkNumberMatch(winNumbers, playerNumbers);
                break;
            case window.GameMode.DIAMOND:
                result = this.checkDiamondMatch(winNumbers, playerNumbers);
                break;
            case window.GameMode.TEXT:
                result = this.checkTextMatch(winNumbers, playerNumbers);
                break;
            case window.GameMode.LINE:
                result = this.checkLineMatch(winNumbers, playerNumbers);
                break;
            case window.GameMode.AMOUNT:
                result = this.checkAmountMatch(playerNumbers);
                break;
        }
        
        return result;
    },
    
    checkNumberMatch(winNumbers, playerNumbers) {
        const result = {
            isWin: false,
            matches: [],
            totalAmount: 0
        };
        
        // 检查每个玩家号码是否与中奖号码匹配
        playerNumbers.forEach((playerValue, playerIndex) => {
            winNumbers.forEach(winValue => {
                if (playerValue === winValue) {
                    result.isWin = true;
                    const amount = this.getNumberAmount(playerValue);
                    result.matches.push({
                        playerIndex,
                        value: playerValue,
                        amount: amount
                    });
                    result.totalAmount += parseInt(amount) || 0;
                }
            });
        });
        
        return result;
    },
    
    checkDiamondMatch(winNumbers, playerNumbers) {
        const result = {
            isWin: false,
            matches: [],
            totalAmount: 0
        };
        
        // 检查是否有钻石
        playerNumbers.forEach((playerValue, playerIndex) => {
            if (playerValue === 'diamond') {
                result.isWin = true;
                result.matches.push({
                    playerIndex,
                    value: 'diamond',
                    amount: '50元'
                });
                result.totalAmount += 50;
            }
        });
        
        return result;
    },
    
    checkTextMatch(winNumbers, playerNumbers) {
        const result = {
            isWin: false,
            matches: [],
            totalAmount: 0
        };
        
        // 检查文字是否匹配
        playerNumbers.forEach((playerValue, playerIndex) => {
            winNumbers.forEach(winValue => {
                if (playerValue === winValue) {
                    result.isWin = true;
                    const amount = this.getNumberAmount(playerValue);
                    result.matches.push({
                        playerIndex,
                        value: playerValue,
                        amount: amount
                    });
                    result.totalAmount += parseInt(amount) || 0;
                }
            });
        });
        
        return result;
    },
    
    checkLineMatch(winNumbers, playerNumbers) {
        const result = {
            isWin: false,
            matches: [],
            totalAmount: 0
        };
        
        // 连线模式：检查任意行、列或对角线是否有3个相同符号
        const cols = 8;
        const symbol = winNumbers[0]; // 使用中奖符号作为目标
        
        // 检查行
        for (let row = 0; row < Math.floor(playerNumbers.length / cols); row++) {
            let matchCount = 0;
            for (let col = 0; col < cols; col++) {
                const index = row * cols + col;
                if (playerNumbers[index] === symbol) {
                    matchCount++;
                }
            }
            if (matchCount >= 3) {
                result.isWin = true;
                result.matches.push({
                    type: 'row',
                    row: row,
                    symbol: symbol,
                    amount: '100元'
                });
                result.totalAmount += 100;
            }
        }
        
        // 检查列
        for (let col = 0; col < cols; col++) {
            let matchCount = 0;
            for (let row = 0; row < Math.floor(playerNumbers.length / cols); row++) {
                const index = row * cols + col;
                if (playerNumbers[index] === symbol) {
                    matchCount++;
                }
            }
            if (matchCount >= 3) {
                result.isWin = true;
                result.matches.push({
                    type: 'column',
                    column: col,
                    symbol: symbol,
                    amount: '100元'
                });
                result.totalAmount += 100;
            }
        }
        
        return result;
    },
    
    checkAmountMatch(playerNumbers) {
        const result = {
            isWin: false,
            matches: [],
            totalAmount: 0
        };
        
        // 金额模式：累计所有金额
        playerNumbers.forEach((playerValue, playerIndex) => {
            const amount = this.getNumberAmount(playerValue);
            const numAmount = parseInt(amount) || 0;
            if (numAmount > 0) {
                result.isWin = true;
                result.matches.push({
                    playerIndex,
                    value: playerValue,
                    amount: amount
                });
                result.totalAmount += numAmount;
            }
        });
        
        return result;
    },
    
    getNumberAmount(value) {
        switch(value) {
            case 'diamond':
                return '50';
            case 'star':
                return '10';
            default:
                if (typeof value === 'string' && value.includes('元')) {
                    return value.replace('元', '');
                }
                if (typeof value === 'number') {
                    return (value * 5).toString();
                }
                return '0';
        }
    }
};

/**
 * 进度计算器
 */
window.ProgressCalculator = {
    calculateProgress(ctx, width, height) {
        const imageData = window.CanvasUtils.getImageData(ctx, width, height);
        const transparentPixels = window.CanvasUtils.countTransparentPixels(imageData);
        const totalPixels = width * height;
        return transparentPixels / totalPixels;
    },
    
    shouldClear(progress) {
        return progress >= window.GameConfig.progress.threshold;
    },
    
    formatProgress(progress) {
        return Math.floor(progress * 100) + '%';
    }
};
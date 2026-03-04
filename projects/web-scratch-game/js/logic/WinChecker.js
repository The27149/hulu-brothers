/**
 * 中奖检测器
 */
import { GameMode } from '../game/GameMode.js';
import { GameConfig } from '../game/GameConfig.js';

export class WinChecker {
    /**
     * 检查是否中奖
     */
    static checkWin(mode, winNumbers, playerNumbers) {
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
    }
    
    /**
     * 获取中奖金额
     */
    static getWinAmount(mode, winNumbers, playerNumbers) {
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
    }
    
    /**
     * 数字匹配检测
     */
    static checkNumberMatch(winNumbers, playerNumbers) {
        return playerNumbers.includes(winNumbers[0]);
    }
    
    /**
     * 钻石匹配检测
     */
    static checkDiamondMatch(winNumbers, playerNumbers) {
        return playerNumbers.includes('diamond');
    }
    
    /**
     * 文字匹配检测
     */
    static checkTextMatch(winNumbers, playerNumbers) {
        return playerNumbers.includes(winNumbers[0]);
    }
    
    /**
     * 连线匹配检测
     */
    static checkLineMatch(playerNumbers) {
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
                
                // 反对角线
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
    }
    
    /**
     * 金额匹配检测
     */
    static checkAmountMatch(playerNumbers) {
        return this.calculateAmount(playerNumbers) > 0;
    }
    
    /**
     * 计算金额
     */
    static calculateAmount(playerNumbers) {
        return playerNumbers.reduce((sum, val) => {
            if (val !== '谢谢') {
                return sum + parseInt(val);
            }
            return sum;
        }, 0);
    }
}
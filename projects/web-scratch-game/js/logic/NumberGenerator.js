/**
 * 号码生成器
 */
import { GameMode } from '../game/GameMode.js';
import { MathUtils } from '../utils/MathUtils.js';

export class NumberGenerator {
    /**
     * 生成中奖号码
     */
    static generateWinNumbers(mode, count = 1) {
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
    }
    
    /**
     * 生成玩家号码
     */
    static generatePlayerNumbers(mode, total, winNumbers) {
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
}
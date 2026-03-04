/**
 * 入口文件
 */
import { Game } from './game/Game.js';

// 初始化游戏
let game = null;

window.addEventListener('load', () => {
    game = new Game();
});

// 页面卸载时清理
window.addEventListener('beforeunload', () => {
    if (game) {
        game.destroy();
    }
});
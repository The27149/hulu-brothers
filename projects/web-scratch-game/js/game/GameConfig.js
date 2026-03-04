/**
 * 游戏配置
 */
export const GameConfig = {
    // 画布尺寸
    canvas: {
        width: 600,
        height: 500
    },
    
    // 刮擦刷子配置
    brush: {
        size: 15,
        interpolationStep: 0.5 // 线性插值步长
    },
    
    // 进度配置
    progress: {
        threshold: 0.85 // 刮开85%自动清除
    },
    
    // 号码配置
    numbers: {
        total: 25,
        columns: 8,
        cellSize: 60,
        gap: 8,
        winCellSize: 70,
        winGap: 10
    },
    
    // 奖励配置
    rewards: {
        number: 20,
        diamond: 50,
        text: 30,
        line: 100,
        amount: '累计'
    }
};
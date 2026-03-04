/**
 * 游戏配置
 */
window.GameConfig = {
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

/**
 * 游戏模式
 */
window.GameMode = {
    NUMBER: 'number',
    DIAMOND: 'diamond',
    TEXT: 'text',
    LINE: 'line',
    AMOUNT: 'amount'
};

/**
 * 游戏模式配置
 */
window.GameModeConfig = {
    [window.GameMode.NUMBER]: {
        name: '数字匹配',
        rule: '玩法说明：刮开整个区域，找到与中奖号码相同的号码即中奖！',
        winCount: 1
    },
    [window.GameMode.DIAMOND]: {
        name: '钻石图案',
        rule: '玩法说明：刮开整个区域，找到与中奖图案相同的图案即中奖！',
        winCount: 1
    },
    [window.GameMode.TEXT]: {
        name: '文字短语',
        rule: '玩法说明：刮开整个区域，找到与中奖文字相同的文字即中奖！',
        winCount: 1
    },
    [window.GameMode.LINE]: {
        name: '连线模式',
        rule: '玩法说明：刮开整个区域，如果有3个相同符号连成一线即中奖！',
        winCount: 1
    },
    [window.GameMode.AMOUNT]: {
        name: '金额显示',
        rule: '玩法说明：刮开整个区域，累计显示的金额获得奖励！',
        winCount: 2
    }
};
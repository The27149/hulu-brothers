/**
 * 游戏模式枚举
 */
export const GameMode = {
    NUMBER: 'number',       // 数字匹配
    DIAMOND: 'diamond',     // 钻石图案
    TEXT: 'text',          // 文字短语
    LINE: 'line',          // 连线模式
    AMOUNT: 'amount'       // 金额显示
};

export const GameModeConfig = {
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
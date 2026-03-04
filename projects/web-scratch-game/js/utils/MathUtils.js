/**
 * 数学工具类
 */
export class MathUtils {
    /**
     * 生成随机整数 [min, max]
     */
    static randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    
    /**
     * 计算两点距离
     */
    static distance(x1, y1, x2, y2) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        return Math.sqrt(dx * dx + dy * dy);
    }
    
    /**
     * 线性插值
     */
    static lerp(start, end, t) {
        return start + (end - start) * t;
    }
    
    /**
     * 打乱数组
     */
    static shuffleArray(array) {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    }
    
    /**
     * 从数组中随机选择一个元素
     */
    static randomChoice(array) {
        return array[MathUtils.randomInt(0, array.length - 1)];
    }
}
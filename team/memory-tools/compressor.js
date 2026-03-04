#!/usr/bin/env node

/**
 * 智能压缩模块
 * 使用文本摘要和关键信息提取实现记忆压缩
 */

/**
 * 提取关键句子（基于句子重要性）
 */
function extractKeySentences(text, maxSentences = 5) {
    const sentences = text.split(/[。！？\n]/).filter(s => s.trim().length > 5);

    if (sentences.length <= maxSentences) {
        return sentences;
    }

    // 简单的重要性评分：包含关键词的句子更重要
    const keywords = ['教训', '经验', '问题', '解决', '学到的', '项目', '完成', '成功', '失败'];
    const scored = sentences.map(sentence => {
        let score = 0;
        keywords.forEach(keyword => {
            if (sentence.includes(keyword)) score += 1;
        });
        // 长度适中的句子更重要
        if (sentence.length > 10 && sentence.length < 50) score += 0.5;
        return { sentence, score };
    });

    // 按分数排序，取前N个
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, maxSentences).map(s => s.sentence);
}

/**
 * 提取关键信息（加粗内容）
 */
function extractKeyInformation(text) {
    const keyInfo = [];
    const boldMatches = text.match(/\*\*([^*]+)\*\*/g);

    if (boldMatches) {
        boldMatches.forEach(match => {
            keyInfo.push(match.replace(/\*\*/g, ''));
        });
    }

    return keyInfo;
}

/**
 * 提取列表项
 */
function extractListItems(text) {
    const listItems = [];
    const lines = text.split('\n');

    lines.forEach(line => {
        const trimmed = line.trim();
        if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
            listItems.push(trimmed.substring(2));
        }
    });

    return listItems;
}

/**
 * 智能压缩
 */
function intelligentCompress(text, targetLength = 500) {
    if (text.length <= targetLength) {
        return text;
    }

    const compressed = [];

    // 1. 提取关键信息（优先级最高）
    const keyInfo = extractKeyInformation(text);
    if (keyInfo.length > 0) {
        compressed.push('**关键信息:**');
        keyInfo.slice(0, 5).forEach(info => {
            compressed.push(`- ${info}`);
        });
        compressed.push('');
    }

    // 2. 提取关键句子
    const keySentences = extractKeySentences(text, 3);
    if (keySentences.length > 0) {
        compressed.push('**核心内容:**');
        keySentences.forEach(sentence => {
            compressed.push(sentence + '。');
        });
        compressed.push('');
    }

    // 3. 提取列表项（如果还有空间）
    let currentLength = compressed.join('\n').length;
    if (currentLength < targetLength * 0.8) {
        const listItems = extractListItems(text);
        if (listItems.length > 0) {
            compressed.push('**要点:**');
            const remainingSpace = targetLength - currentLength - 50;
            let addedItems = 0;

            listItems.forEach(item => {
                if (currentLength + item.length + 3 < targetLength) {
                    compressed.push(`- ${item.substring(0, 50)}`);
                    currentLength += item.length + 3;
                    addedItems++;
                }
            });
            compressed.push('');
        }
    }

    // 4. 添加压缩标记
    compressed.push(`*[原内容已压缩，保留核心信息]*`);

    let result = compressed.join('\n');

    // 如果仍然太长，截断
    if (result.length > targetLength) {
        result = result.substring(0, targetLength - 20) + '...';
    }

    return result;
}

/**
 * 压缩记忆文件
 */
function compressMemoryFile(filePath, targetLength = 500) {
    if (!fs.existsSync(filePath)) {
        return null;
    }

    const original = fs.readFileSync(filePath, 'utf8');
    const compressed = intelligentCompress(original, targetLength);

    fs.writeFileSync(filePath, compressed);

    return {
        originalLength: original.length,
        compressedLength: compressed.length,
        compressionRatio: ((1 - compressed.length / original.length) * 100).toFixed(1)
    };
}

module.exports = {
    intelligentCompress,
    extractKeySentences,
    extractKeyInformation,
    compressMemoryFile
};
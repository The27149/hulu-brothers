#!/usr/bin/env node

/**
 * 智能检索脚本
 * 根据关键词和语义相似度检索记忆
 */

const fs = require('fs');
const path = require('path');

const TEAM_PATH = path.join(__dirname, '..');
const MEMORY_PATH = path.join(TEAM_PATH, 'memory');
const INDEX_FILE = path.join(MEMORY_PATH, 'memory-index.md');

/**
 * 计算关键词相关性
 */
function calculateRelevance(query, keywords) {
    const queryLower = query.toLowerCase();
    let relevance = 0;
    
    keywords.forEach(keyword => {
        const keywordLower = keyword.toLowerCase();
        
        // 完全匹配
        if (keywordLower === queryLower) {
            relevance += 10;
        }
        // 包含匹配
        else if (keywordLower.includes(queryLower) || queryLower.includes(keywordLower)) {
            relevance += 5;
        }
        // 部分匹配
        else {
            const common = queryLower.split('').filter(c => keywordLower.includes(c)).length;
            relevance += common * 0.5;
        }
    });
    
    return relevance;
}

/**
 * 搜索索引
 */
function searchIndex(query) {
    console.log(`🔍 搜索: "${query}"`);
    
    if (!fs.existsSync(INDEX_FILE)) {
        console.log('❌ 索引文件不存在，请先运行 update-index.js');
        return [];
    }
    
    const indexContent = fs.readFileSync(INDEX_FILE, 'utf8');
    const results = [];
    
    // 解析索引
    const lines = indexContent.split('\n');
    for (const line of lines) {
        if (line.startsWith('- [') && line.includes('→')) {
            const match = line.match(/\[([^\]]+)\].*→\s*([^\s`]+)\s*`([^`]*)`/);
            if (match) {
                const keyword = match[1];
                const relevance = calculateRelevance(query, [keyword]);
                
                if (relevance > 0) {
                    results.push({
                        keyword,
                        file: match[2],
                        summary: match[3],
                        relevance
                    });
                }
            }
        }
    }
    
    // 按相关性排序
    results.sort((a, b) => b.relevance - a.relevance);
    
    return results.slice(0, 5); // 返回前5个结果
}

/**
 * 获取详细记忆
 */
function getDetailedMemory(filePath) {
    const fullPath = path.join(TEAM_PATH, filePath);
    if (fs.existsSync(fullPath)) {
        return fs.readFileSync(fullPath, 'utf8');
    }
    return null;
}

/**
 * 搜索并返回结果
 */
function search(query) {
    console.log('\n📚 搜索结果:');
    console.log('=' .repeat(50));
    
    const results = searchIndex(query);
    
    if (results.length === 0) {
        console.log('❌ 未找到相关记忆');
        return;
    }
    
    results.forEach((result, index) => {
        console.log(`\n${index + 1}. [${result.keyword}] (${result.relevance.toFixed(1)}分)`);
        console.log(`   📄 ${result.file}`);
        console.log(`   📝 ${result.summary}`);
        
        // 如果相关性很高，显示详细内容
        if (result.relevance >= 8) {
            const detail = getDetailedMemory(result.file);
            if (detail) {
                console.log(`   📖 详细内容:`);
                const lines = detail.split('\n').slice(0, 5);
                lines.forEach(line => console.log(`      ${line}`));
                if (detail.split('\n').length > 5) {
                    console.log(`      ...`);
                }
            }
        }
    });
    
    console.log('\n' + '='.repeat(50));
}

// 执行搜索
const query = process.argv[2];
if (!query) {
    console.log('用法: node search-memory.js <搜索关键词>');
    console.log('示例: node search-memory.js "UI对齐"');
    process.exit(1);
}

search(query);
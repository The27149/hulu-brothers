#!/usr/bin/env node

/**
 * 分层加载脚本
 * 根据层级智能加载记忆
 */

const fs = require('fs');
const path = require('path');

const TEAM_PATH = path.join(__dirname, '..');
const MEMORY_PATH = path.join(TEAM_PATH, 'memory');

/**
 * Token预算（字符数）
 */
const TOKEN_BUDGET = {
    layer1: 500,   // 必需：500字符
    layer2: 800,   // 团队核心：800字符
    layer3: 1000,  // 智能检索：1000字符
    layer4: 0      // 归档：按需
};

/**
 * 加载层级1：必需记忆
 */
function loadLayer1() {
    console.log('📚 加载层级1：必需记忆');
    
    const content = [];
    let totalSize = 0;
    
    // 加载principles核心原则（前10行）
    const principlesFile = path.join(MEMORY_PATH, 'principles.md');
    if (fs.existsSync(principlesFile)) {
        const lines = fs.readFileSync(principlesFile, 'utf-8').split('\n');
        content.push('## 核心原则\n');
        content.push(...lines.slice(0, 15).slice(0, 10));
        totalSize += content.join('\n').length;
    }
    
    // 加载preferences核心偏好（前10行）
    const preferencesFile = path.join(MEMORY_PATH, 'preferences.md');
    if (fs.existsSync(preferencesFile)) {
        const lines = fs.readFileSync(preferencesFile, 'utf-8').split('\n');
        content.push('\n## 核心偏好\n');
        content.push(...lines.slice(0, 15).slice(0, 10));
        totalSize += content.join('\n').length;
    }
    
    console.log(`   ✅ 加载完成 (${totalSize}B, ${totalSize}B ≈ ${Math.round(totalSize / 4)} tokens)`);
    return content.join('\n');
}

/**
 * 加载层级2：团队核心
 */
function loadLayer2() {
    console.log('📚 加载层级2：团队核心');
    
    const content = [];
    let totalSize = 0;
    
    // 加载lessons（最近的经验）
    const lessonsFile = path.join(MEMORY_PATH, 'lessons.md');
    if (fs.existsSync(lessonsFile)) {
        const lines = fs.readFileSync(lessonsFile, 'utf-8').split('\n');
        content.push('## 最近经验\n');
        content.push(...lines.slice(0, 20).slice(0, 15));
        totalSize += content.join('\n').length;
    }
    
    console.log(`   ✅ 加载完成 (${totalSize}B, ${totalSize}B ≈ ${Math.round(totalSize / 4)} tokens)`);
    return content.join('\n');
}

/**
 * 加载层级3：智能检索
 */
function loadLayer3(query) {
    console.log('📚 加载层级3：智能检索');
    
    // 调用search-memory.js
    const { execSync } = require('child_process');
    
    try {
        const result = execSync(`node search-memory.js "${query}"`, {
            cwd: path.join(__dirname),
            encoding: 'utf8'
        });
        
        console.log(`   ✅ 检索完成`);
        return result;
    } catch (error) {
        console.log(`   ⚠️  检索失败: ${error.message}`);
        return '';
    }
}

/**
 * 计算Token消耗
 */
function calculateTokens(characters) {
    return Math.ceil(characters / 4);
}

/**
 * 分层加载
 */
function layeredLoad(layer, query) {
    console.log('\n🎯 分层加载系统');
    console.log('=' .repeat(50));
    
    let content = '';
    let totalChars = 0;
    
    // 层级1：必需
    if (layer >= 1) {
        content += loadLayer1();
        totalChars += content.length;
    }
    
    // 层级2：团队核心
    if (layer >= 2) {
        content += '\n\n' + loadLayer2();
        totalChars += content.length - (layer >= 1 ? content.split('\n\n')[0].length : 0);
    }
    
    // 层级3：智能检索
    if (layer >= 3 && query) {
        content += '\n\n' + loadLayer3(query);
    }
    
    const tokens = calculateTokens(totalChars);
    
    console.log('\n📊 加载统计:');
    console.log(`   总字符数: ${totalChars}`);
    console.log(`   估算Tokens: ${tokens}`);
    console.log(`   Token预算: ${TOKEN_BUDGET.layer1 + TOKEN_BUDGET.layer2 + TOKEN_BUDGET.layer3}`);
    console.log(`   是否超限: ${tokens > 2300 ? '⚠️ 是' : '✅ 否'}`);
    
    return content;
}

// 执行分层加载
const layer = parseInt(process.argv[2]) || 1;
const query = process.argv[3];

if (layer < 1 || layer > 3) {
    console.log('用法: node load-memory.js <层级> [查询词]');
    console.log('层级: 1-3');
    console.log('查询词: 可选，层级3需要');
    process.exit(1);
}

const result = layeredLoad(layer, query);
console.log('\n' + '='.repeat(50));
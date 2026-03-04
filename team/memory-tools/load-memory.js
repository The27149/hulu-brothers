#!/usr/bin/env node

/**
 * 智能分层加载系统
 * 基于Token预算和语义相似度实现分层加载
 */

const fs = require('fs');
const path = require('path');
const { TextVectorizer } = require('./vectorizer');

const TEAMS_ROOT = path.join(__dirname, '..');
const TEAMS_DIR = path.join(TEAMS_ROOT, 'teams');
const VECTOR_INDEX_FILE = path.join(__dirname, 'vector-index.json');

/**
 * Token预算配置
 */
const TOKEN_CONFIG = {
    total: 5000,              // 总Token预算
    layer1: { max: 500, description: '核心原则和偏好' },
    layer2: { max: 800, description: '团队经验' },
    layer3: { max: 1200, description: '语义检索' },
    layer4: { max: 2500, description: '按需加载' }
};

/**
 * 计算Token数（字符数/4）
 */
function calculateTokens(text) {
    return Math.ceil(text.length / 4);
}

/**
 * 加载并解析记忆文件
 */
function loadMemoryFiles(team) {
    const teamPath = path.join(TEAMS_DIR, team);
    const memories = {};

    // 加载团队记忆
    const memoryPath = path.join(teamPath, 'memory');
    if (fs.existsSync(memoryPath)) {
        const files = ['principles.md', 'preferences.md', 'lessons.md', 'evolution.md'];
        files.forEach(file => {
            const filePath = path.join(memoryPath, file);
            if (fs.existsSync(filePath)) {
                memories[file.replace('.md', '')] = fs.readFileSync(filePath, 'utf8');
            }
        });
    }

    return memories;
}

/**
 * 提取核心内容（层级1）
 */
function extractCoreContent(memories) {
    const content = [];
    let totalTokens = 0;

    // 核心原则（优先级最高）
    if (memories.principles) {
        const lines = memories.principles.split('\n');
        const coreLines = lines.slice(0, 15); // 前15行
        const sectionText = '## 核心原则\n\n' + coreLines.join('\n');
        const sectionTokens = calculateTokens(sectionText);

        if (totalTokens + sectionTokens <= TOKEN_CONFIG.layer1.max) {
            content.push(sectionText);
            totalTokens += sectionTokens;
        }
    }

    // 核心偏好
    if (memories.preferences) {
        const lines = memories.preferences.split('\n');
        const coreLines = lines.slice(0, 10); // 前10行
        const sectionText = '## 核心偏好\n\n' + coreLines.join('\n');
        const sectionTokens = calculateTokens(sectionText);

        if (totalTokens + sectionTokens <= TOKEN_CONFIG.layer1.max) {
            content.push(sectionText);
            totalTokens += sectionTokens;
        }
    }

    return {
        content: content.join('\n\n'),
        tokens: totalTokens
    };
}

/**
 * 提取团队经验（层级2）
 */
function extractTeamExperience(memories, remainingTokens) {
    const content = [];
    let totalTokens = 0;

    if (memories.lessons) {
        const lines = memories.lessons.split('\n');
        const recentLines = lines.slice(0, 20); // 最近20行
        const sectionText = '## 最近经验\n\n' + recentLines.join('\n');
        const sectionTokens = calculateTokens(sectionText);

        if (totalTokens + sectionTokens <= Math.min(remainingTokens, TOKEN_CONFIG.layer2.max)) {
            content.push(sectionText);
            totalTokens += sectionTokens;
        }
    }

    return {
        content: content.join('\n\n'),
        tokens: totalTokens
    };
}

/**
 * 语义检索（层级3）
 */
function semanticRetrieval(query, remainingTokens) {
    if (!fs.existsSync(VECTOR_INDEX_FILE)) {
        return { content: '', tokens: 0 };
    }

    try {
        const indexData = JSON.parse(fs.readFileSync(VECTOR_INDEX_FILE, 'utf8'));
        const vectorizer = new TextVectorizer();

        // 重建向量化器
        indexData.documents.forEach(doc => {
            vectorizer.addDocument(doc.content);
        });
        vectorizer.vocabulary = new Map(indexData.vocabulary);
        vectorizer.train();

        // 搜索
        const results = vectorizer.search(query, 3); // 取前3个最相关的

        const content = [];
        let totalTokens = 0;

        results.forEach((result, index) => {
            const doc = indexData.documents[result.index];
            const similarity = (result.similarity * 100).toFixed(1);
            const sectionText = `## 相关记忆 ${index + 1} (${similarity}%)\n\n${doc.content.substring(0, 300)}...`;
            const sectionTokens = calculateTokens(sectionText);

            if (totalTokens + sectionTokens <= Math.min(remainingTokens, TOKEN_CONFIG.layer3.max)) {
                content.push(sectionText);
                totalTokens += sectionTokens;
            }
        });

        return {
            content: content.join('\n\n'),
            tokens: totalTokens
        };
    } catch (error) {
        console.log(`⚠️  语义检索失败: ${error.message}`);
        return { content: '', tokens: 0 };
    }
}

/**
 * 智能分层加载
 */
function intelligentLoad(team, layer, query) {
    console.log(`\n🎯 智能分层加载 - 团队: ${team}`);
    console.log('=' .repeat(60));

    const memories = loadMemoryFiles(team);
    let accumulatedTokens = 0;
    const layers = [];

    // 层级1: 核心内容
    if (layer >= 1) {
        const layer1 = extractCoreContent(memories);
        layers.push({
            name: TOKEN_CONFIG.layer1.description,
            tokens: layer1.tokens,
            content: layer1.content
        });
        accumulatedTokens += layer1.tokens;
    }

    // 层级2: 团队经验
    if (layer >= 2) {
        const remaining = TOKEN_CONFIG.total - accumulatedTokens;
        const layer2 = extractTeamExperience(memories, remaining);
        layers.push({
            name: TOKEN_CONFIG.layer2.description,
            tokens: layer2.tokens,
            content: layer2.content
        });
        accumulatedTokens += layer2.tokens;
    }

    // 层级3: 语义检索
    if (layer >= 3 && query) {
        const remaining = TOKEN_CONFIG.total - accumulatedTokens;
        const layer3 = semanticRetrieval(query, remaining);
        layers.push({
            name: TOKEN_CONFIG.layer3.description,
            tokens: layer3.tokens,
            content: layer3.content
        });
        accumulatedTokens += layer3.tokens;
    }

    // 输出统计
    console.log('\n📊 加载统计:');
    layers.forEach((l, i) => {
        console.log(`   层级${i + 1}: ${l.name} (${l.tokens} tokens)`);
    });
    console.log(`   总计: ${accumulatedTokens} / ${TOKEN_CONFIG.total} tokens`);
    console.log(`   状态: ${accumulatedTokens <= TOKEN_CONFIG.total ? '✅ 正常' : '⚠️  超限'}`);
    console.log('='.repeat(60));

    // 返回合并内容
    return layers.map(l => l.content).join('\n\n---\n\n');
}

// 执行加载
const args = process.argv.slice(2);
const team = args[0];
const layer = parseInt(args[1]) || 3;
const query = args[2];

if (!team) {
    console.log(`
智能分层加载系统

用法:
  node load-memory.js <团队名> [层级] [查询词]

参数:
  团队名:     团队名称 (如: software-dev, physics, create-helper)
  层级:       加载层级 1-3 (默认: 3)
  查询词:     语义检索词 (可选，层级3需要)

示例:
  node load-memory.js software-dev 1
  node load-memory.js software-dev 2
  node load-memory.js software-dev 3 "UI对齐"
`);
    process.exit(1);
}

const result = intelligentLoad(team, layer, query);
console.log('\n' + result);
#!/usr/bin/env node

/**
 * 自动化索引更新脚本
 * 扫描所有记忆文件，提取关键词，自动生成索引
 */

const fs = require('fs');
const path = require('path');

const TEAM_PATH = path.join(__dirname, '..');
const MEMORY_PATH = path.join(TEAM_PATH, 'memory');
const INDEX_FILE = path.join(MEMORY_PATH, 'memory-index.md');

/**
 * 提取关键词
 */
function extractKeywords(content) {
    const keywords = [];
    
    // 提取加粗的关键词
    const boldMatches = content.match(/\*\*([^*]+)\*\*/g);
    if (boldMatches) {
        keywords.push(...boldMatches.map(m => m.replace(/\*\*/g, '')));
    }
    
    // 提取常见技术词汇
    const techKeywords = [
        'Canvas', 'Grid', '绝对定位', 'DOM', 'ES6', '类', '游戏循环',
        '碰撞检测', '粒子系统', 'requestAnimationFrame',
        '模块化', '代码组织', '文件分离', '架构设计',
        'UI对齐', '移动端', '响应式', '测试', '审查'
    ];
    
    techKeywords.forEach(keyword => {
        if (content.includes(keyword)) {
            keywords.push(keyword);
        }
    });
    
    // 去重
    return [...new Set(keywords)];
}

/**
 * 生成索引条目
 */
function generateIndexEntry(keyword, filePath, content) {
    // 提取第一行摘要
    const lines = content.split('\n');
    let summary = '';
    
    for (const line of lines) {
        if (line.trim() && !line.startsWith('#')) {
            summary = line.substring(0, 60);
            if (summary.length >= 60) summary += '...';
            break;
        }
    }
    
    const relativePath = filePath.replace(TEAM_PATH + '/', '');
    
    return `- [${keyword}] → ${relativePath} \`${summary}\``;
}

/**
 * 扫描记忆文件并生成索引
 */
function scanAndGenerateIndex() {
    console.log('🔍 开始扫描记忆文件...');
    
    const indexEntries = {};
    
    // 扫描成员记忆
    const membersPath = path.join(TEAM_PATH, 'members');
    if (fs.existsSync(membersPath)) {
        const members = fs.readdirSync(membersPath);
        for (const member of members) {
            const memoryFile = path.join(membersPath, member, 'memory.md');
            if (fs.existsSync(memoryFile)) {
                const content = fs.readFileSync(memoryFile, 'utf8');
                const keywords = extractKeywords(content);
                
                keywords.forEach(keyword => {
                    if (!indexEntries[keyword]) {
                        indexEntries[keyword] = [];
                    }
                    indexEntries[keyword].push({
                        file: memoryFile,
                        content: content
                    });
                });
            }
        }
    }
    
    // 扫描团队记忆
    const memoryFiles = ['lessons.md', 'principles.md', 'preferences.md', 'evolution.md'];
    for (const file of memoryFiles) {
        const filePath = path.join(MEMORY_PATH, file);
        if (fs.existsSync(filePath)) {
            const content = fs.readFileSync(filePath, 'utf8');
            const keywords = extractKeywords(content);
            
            keywords.forEach(keyword => {
                if (!indexEntries[keyword]) {
                    indexEntries[keyword] = [];
                }
                indexEntries[keyword].push({
                    file: filePath,
                    content: content
                });
            });
        }
    }
    
    // 生成索引文件
    generateIndexFile(indexEntries);
    
    console.log('✅ 索引生成完成');
}

/**
 * 生成索引文件
 */
function generateIndexFile(indexEntries) {
    let index = '# 团队记忆索引（自动生成）\n\n';
    index += '> 自动生成时间: ' + new Date().toISOString() + '\n\n';
    index += '> 检索策略: 关键词匹配\n\n';
    
    // 按分类组织
    const categories = {
        '技术相关': ['Canvas', 'Grid', '绝对定位', 'DOM', 'ES6', '类', '游戏循环', '碰撞检测', '粒子系统', 'requestAnimationFrame', '模块化', '代码组织', '文件分离', '架构设计'],
        '管理相关': ['团队协作', '职责边界', '工作流程', '启动会议', '编排者', '标准化流程'],
        '问题相关': ['UI对齐', '移动端', '响应式', '测试', '审查', '问题', '解决']
    };
    
    for (const [category, keywords] of Object.entries(categories)) {
        index += `## ${category}\n\n`;
        
        for (const keyword of keywords) {
            if (indexEntries[keyword]) {
                for (const entry of indexEntries[keyword]) {
                    index += generateIndexEntry(keyword, entry.file, entry.content) + '\n';
                }
            }
        }
        
        index += '\n';
    }
    
    // 添加未分类的关键词
    index += '## 其他\n\n';
    const categorizedKeywords = new Set(Object.values(categories).flat());
    for (const keyword of Object.keys(indexEntries)) {
        if (!categorizedKeywords.has(keyword)) {
            for (const entry of indexEntries[keyword]) {
                index += generateIndexEntry(keyword, entry.file, entry.content) + '\n';
            }
        }
    }
    
    fs.writeFileSync(INDEX_FILE, index);
}

// 执行扫描
scanAndGenerateIndex();

#!/usr/bin/env node

/**
 * 自动化记忆归档脚本
 * 检测记忆大小，自动归档超限记忆
 */

const fs = require('fs');
const path = require('path');

const TEAM_PATH = path.join(__dirname, '..');
const MEMORY_PATH = path.join(TEAM_PATH, 'memory');
const ARCHIVE_PATH = path.join(MEMORY_PATH, 'archive');
const MAX_SIZE = 500; // 字节

/**
 * 获取文件大小（字节）
 */
function getFileSize(filePath) {
    const stats = fs.statSync(filePath);
    return stats.size;
}

/**
 * 压缩记忆内容
 */
function compressMemory(content) {
    const lines = content.split('\n');
    const compressed = [];
    
    for (const line of lines) {
        if (line.trim() === '' || line.startsWith('#')) continue;
        if (line.length > 80) {
            // 压缩长行
            compressed.push(line.substring(0, 77) + '...');
        } else {
            compressed.push(line);
        }
    }
    
    return compressed.join('\n');
}

/**
 * 归档记忆
 */
function archiveMemory(filePath) {
    const content = fs.readFileSync(filePath, 'utf8');
    const size = getFileSize(filePath);
    
    if (size > MAX_SIZE) {
        console.log(`[归档] ${path.basename(filePath)} (${size}B > ${MAX_SIZE}B)`);
        
        // 创建归档目录
        const quarter = getCurrentQuarter();
        const archiveDir = path.join(ARCHIVE_PATH, quarter);
        if (!fs.existsSync(archiveDir)) {
            fs.mkdirSync(archiveDir, { recursive: true });
        }
        
        // 保存详细版本
        const timestamp = new Date().toISOString().split('T')[0];
        const baseName = path.basename(filePath, '.md');
        const archiveFile = path.join(archiveDir, `${timestamp}-${baseName}-detailed.md`);
        fs.writeFileSync(archiveFile, content);
        
        // 压缩并保存摘要版
        const compressed = compressMemory(content);
        fs.writeFileSync(filePath, compressed);
        
        console.log(`  → 已归档到: ${archiveFile}`);
        console.log(`  → 压缩后: ${getFileSize(filePath)}B`);
        
        return true;
    }
    
    return false;
}

/**
 * 获取当前季度
 */
function getCurrentQuarter() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const quarter = Math.ceil(month / 3);
    return `${year}-Q${quarter}`;
}

/**
 * 扫描并归档记忆
 */
function scanAndArchive() {
    console.log('📦 开始扫描记忆...');
    
    // 扫描成员记忆
    const membersPath = path.join(TEAM_PATH, 'members');
    if (fs.existsSync(membersPath)) {
        const members = fs.readdirSync(membersPath);
        for (const member of members) {
            const memoryFile = path.join(membersPath, member, 'memory.md');
            if (fs.existsSync(memoryFile)) {
                archiveMemory(memoryFile);
            }
        }
    }
    
    // 扫描团队记忆
    const memoryFiles = ['lessons.md', 'principles.md', 'preferences.md', 'evolution.md'];
    for (const file of memoryFiles) {
        const filePath = path.join(MEMORY_PATH, file);
        if (fs.existsSync(filePath)) {
            archiveMemory(filePath);
        }
    }
    
    console.log('✅ 扫描完成');
}

// 执行归档
scanAndArchive();

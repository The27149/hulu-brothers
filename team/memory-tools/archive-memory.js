#!/usr/bin/env node

/**
 * 自动化记忆归档脚本
 * 检测记忆大小，使用智能压缩算法归档超限记忆
 */

const fs = require('fs');
const path = require('path');
const { intelligentCompress } = require('./compressor');

const TEAMS_ROOT = path.join(__dirname, '..');
const TEAMS_DIR = path.join(TEAMS_ROOT, 'teams');
const MAX_SIZE = 500; // 字节

/**
 * 获取文件大小（字节）
 */
function getFileSize(filePath) {
    const stats = fs.statSync(filePath);
    return stats.size;
}

/**
 * 使用智能算法压缩记忆内容
 */
function compressMemory(content) {
    return intelligentCompress(content, 500);
}

/**
 * 归档记忆
 */
function archiveMemory(filePath, team = 'unknown') {
    const content = fs.readFileSync(filePath, 'utf8');
    const size = getFileSize(filePath);

    if (size > MAX_SIZE) {
        console.log(`[归档] ${team}/${path.basename(filePath)} (${size}B > ${MAX_SIZE}B)`);

        // 创建归档目录
        const quarter = getCurrentQuarter();
        const archiveDir = path.join(path.dirname(filePath), 'archive', quarter);
        if (!fs.existsSync(archiveDir)) {
            fs.mkdirSync(archiveDir, { recursive: true });
        }

        // 保存详细版本
        const timestamp = new Date().toISOString().split('T')[0];
        const baseName = path.basename(filePath, '.md');
        const archiveFile = path.join(archiveDir, `${timestamp}-${baseName}-detailed.md`);
        fs.writeFileSync(archiveFile, content);

        // 使用智能压缩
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
    let archivedCount = 0;

    if (!fs.existsSync(TEAMS_DIR)) {
        console.log('❌ 团队目录不存在');
        return;
    }

    const teams = fs.readdirSync(TEAMS_DIR);

    for (const team of teams) {
        const teamPath = path.join(TEAMS_DIR, team);
        if (!fs.statSync(teamPath).isDirectory()) continue;

        console.log(`  📁 扫描团队: ${team}`);

        // 扫描成员记忆
        const membersPath = path.join(teamPath, 'members');
        if (fs.existsSync(membersPath)) {
            const members = fs.readdirSync(membersPath);
            for (const member of members) {
                const memoryFile = path.join(membersPath, member, 'memory.md');
                if (fs.existsSync(memoryFile)) {
                    if (archiveMemory(memoryFile, team)) {
                        archivedCount++;
                    }
                }
            }
        }

        // 扫描团队记忆
        const memoryPath = path.join(teamPath, 'memory');
        const memoryFiles = ['lessons.md', 'principles.md', 'preferences.md', 'evolution.md'];
        for (const file of memoryFiles) {
            const filePath = path.join(memoryPath, file);
            if (fs.existsSync(filePath)) {
                if (archiveMemory(filePath, team)) {
                    archivedCount++;
                }
            }
        }
    }

    console.log(`✅ 扫描完成，归档 ${archivedCount} 个文件`);
}

// 执行归档
scanAndArchive();

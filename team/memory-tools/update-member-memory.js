#!/usr/bin/env node

/**
 * 成员记忆更新脚本
 * 帮助成员按照模板格式更新自己的记忆
 */

const fs = require('fs');
const path = require('path');

const TEAMS_ROOT = path.join(__dirname, '..');
const TEAMS_DIR = path.join(TEAMS_ROOT, 'teams');

/**
 * 验证记忆文件格式
 */
function validateMemoryFormat(content) {
    const requiredSections = [
        '#',
        '## 项目经验',
        '## 学到的知识',
        '## 个人偏好',
        '## 遇到的问题',
        '---',
        '记忆工具使用指南'
    ];

    for (const section of requiredSections) {
        if (!content.includes(section)) {
            return {
                valid: false,
                missing: section
            };
        }
    }

    return { valid: true };
}

/**
 * 更新单个成员记忆
 */
function updateMemberMemory(teamName, memberName, section, content) {
    const memoryPath = path.join(TEAMS_DIR, teamName, 'members', memberName, 'memory.md');

    if (!fs.existsSync(memoryPath)) {
        console.log(`❌ 记忆文件不存在: ${teamName}/${memberName}`);
        return false;
    }

    let memoryContent = fs.readFileSync(memoryPath, 'utf8');

    // 验证格式
    const validation = validateMemoryFormat(memoryContent);
    if (!validation.valid) {
        console.log(`⚠️  记忆格式不符合模板，缺少: ${validation.missing}`);
        console.log(`💡 请使用标准模板格式更新记忆`);
        return false;
    }

    // 查找章节位置
    const sectionPattern = new RegExp(`## ${section}`, 'g');
    const sectionMatch = sectionPattern.exec(memoryContent);

    if (!sectionMatch) {
        console.log(`❌ 未找到章节: ${section}`);
        return false;
    }

    const sectionStart = sectionMatch.index;
    const nextSectionPattern = /## /g;
    nextSectionPattern.lastIndex = sectionStart + 1;
    const nextSectionMatch = nextSectionPattern.exec(memoryContent);

    const sectionEnd = nextSectionMatch ? nextSectionMatch.index : memoryContent.length;

    // 更新章节内容
    const beforeSection = memoryContent.substring(0, sectionStart);
    const afterSection = memoryContent.substring(sectionEnd);

    const newContent = beforeSection + `## ${section}\n\n${content}\n\n` + afterSection;

    fs.writeFileSync(memoryPath, newContent);

    console.log(`✅ 已更新 ${teamName}/${memberName} 的 [${section}] 章节`);
    return true;
}

/**
 * 显示使用帮助
 */
function showHelp() {
    console.log(`
成员记忆更新工具

用法:
  node update-member-memory.js <团队名> <成员名> <章节> <内容>

参数:
  团队名:      团队名称 (如: software-dev, physics, create-helper)
  成员名:      成员名称 (如: xiaobai, einstein, xiaodi)
  章节:        要更新的章节 (如: 项目经验, 学到的知识, 个人偏好, 遇到的问题)
  内容:        要添加的内容 (Markdown格式)

示例:
  node update-member-memory.js software-dev xiaobai 项目经验 "- **2026-03-04 新项目**: 完成任务。教训：总结经验。"

注意事项:
  1. 章节名称必须准确匹配模板中的章节名称
  2. 内容应该使用Markdown格式
  3. 更新前会验证记忆文件是否符合模板格式
  4. 更新后会自动保留原有内容，在对应章节末尾添加新内容
`);
}

// 执行更新
const args = process.argv.slice(2);

if (args.length === 0 || args[0] === '--help' || args[0] === '-h') {
    showHelp();
    process.exit(0);
}

if (args.length < 4) {
    console.log('❌ 参数不足');
    showHelp();
    process.exit(1);
}

const [teamName, memberName, section, ...contentParts] = args;
const content = contentParts.join(' ');

console.log(`\n📝 更新成员记忆:`);
console.log(`   团队: ${teamName}`);
console.log(`   成员: ${memberName}`);
console.log(`   章节: ${section}`);
console.log(`   内容: ${content.substring(0, 50)}...`);

const success = updateMemberMemory(teamName, memberName, section, content);

if (success) {
    console.log('\n✅ 记忆更新成功！');
    console.log('💡 提示: 记得运行 `npm run index` 更新索引');
} else {
    console.log('\n❌ 记忆更新失败');
    process.exit(1);
}

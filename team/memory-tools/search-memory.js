#!/usr/bin/env node

/**
 * 语义检索脚本
 * 使用TF-IDF向量化实现语义相似度搜索
 */

const fs = require('fs');
const path = require('path');
const { TextVectorizer } = require('./vectorizer');

const TEAMS_ROOT = path.join(__dirname, '..');
const TEAMS_DIR = path.join(TEAMS_ROOT, 'teams');
const VECTOR_INDEX_FILE = path.join(__dirname, 'vector-index.json');

/**
 * 加载所有记忆文档
 */
function loadAllMemories() {
    const memories = [];

    if (fs.existsSync(TEAMS_DIR)) {
        const teams = fs.readdirSync(TEAMS_DIR);

        for (const team of teams) {
            const teamPath = path.join(TEAMS_DIR, team);
            if (!fs.statSync(teamPath).isDirectory()) continue;

            // 加载成员记忆
            const membersPath = path.join(teamPath, 'members');
            if (fs.existsSync(membersPath)) {
                const members = fs.readdirSync(membersPath);
                for (const member of members) {
                    const memoryFile = path.join(membersPath, member, 'memory.md');
                    if (fs.existsSync(memoryFile)) {
                        const content = fs.readFileSync(memoryFile, 'utf8');
                        memories.push({
                            team,
                            member,
                            type: 'member',
                            content,
                            file: `teams/${team}/members/${member}/memory.md`
                        });
                    }
                }
            }

            // 加载团队记忆
            const memoryPath = path.join(teamPath, 'memory');
            const memoryFiles = ['lessons.md', 'principles.md', 'preferences.md', 'evolution.md'];
            for (const file of memoryFiles) {
                const filePath = path.join(memoryPath, file);
                if (fs.existsSync(filePath)) {
                    const content = fs.readFileSync(filePath, 'utf8');
                    memories.push({
                        team,
                        type: 'team',
                        file: file,
                        content,
                        path: `teams/${team}/memory/${file}`
                    });
                }
            }
        }
    }

    return memories;
}

/**
 * 创建向量索引
 */
function createVectorIndex() {
    console.log('📊 创建向量索引...');

    const memories = loadAllMemories();
    const vectorizer = new TextVectorizer();

    // 添加文档
    memories.forEach(memory => {
        vectorizer.addDocument(memory.content);
    });

    // 训练向量化器
    vectorizer.train();

    // 保存索引
    const indexData = {
        documents: memories.map(m => ({
            team: m.team,
            member: m.member,
            type: m.type,
            file: m.file,
            path: m.path,
            content: m.content
        })),
        vocabulary: Array.from(vectorizer.vocabulary.entries()),
        vectors: vectorizer.documentVectors.map(vec => Array.from(vec.entries())),
        metadata: {
            vocabSize: vectorizer.getVocabularySize(),
            docCount: vectorizer.getDocumentCount(),
            createdAt: new Date().toISOString()
        }
    };

    fs.writeFileSync(VECTOR_INDEX_FILE, JSON.stringify(indexData, null, 2));

    console.log(`✅ 索引创建完成:`);
    console.log(`   词汇表大小: ${vectorizer.getVocabularySize()}`);
    console.log(`   文档数量: ${vectorizer.getDocumentCount()}`);
}

/**
 * 加载向量索引
 */
function loadVectorIndex() {
    if (!fs.existsSync(VECTOR_INDEX_FILE)) {
        console.log('❌ 向量索引不存在，请先运行 `npm run index`');
        return null;
    }

    const indexData = JSON.parse(fs.readFileSync(VECTOR_INDEX_FILE, 'utf8'));

    // 重建向量器和词汇表
    const vectorizer = new TextVectorizer();
    indexData.documents.forEach(doc => {
        vectorizer.addDocument(doc.content);
    });

    vectorizer.vocabulary = new Map(indexData.vocabulary);
    vectorizer.train();

    return {
        vectorizer,
        documents: indexData.documents,
        metadata: indexData.metadata
    };
}

/**
 * 语义搜索
 */
function semanticSearch(query, topK = 5) {
    console.log(`\n🔍 语义搜索: "${query}"`);
    console.log('=' .repeat(60));

    const index = loadVectorIndex();
    if (!index) return;

    const results = index.vectorizer.search(query, topK);

    if (results.length === 0) {
        console.log('❌ 未找到相关记忆');
        return;
    }

    results.forEach((result, idx) => {
        const doc = index.documents[result.index];
        const similarity = (result.similarity * 100).toFixed(1);

        console.log(`\n${idx + 1}. 相似度: ${similarity}%`);
        console.log(`   📄 ${doc.team}/${doc.member || doc.type}`);
        console.log(`   📂 ${doc.path || doc.file}`);

        // 显示相关内容片段
        const lines = doc.content.split('\n').filter(line => line.trim());
        const relevantLines = lines.slice(0, 3);
        if (relevantLines.length > 0) {
            console.log(`   📝 相关内容:`);
            relevantLines.forEach(line => {
                if (line.length > 60) {
                    console.log(`      ${line.substring(0, 57)}...`);
                } else {
                    console.log(`      ${line}`);
                }
            });
        }
    });

    console.log('\n' + '='.repeat(60));
}

// 执行搜索
const args = process.argv.slice(2);
const command = args[0];

if (command === '--build' || command === '-b') {
    createVectorIndex();
} else if (command === '--help' || command === '-h') {
    console.log(`
语义检索工具

用法:
  node search-memory.js <搜索词>          # 执行语义搜索
  node search-memory.js --build          # 重建向量索引
  node search-memory.js --help           # 显示帮助

示例:
  node search-memory.js "UI对齐问题"
  node search-memory.js "团队协作"
  node search-memory.js --build
`);
} else {
    const query = args.join(' ');
    if (!query) {
        console.log('❌ 请提供搜索词');
        console.log('用法: node search-memory.js <搜索词>');
        process.exit(1);
    }
    semanticSearch(query);
}
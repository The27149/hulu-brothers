#!/usr/bin/env node

/**
 * 文本向量化模块
 * 使用TF-IDF算法实现文本向量化，用于语义检索
 */

/**
 * 分词器 - 中文分词
 */
function tokenize(text) {
    // 移除标点符号和特殊字符
    const cleanText = text.replace(/[^\u4e00-\u9fa5a-zA-Z0-9\s]/g, ' ');
    // 按空格、换行、中英文标点分词
    const tokens = cleanText.split(/[\s\u4e00-\u9fa5]+/);
    // 过滤空词和短词
    return tokens.filter(token => token.length > 1);
}

/**
 * 构建词频字典
 */
function buildVocabulary(documents) {
    const vocabulary = new Map();

    documents.forEach(doc => {
        const tokens = tokenize(doc);
        const uniqueTokens = new Set(tokens);
        uniqueTokens.forEach(token => {
            vocabulary.set(token, (vocabulary.get(token) || 0) + 1);
        });
    });

    return vocabulary;
}

/**
 * 计算词频 (TF)
 */
function calculateTermFrequency(tokens, term) {
    const termCount = tokens.filter(t => t === term).length;
    return termCount / tokens.length;
}

/**
 * 计算逆文档频率 (IDF)
 */
function calculateInverseDocumentFrequency(term, documents, vocabulary) {
    const documentCount = documents.length;
    const termDocumentCount = vocabulary.get(term) || 0;

    if (termDocumentCount === 0) return 0;

    return Math.log(documentCount / (1 + termDocumentCount));
}

/**
 * 计算TF-IDF向量
 */
function calculateTFIDF(document, vocabulary, documents) {
    const tokens = tokenize(document);
    const vector = new Map();

    vocabulary.forEach((_, term) => {
        const tf = calculateTermFrequency(tokens, term);
        const idf = calculateInverseDocumentFrequency(term, documents, vocabulary);
        const tfidf = tf * idf;

        if (tfidf > 0) {
            vector.set(term, tfidf);
        }
    });

    return vector;
}

/**
 * 计算余弦相似度
 */
function calculateCosineSimilarity(vec1, vec2) {
    let dotProduct = 0;
    let norm1 = 0;
    let norm2 = 0;

    const allTerms = new Set([...vec1.keys(), ...vec2.keys()]);

    allTerms.forEach(term => {
        const v1 = vec1.get(term) || 0;
        const v2 = vec2.get(term) || 0;

        dotProduct += v1 * v2;
        norm1 += v1 * v1;
        norm2 += v2 * v2;
    });

    if (norm1 === 0 || norm2 === 0) return 0;

    return dotProduct / (Math.sqrt(norm1) * Math.sqrt(norm2));
}

/**
 * 文本向量化器
 */
class TextVectorizer {
    constructor() {
        this.vocabulary = new Map();
        this.documents = [];
        this.documentVectors = [];
    }

    /**
     * 添加文档
     */
    addDocument(document) {
        this.documents.push(document);
    }

    /**
     * 训练向量化器
     */
    train() {
        this.vocabulary = buildVocabulary(this.documents);
        this.documentVectors = this.documents.map(doc =>
            calculateTFIDF(doc, this.vocabulary, this.documents)
        );
    }

    /**
     * 向量化新文档
     */
    vectorize(document) {
        return calculateTFIDF(document, this.vocabulary, this.documents);
    }

    /**
     * 搜索最相似的文档
     */
    search(query, topK = 5) {
        const queryVector = this.vectorize(query);
        const results = [];

        this.documentVectors.forEach((docVector, index) => {
            const similarity = calculateCosineSimilarity(queryVector, docVector);
            results.push({
                index,
                similarity,
                document: this.documents[index]
            });
        });

        // 按相似度排序
        results.sort((a, b) => b.similarity - a.similarity);

        // 返回前K个结果
        return results.slice(0, topK);
    }

    /**
     * 获取词汇表大小
     */
    getVocabularySize() {
        return this.vocabulary.size;
    }

    /**
     * 获取文档数量
     */
    getDocumentCount() {
        return this.documents.length;
    }
}

module.exports = {
    TextVectorizer,
    tokenize,
    calculateTFIDF,
    calculateCosineSimilarity
};
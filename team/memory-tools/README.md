# 通用记忆管理系统

> 所有团队共用的一套记忆管理策略和工具

## 工具列表

### 1. 自动归档工具
- **文件**: `archive-memory.js`
- **功能**: 检测记忆大小，自动归档超限记忆
- **用法**: `node teams/memory-tools/archive-memory.js`

### 2. 自动索引工具
- **文件**: `update-index.js`
- **功能**: 扫描所有记忆文件，自动生成索引
- **用法**: `node teams/memory-tools/update-index.js`

### 3. 智能检索工具
- **文件**: `search-memory.js`
- **功能**: 根据关键词和语义相似度检索记忆
- **用法**: `node teams/memory-tools/search-memory.js "关键词"`

### 4. 分层加载工具
- **文件**: `load-memory.js`
- **功能**: 根据层级智能加载记忆
- **用法**: `node teams/memory-tools/load-memory.js <1-3> [查询词]`

## 使用方法

### 维护某个团队的记忆

```bash
# 进入团队目录
cd teams/software-dev

# 更新索引
node ../memory-tools/update-index.js

# 归档超限记忆
node ../memory-tools/archive-memory.js

# 检索记忆
node ../memory-tools/search-memory.js "关键词"

# 分层加载测试
node ../memory-tools/update-index.js
```

### 维护其他团队

```bash
# 物理团队
cd teams/physics
node ../memory-tools/update-index.js
node ../memory-tools/archive-memory.js

# 创建助手团队
cd teams/create-helper
node ../memory-tools/update-index.js
node ../memory-tools/archive-memory.js
```

## 记忆优化策略

### 压缩格式
- **成员记忆**: 使用通用模板格式
- **团队记忆**: 使用压缩格式
- **归档记忆**: 保留详细版本

### 分层加载
- **层级1**: 必需记忆（~125 tokens）
- **层级2**: 团队核心（~200 tokens）
- **### 层级3**: 智能检索（~250 tokens）
- **层级4**: 归档记忆（按需）

### Token预算
- **单次对话**: < 2300 tokens
- **层级1**: ~125 tokens
- **层级2**: ~200 tokens
- **层级3**: ~250 tokens
- **用户输入**: ~75 tokens
- **模型输出**: ~150 tokens

## 维护流程

### 日常维护
1. 添加新记忆后：更新索引
2. 记忆变大时：自动归档
3. 查找记忆时：智能检索

### 定期维护
1. 每月：检查归档状态
2. 每季度：总结归档内容
3. 每年：清理旧归档

---

**创建时间**: 2026-03-04
**维护者**: 小弟 (xiaodi)
**适用范围**: 所有团队
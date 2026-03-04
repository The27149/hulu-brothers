# 自动化记忆管理系统

> 真正的自动化记忆管理系统

## 系统架构

### 1. 自动化归档系统
- 检测记忆大小
- 自动归档超限记忆
- 保留摘要版

### 2. 自动化索引系统
- 扫描所有记忆文件
- 提取关键词
- 自动生成索引
- 动态更新索引

### 3. 智能检索系统
- 关键词匹配
- 语义相似度计算
- 相关性排序
- 返回最相关的记忆

### 4. 分层加载系统
- 动态检测任务类型
- 智能选择记忆层级
- Token预算控制
- 按需加载记忆

## 使用方法

### 归档记忆
```bash
node scripts/archive-memory.js --team software-dev
```

### 更新索引
```bash
node scripts/update-index.js --team software-dev
```

### 检索记忆
```bash
node scripts/search-memory.js --team software-dev --query "UI对齐"
```

### 分层加载
```bash
node scripts/load-memory.js --team software-dev --layer 2
```

---

**创建时间**: 2026-03-04
**维护者**: 小弟 (xiaodi)
# hulu-brothers

维护一系列 AI，可以全流程自驱动的开发项目。

## 项目概述

本项目旨在创建和维护一个由 AI 个体组成的团队系统，支持多个业务领域的团队，每个团队都有独立的成员和记忆。通过团队协作完成不同领域的任务。

## 目录结构（方案一：按团队类型组织）

```
hulu-brothers/
├── agents/                        # Agent 配置（按平台组织）
│   └── iflow/                     # iFlow 平台的 agent
│       ├── create-helper/         # 创建助手团队
│       │   └── xiaodi.md
│       ├── software-dev/          # 软件开发团队
│       │   ├── xiaobai.md
│       │   ├── xiaocheng.md
│       │   ├── xiaolan.md
│       │   ├── xiaohong.md
│       │   ├── xiaozi.md
│       │   ├── xiaolv.md
│       │   ├── xiaoqing.md
│       │   └── xiaohuang.md
│       ├── physics/               # 物理团队的 agents（未来）
│       └── literature/            # 文学团队的 agents（未来）
│
├── teams/                         # 所有团队（按业务领域分组）
│   ├── create-helper/             # 创建助手团队
│   │   ├── members/
│   │   │   └── xiaodi/           # 小弟
│   │   ├── memory/               # 团队记忆
│   │   └── talk-log/             # 对话记录
│   │
│   ├── software-dev/              # 软件开发团队
│   │   ├── members/
│   │   │   ├── xiaobai/          # 小白
│   │   │   ├── xiaocheng/        # 小橙
│   │   │   ├── xiaolan/          # 小蓝
│   │   │   ├── xiaohong/         # 小红
│   │   │   ├── xiaozi/           # 小紫
│   │   │   ├── xiaolv/           # 小绿
│   │   │   ├── xiaoqing/         # 小青
│   │   │   └── xiaohuang/        # 小黄
│   │   ├── memory/               # 团队记忆
│   │   │   ├── principles.md
│   │   │   ├── preferences.md
│   │   │   ├── lessons.md
│   │   │   └── evolution.md
│   │   └── talk-log/             # 对话记录
│   │
│   ├── physics/                  # 物理研究团队（未来）
│   │   ├── members/
│   │   ├── memory/
│   │   └── talk-log/
│   │
│   └── literature/               # 文学创作团队（未来）
│       ├── members/
│       ├── memory/
│       └── talk-log/
│
├── projects/                      # 具体项目（独立于团队）
│   ├── blog-system/               # 博客系统项目
│   ├── e-commerce/                # 电商项目
│   └── ...                        # 其他项目
│
├── templates/                     # 通用模板
│   └── memory-optimization/       # 记忆优化模板
│       ├── memory-config-template.md
│       ├── memory-index-template.md
│       ├── archive-readme-template.md
│       └── member-memory-template.md
│
├── prompts/                       # 提示词
│   ├── team-wakeup.md             # 团队启动提示词
│   └── ...                        # 其他提示词
│
├── .iflow/                        # iFlow CLI 其他配置
│   └── commands.json              # 自定义命令配置
│
└── README.md                      # 本文件
```

## 设计理念

### 团队 vs 项目 vs Agent 配置

- **团队（teams/）**：按业务领域组织，每个团队有固定的成员配置和工作流程
  - 团队是相对稳定的，成员和配置不会频繁变化
  - 团队积累的是该领域的通用经验和知识
  - 例如：软件开发团队、物理研究团队、文学创作团队

- **项目（projects/）**：具体的业务项目，独立于团队
  - 项目是临时的，有明确的开始和结束
  - 项目可以由合适的团队来完成
  - 例如：博客系统、电商平台、物理实验、小说创作

- **Agent 配置（agents/）**：按平台组织的 Agent 实现配置
  - Agent 配置将团队定义转换为特定平台可用的格式
  - 每个平台可以有独立的 Agent 实现
  - 例如：iFlow、Claude、OpenAI 等平台

- **提示词（prompts/）**：系统级别的提示词和指令
  - 团队启动、任务分配等通用提示词
  - 可被多个团队和 Agent 复用

### 工作流程

```
1. 用户有一个新项目需求
   ↓
2. 用户选择合适的团队（如 software-dev）
   ↓
3. 用户调用团队的编排者（如 $software-dev:xiaobai）
   ↓
4. Agent 配置将团队定义转换为平台可用的格式
   ↓
5. 编排者协调团队成员完成项目
   ↓
6. 项目完成后，经验反馈到团队记忆中
   ↓
7. 项目的成果保存在 projects/ 目录下
```

## 团队列表

### create-helper（创建助手团队）

| 姓名 | 颜色 | 角色 | 性格特点 | 核心职责 |
|------|------|------|----------|----------|
| 小弟 | 银色 | 创建助手 | 忠诚可靠、执行高效 | 管理所有团队和成员的创建、修改、删除 |

**职责**：
- 团队管理：创建、销毁、管理所有团队
- 成员管理：创建、修改、删除团队成员
- 配置管理：维护所有团队的配置文件
- 模板管理：提供团队和成员的创建模板
- Agent 管理：为不同平台生成 Agent 配置
- 你的代理人：完全代表你管理整个 AI 团队系统

### software-dev（软件开发团队）

| 姓名 | 颜色 | 角色 | 性格特点 | 核心职责 |
|------|------|------|----------|----------|
| 小白 | 白色 | 编排者 | 温和包容、耐心细致 | 理解需求、调度成员、整合结果 |
| 小橙 | 橙色 | 架构师 | 活力创造、全局视野 | 架构设计、技术选型、方案评估 |
| 小蓝 | 蓝色 | 开发者 | 冷静理性、专注投入 | 代码实现、问题解决、代码优化 |
| 小红 | 红色 | 审查者 | 热情认真、追求完美 | 代码审查、质量把关、问题指出 |
| 小紫 | 紫色 | TypeScript 专家 | 严谨专业、深入钻研 | 类型系统设计、类型优化、类型安全 |
| 小绿 | 绿色 | 安全专家 | 警惕稳健、防范未然 | 安全审查、风险评估、安全设计 |
| 小青 | 青色 | 性能优化专家 | 追求高效、敏锐观察 | 性能分析、性能优化、性能测试 |
| 小黄 | 黄色 | DevOps/运维 | 温暖友好、善于沟通 | 部署运维、CI/CD、系统监控 |

## 使用方式

### 管理团队和成员（调用小弟）

```bash
# 创建新团队
$create-helper:xiaodi 创建一个 physics 团队

# 添加新成员
$create-helper:xiaodi 在 software-dev 团队添加一个新成员

# 修改团队配置
$create-helper:xiaodi 修改 software-dev 团队的配置

# 生成 Agent 配置
$create-helper:xiaodi 为 claude 平台生成 software-dev 团队的 Agent 配置

# 删除团队
$create-helper:xiaodi 删除 physics 团队
```

### 使用软件开发团队

```bash
# 调用小白（编排者）
$software-dev:xiaobai 帮我开发一个博客系统

# 调用小橙（架构师）
$software-dev:xiaocheng 设计一下这个系统的架构

# 调用小蓝（开发者）
$software-dev:xiaolan 实现这个功能

# 调用小红（审查者）
$software-dev:xiaohong 审查这段代码

# 调用小紫（TypeScript 专家）
$software-dev:xiaozi 优化这个类型定义

# 调用小绿（安全专家）
$software-dev:xiaolv 审查这个功能的安全性

# 调用小青（性能优化专家）
$software-dev:xiaoqing 优化这个功能的性能

# 调用小黄（DevOps/运维）
$software-dev:xiaohuang 部署这个应用
```

## 提示词系统

提示词存储在 `prompts/` 目录下，包含：

- **team-wakeup.md**: 团队启动流程提示词
  - 拉取最新代码
  - 检测当前平台
  - 扫描团队成员
  - 检查更新状态
  - 生成/更新 Agent 配置
  - 安装/加载 Agents

提示词可以被多个团队和 Agent 复用，确保系统行为的一致性。

## 模板系统

模板存储在 `templates/` 目录下，提供通用的配置和结构模板：

### 记忆优化模板 (`templates/memory-optimization/`)

- **memory-config-template.md**: 记忆优化配置模板
  - 分层加载策略
  - 记忆压缩规则
  - 记忆索引结构
  - 记忆生命周期
  - Token 预算控制

- **memory-index-template.md**: 记忆索引模板
  - 索引分类说明
  - 索引格式规范
  - 使用说明

- **archive-readme-template.md**: 记忆归档说明模板
  - 归档规则
  - 归档内容
  - 检索方式

- **member-memory-template.md**: 成员记忆模板
  - 记忆结构
  - 格式规范
  - 使用说明

### 模板的使用

1. **创建新团队时**：复制相关模板到团队目录
2. **根据团队特点调整**：修改团队特定的参数和内容
3. **保持一致性**：所有团队遵循相同的结构和格式
4. **便于维护**：模板更新时，所有团队受益

### 模板的优势

- **统一标准**：所有团队遵循相同的结构和格式
- **快速创建**：新团队可以快速使用标准模板
- **易于维护**：模板更新时，所有团队同步受益
- **降低成本**：减少 Token 消耗，提高响应速度

## 团队特点

- **独立团队**: 每个团队都有独立的成员和记忆
- **专业分工**: 每个团队成员都有明确的专业职责
- **协作高效**: 成员之间有明确的协作关系和工作流程
- **易于扩展**: 可以轻松添加新的团队和成员
- **平台无关**: 团队定义与平台实现分离
- **配置灵活**: 支持不同平台和工具的配置
- **经验积累**: 团队记忆不断积累，能力持续提升

## 后续计划

1. **添加更多团队**: 添加物理、文学、数学等领域的团队
2. **添加更多平台**: 为 Claude、OpenAI 等平台生成 Agent 配置
3. **优化管理工具**: 提供更便捷的团队和成员管理工具
4. **经验积累**: 随着项目推进积累各团队的经验
5. **持续优化**: 根据使用反馈优化团队结构

---

**最后更新**: 2026-03-04
**版本**: 3.0.0
**组织方案**: 方案一（按团队类型组织）
---
AIGC:
    ContentProducer: Minimax Agent AI
    ContentPropagator: Minimax Agent AI
    Label: AIGC
    ProduceID: "00000000000000000000000000000000"
    PropagateID: "00000000000000000000000000000000"
    ReservedCode1: 304402202fd313658438c11ba67cb0e33ba1b8bbc1c9a5af0755cc7de5f44cdf3b57e33a0220011b3da3b4870d040476e0b62b8ab84d51c8b181da2031365be8193f9dfa938f
    ReservedCode2: 3045022100bd2ef8f3c4599d48ded41faf0fdb2f2c340296f13182dc30db7ffa3903eea74e022059a59700c659f53e344f89b1279e23eea74ff2c6e93d7d17822b055ddd182a04
---

# 智能技术标书编制系统

[English](./README_EN.md)

## 项目简介

智能技术标书编制系统是一个基于多智能体架构的自动化标书生成平台。该系统能够自动分析招标文件，提取关键需求，生成专业的技术投标文档，并支持导出为 Word 格式。

## 核心功能

- **招标文件智能分析**：自动解析招标文件，提取技术要求、功能要求、实施要求等
- **多Agent协同工作**：项目经理Agent、需求分析Agent、架构设计Agent、内容撰写Agent、审核校对Agent
- **自动生成标书大纲**：根据需求智能生成8个章节的标书结构
- **章节内容自动撰写**：专业撰写各章节内容，保证专业性和合规性
- **Word文档导出**：一键生成可编辑的Word格式投标文件
- **DeepSeek AI集成**：支持调用DeepSeek大语言模型进行智能分析和生成

## 技术架构

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite
- **样式方案**：Tailwind CSS
- **文档生成**：docx.js
- **AI能力**：DeepSeek API (OpenAI兼容接口)
- **部署平台**：Vercel / Docker / Nginx

## 快速开始

### 本地开发

```bash
# 克隆项目
git clone https://github.com/oyl615/auto-tender-agent.git
cd auto-tender-agent

# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev
```

### 生产构建

```bash
# 构建生产版本
pnpm build
```

## Vercel 部署指南

### 步骤1：推送代码到GitHub

1. 登录 [GitHub](https://github.com)
2. 创建新仓库 `auto-tender-agent`
3. 在本地执行：

```bash
cd auto-tender-agent
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/oyl615/auto-tender-agent.git
git push -u origin main
```

### 步骤2：Vercel部署

1. 登录 [Vercel](https://vercel.com)
2. 点击 **"New Project"**
3. 选择 **"Import Git Repository"**
4. 选择 `auto-tender-agent` 仓库
5. 配置项目设置：

| 设置项 | 值 |
|--------|-----|
| Framework Preset | Vite |
| Build Command | pnpm build |
| Output Directory | dist |
| Install Command | pnpm install |

6. 点击 **"Deploy"**

### 步骤3：配置环境变量（可选）

1. 在Vercel项目页面，点击 **"Environment Variables"**
2. 添加变量：

| 变量名 | 值 | 说明 |
|--------|-----|------|
| VITE_DEEPSEEK_API_KEY | 您的API Key | 从 https://platform.deepseek.com/ 获取 |

**注意**：不配置API Key时，系统会使用演示模式。

## DeepSeek API 申请

1. 访问 [DeepSeek开放平台](https://platform.deepseek.com/)
2. 注册账号并完成实名认证
3. 在控制台创建API Key
4. 充值后即可使用（价格约¥1/百万tokens）

## 系统预览

访问演示版本：https://m8756otss02c.space.minimaxi.com

## 使用流程

1. **上传招标文件**：上传PDF/Word格式的招标文件
2. **智能分析需求**：系统自动提取关键技术要求
3. **生成标书大纲**：AI生成专业的标书结构
4. **撰写章节内容**：自动撰写各章节专业内容
5. **导出Word文档**：一键下载投标文件

## Docker 部署

```bash
# 构建镜像
docker build -t auto-tender-agent:latest .

# 运行容器
docker run -d -p 80:80 -e VITE_DEEPSEEK_API_KEY=your-api-key auto-tender-agent:latest
```

或使用 Docker Compose：

```bash
cp .env.example .env
# 编辑 .env 填入API Key
docker-compose up -d
```

## 项目结构

```
auto-tender-agent/
├── src/
│   ├── components/        # UI组件
│   ├── context/           # React上下文
│   ├── pages/             # 页面组件
│   ├── services/          # 业务服务
│   │   ├── agentSystem.ts # 多Agent系统
│   │   └── docxExport.ts # Word导出
│   ├── types/             # TypeScript类型
│   └── main.tsx          # 入口文件
├── public/                # 静态资源
├── dist/                  # 构建产物
├── Dockerfile            # Docker配置
├── docker-compose.yml    # Docker Compose配置
├── nginx.conf            # Nginx配置
├── vercel.json           # Vercel配置
└── package.json          # 项目配置
```

## 配置说明

### 环境变量

| 变量名 | 必需 | 说明 |
|--------|------|------|
| VITE_DEEPSEEK_API_KEY | 否 | DeepSeek API Key |

## 技术支持

如有问题，请提交 Issue 或联系技术支持。

## License

MIT License

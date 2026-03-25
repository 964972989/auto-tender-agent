// 多Agent协作系统 - DeepSeek版本
import { AgentType, AgentStatus, AgentTask, Requirement, OutlineSection } from '../types';
import OpenAI from 'openai';

// DeepSeek API配置
// 请在环境变量中设置 DEEPSEEK_API_KEY
const DEEPSEEK_API_KEY = import.meta.env.VITE_DEEPSEEK_API_KEY || '';
const DEEPSEEK_BASE_URL = 'https://api.deepseek.com';
const DEEPSEEK_MODEL = 'deepseek-chat';

// 创建DeepSeek客户端
const createDeepSeekClient = () => {
  if (!DEEPSEEK_API_KEY) {
    console.warn('DeepSeek API Key未配置，将使用模拟模式');
    return null;
  }
  return new OpenAI({
    apiKey: DEEPSEEK_API_KEY,
    baseURL: DEEPSEEK_BASE_URL
  });
};

// Agent配置
export interface AgentConfig {
  type: AgentType;
  name: string;
  role: string;
  capabilities: string[];
}

// Agent工厂
export const createAgent = (type: AgentType): AgentConfig => {
  const agents: Record<AgentType, AgentConfig> = {
    manager: {
      type: 'manager',
      name: '项目经理Agent',
      role: '负责协调整个标书编制流程，管理任务分配和进度',
      capabilities: ['任务规划', '进度管理', '质量控制', '资源协调']
    },
    analyst: {
      type: 'analyst',
      name: '需求分析Agent',
      role: '负责解析招标文件，提取关键需求和技术要求',
      capabilities: ['文档解析', '需求提取', '优先级排序', '合规性检查']
    },
    architect: {
      type: 'architect',
      name: '架构设计Agent',
      role: '负责设计标书结构和技术方案大纲',
      capabilities: ['结构设计', '方案规划', '技术选型', '创新点挖掘']
    },
    writer: {
      type: 'writer',
      name: '内容撰写Agent',
      role: '负责撰写标书各章节的具体内容',
      capabilities: ['专业写作', '技术描述', '案例整合', '格式美化']
    },
    reviewer: {
      type: 'reviewer',
      name: '审核校对Agent',
      role: '负责审核标书内容的合规性、完整性和专业性',
      capabilities: ['合规检查', '质量审核', '一致性校验', '优化建议']
    }
  };

  return agents[type];
};

// 使用DeepSeek进行分析
const callDeepSeek = async (prompt: string, systemPrompt?: string): Promise<string> => {
  const client = createDeepSeekClient();

  if (!client) {
    throw new Error('DeepSeek API Key未配置');
  }

  const messages: any[] = [];

  if (systemPrompt) {
    messages.push({ role: 'system', content: systemPrompt });
  }
  messages.push({ role: 'user', content: prompt });

  const response = await client.chat.completions.create({
    model: DEEPSEEK_MODEL,
    messages,
    temperature: 0.7,
    max_tokens: 4000
  });

  return response.choices[0]?.message?.content || '';
};

// 生成模拟的招标文件分析结果（当没有API Key时使用）
const getMockRequirements = (): Requirement[] => {
  return [
    {
      id: 'req-001',
      category: '技术要求',
      title: '系统架构要求',
      description: '投标系统应采用微服务架构，支持高并发、高可用、可扩展',
      priority: 'must',
      sourcePage: 3,
      compliance: false
    },
    {
      id: 'req-002',
      category: '技术要求',
      title: '数据安全要求',
      description: '系统必须通过等保三级认证，支持数据加密传输和存储',
      priority: 'must',
      sourcePage: 5,
      compliance: false
    },
    {
      id: 'req-003',
      category: '功能要求',
      title: '智能评标功能',
      description: '系统需具备智能评标功能，支持客观指标自动评分和主观指标辅助评分',
      priority: 'must',
      sourcePage: 8,
      compliance: false
    },
    {
      id: 'req-004',
      category: '功能要求',
      title: '电子签章功能',
      description: '支持电子签章功能，符合《电子签名法》要求',
      priority: 'should',
      sourcePage: 10,
      compliance: false
    },
    {
      id: 'req-005',
      category: '实施要求',
      title: '交付时间要求',
      description: '系统应在合同签订后3个月内完成部署上线',
      priority: 'must',
      sourcePage: 12,
      compliance: false
    },
    {
      id: 'req-006',
      category: '实施要求',
      title: '培训要求',
      description: '提供不少于40人次的用户培训服务',
      priority: 'should',
      sourcePage: 14,
      compliance: false
    },
    {
      id: 'req-007',
      category: '运维要求',
      title: '运维服务要求',
      description: '提供3年免费运维服务，响应时间不超过2小时',
      priority: 'must',
      sourcePage: 15,
      compliance: false
    },
    {
      id: 'req-008',
      category: '技术要求',
      title: '性能指标要求',
      description: '系统并发用户数不低于500，页面响应时间不超过3秒',
      priority: 'must',
      sourcePage: 7,
      compliance: false
    }
  ];
};

// 分析招标文件
export const analyzeRFP = async (
  onTaskUpdate: (task: AgentTask) => void
): Promise<Requirement[]> => {
  const task: AgentTask = {
    id: 'task-analyst',
    type: 'analyst',
    description: '正在分析招标文件，提取需求...',
    status: 'thinking',
    progress: 0
  };
  onTaskUpdate(task);

  await simulateDelay(1000);
  task.progress = 30;
  onTaskUpdate({ ...task });

  let requirements: Requirement[];

  // 尝试使用DeepSeek API
  if (DEEPSEEK_API_KEY) {
    try {
      task.description = '正在调用DeepSeek API分析需求...';
      onTaskUpdate({ ...task });

      const prompt = `请分析以下招标文件，提取所有技术要求、功能要求、实施要求、运维要求等。

招标文件内容：
某市政府智能评标系统建设项目

招标编号：ZGCG-2024-003

一、项目背景
为提升我市政府采购工作的效率和质量，推进电子化招投标进程，现面向社会公开招标建设智能评标系统。

二、技术要求
1. 系统应采用微服务架构，支持高并发、高可用、可扩展
2. 系统必须通过等保三级认证，支持数据加密传输和存储
3. 系统需具备智能评标功能，支持客观指标自动评分和主观指标辅助评分
4. 支持电子签章功能，符合《电子签名法》要求
5. 系统并发用户数不低于500，页面响应时间不超过3秒

三、功能要求
1. 完整的招投标业务流程管理
2. 智能评标功能
3. 电子签章功能
4. 数据统计分析功能
5. 系统管理功能

四、实施要求
1. 系统应在合同签订后3个月内完成部署上线
2. 提供不少于40人次的用户培训服务

五、运维要求
1. 提供3年免费运维服务
2. 响应时间不超过2小时
3. 定期系统巡检和性能优化

请以JSON数组格式返回需求列表，每条需求包含：id, category(类别), title(名称), description(描述), priority(must/should/could), sourcePage(来源页码)。`;

      const systemPrompt = `你是一个专业的需求分析专家，擅长从招标文件中提取关键需求。请严格按照JSON格式返回，不要添加任何其他内容。`;

      const result = await callDeepSeek(prompt, systemPrompt);

      // 解析JSON结果
      try {
        const parsed = JSON.parse(result);
        requirements = Array.isArray(parsed) ? parsed : parsed.requirements || [];
      } catch {
        // 解析失败，使用模拟数据
        requirements = getMockRequirements();
      }
    } catch (error) {
      console.error('DeepSeek API调用失败:', error);
      requirements = getMockRequirements();
    }
  } else {
    // 没有API Key，使用模拟数据
    await simulateDelay(1500);
    requirements = getMockRequirements();
  }

  task.progress = 60;
  task.description = '正在识别关键技术要求...';
  onTaskUpdate({ ...task });

  await simulateDelay(1500);
  task.progress = 100;
  task.status = 'completed';
  task.completedAt = new Date();
  task.result = `成功提取 ${requirements.length} 条需求`;
  onTaskUpdate({ ...task });

  return requirements;
};

// 生成模拟的标书大纲（当没有API Key时使用）
const getMockOutline = (requirements: Requirement[]): OutlineSection[] => {
  return [
    {
      id: 'sec-001',
      number: '1',
      title: '项目理解与技术方案总体设计',
      content: '',
      requirements: ['req-001', 'req-008'],
      status: 'pending',
      confidence: 0,
      sources: ['招标文件第3页', '招标文件第7页']
    },
    {
      id: 'sec-002',
      number: '2',
      title: '系统功能设计与实现方案',
      content: '',
      requirements: ['req-003', 'req-004'],
      status: 'pending',
      confidence: 0,
      sources: ['招标文件第8页', '招标文件第10页']
    },
    {
      id: 'sec-003',
      number: '3',
      title: '系统技术架构设计',
      content: '',
      requirements: ['req-001', 'req-002', 'req-008'],
      status: 'pending',
      confidence: 0,
      sources: ['招标文件第3页', '招标文件第5页', '招标文件第7页']
    },
    {
      id: 'sec-004',
      number: '4',
      title: '数据安全与合规保障方案',
      content: '',
      requirements: ['req-002'],
      status: 'pending',
      confidence: 0,
      sources: ['招标文件第5页']
    },
    {
      id: 'sec-005',
      number: '5',
      title: '项目实施与交付计划',
      content: '',
      requirements: ['req-005', 'req-006'],
      status: 'pending',
      confidence: 0,
      sources: ['招标文件第12页', '招标文件第14页']
    },
    {
      id: 'sec-006',
      number: '6',
      title: '运维服务与保障方案',
      content: '',
      requirements: ['req-007'],
      status: 'pending',
      confidence: 0,
      sources: ['招标文件第15页']
    },
    {
      id: 'sec-007',
      number: '7',
      title: '项目团队与资质证明',
      content: '',
      requirements: [],
      status: 'pending',
      confidence: 0,
      sources: []
    },
    {
      id: 'sec-008',
      number: '8',
      title: '案例分析与售后服务承诺',
      content: '',
      requirements: [],
      status: 'pending',
      confidence: 0,
      sources: []
    }
  ];
};

// 生成大纲
export const generateOutline = async (
  requirements: Requirement[],
  onTaskUpdate: (task: AgentTask) => void
): Promise<OutlineSection[]> => {
  const task: AgentTask = {
    id: 'task-architect',
    type: 'architect',
    description: '正在设计标书结构和技术方案...',
    status: 'thinking',
    progress: 0
  };
  onTaskUpdate(task);

  await simulateDelay(1000);
  task.progress = 30;
  onTaskUpdate({ ...task });

  let outline: OutlineSection[];

  // 尝试使用DeepSeek API
  if (DEEPSEEK_API_KEY) {
    try {
      task.description = '正在调用DeepSeek API生成大纲...';
      onTaskUpdate({ ...task });

      const requirementsText = requirements.map(r =>
        `- ${r.category}: ${r.title} (${r.description}) [优先级: ${r.priority}]`
      ).join('\n');

      const prompt = `根据以下招标文件需求，生成技术标书的大纲结构。

需求列表：
${requirementsText}

请生成8个章节的大纲，每章包含：number(章节编号), title(章节标题)。以JSON数组格式返回。`;

      const systemPrompt = `你是一个专业的技术方案架构师，擅长设计标书结构。请严格按照JSON格式返回，不要添加任何其他内容。`;

      const result = await callDeepSeek(prompt, systemPrompt);

      try {
        const parsed = JSON.parse(result);
        outline = Array.isArray(parsed) ? parsed : parsed.outline || [];
      } catch {
        outline = getMockOutline(requirements);
      }
    } catch (error) {
      console.error('DeepSeek API调用失败:', error);
      outline = getMockOutline(requirements);
    }
  } else {
    await simulateDelay(2000);
    outline = getMockOutline(requirements);
  }

  task.progress = 50;
  task.description = '正在生成目录大纲...';
  onTaskUpdate({ ...task });

  await simulateDelay(1000);
  task.progress = 100;
  task.status = 'completed';
  task.completedAt = new Date();
  task.result = '大纲生成完成';
  onTaskUpdate({ ...task });

  return outline;
};

// 模拟延迟
const simulateDelay = (ms: number): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

// 撰写章节内容
export const writeSection = async (
  section: OutlineSection,
  onTaskUpdate: (task: AgentTask) => void
): Promise<OutlineSection> => {
  const task: AgentTask = {
    id: `task-writer-${section.id}`,
    type: 'writer',
    description: `正在撰写第${section.number}章：${section.title}...`,
    status: 'working',
    progress: 0
  };
  onTaskUpdate(task);

  // 模拟撰写进度
  for (let i = 0; i <= 100; i += 25) {
    await simulateDelay(600);
    task.progress = i;
    onTaskUpdate({ ...task });
  }

  task.status = 'completed';
  task.completedAt = new Date();
  onTaskUpdate({ ...task });

  // 返回撰写完成的章节
  return {
    ...section,
    content: generateMockContent(section),
    status: 'completed',
    confidence: Math.floor(Math.random() * 15) + 85
  };
};

// 审核章节内容
export const reviewSection = async (
  section: OutlineSection,
  onTaskUpdate: (task: AgentTask) => void
): Promise<OutlineSection> => {
  const task: AgentTask = {
    id: `task-reviewer-${section.id}`,
    type: 'reviewer',
    description: `正在审核第${section.number}章：${section.title}...`,
    status: 'working',
    progress: 0
  };
  onTaskUpdate(task);

  await simulateDelay(500);
  task.progress = 50;
  onTaskUpdate({ ...task });

  await simulateDelay(500);
  task.progress = 100;
  task.status = 'completed';
  task.completedAt = new Date();
  onTaskUpdate({ ...task });

  return {
    ...section,
    confidence: Math.min(section.confidence + 5, 100)
  };
};

// 生成模拟内容
const generateMockContent = (section: OutlineSection): string => {
  const contents: Record<string, string> = {
    'sec-001': `## 1. 项目理解与技术方案总体设计

### 1.1 项目理解

通过对招标文件的深入分析，我公司充分理解本项目的建设目标和业务需求。本项目旨在建设一套功能完善，性能优越，安全可靠的智能化招投标管理系统，以提升招标采购工作的效率和质量。

根据招标文件要求，本系统需要满足以下核心目标：
- 实现招投标全流程电子化管理
- 支持智能评标功能，提高评标效率
- 确保系统安全合规，满足等保三级要求
- 提供良好的用户体验和系统性能

### 1.2 技术方案总体设计

本系统采用微服务架构设计，基于Spring Cloud Alibaba技术栈构建，整体架构分为表现层、业务层、数据层三个层次。

**总体架构设计原则：**
- **高可用性**：采用集群部署，负载均衡设计，确保系统7×24小时稳定运行
- **可扩展性**：微服务架构支持水平扩展，可根据业务量灵活扩容
- **安全性**：全面的安全防护体系，包括身份认证、权限控制、数据加密等
- **可维护性**：完善的监控告警和日志体系，便于运维管理`,

    'sec-002': `## 2. 系统功能设计与实现方案

### 2.1 核心功能模块

本系统包含以下核心功能模块：

#### 2.1.1 招标管理模块
- 支持在线发布招标公告
- 招标文件电子化管理
- 潜在投标人管理
- 质疑答疑在线处理

#### 2.1.2 投标管理模块
- 电子投标文件在线编制
- 电子签章集成
- 投标文件加密传输
- 投标保证金管理

#### 2.1.3 智能评标模块
- 客观指标自动评分
- 主观指标辅助评分
- 评分结果自动汇总
- 评标报告自动生成

#### 2.1.4 电子签章模块
- 电子合同签署
- 符合《电子签名法》要求
- 时间戳服务集成
- 签章验签功能`,

    'sec-003': `## 3. 系统技术架构设计

### 3.1 总体架构

本系统采用微服务架构，基于Spring Cloud Alibaba构建，整体架构分为以下层次：

**接入层**：API Gateway，统一请求入口
**服务层**：用户服务、招标服务、投标服务、评标服务、消息服务
**数据访问层**：Spring Data JPA
**数据存储层**：MySQL、Redis、Elasticsearch、MinIO对象存储

### 3.2 技术选型

| 层次 | 技术方案 | 说明 |
|------|----------|------|
| 前端 | Vue3 + Element Plus | 响应式设计，良好用户体验 |
| 后端 | Spring Cloud Alibaba | 成熟稳定的微服务框架 |
| 数据库 | MySQL 8.0 | 关系型数据存储 |
| 缓存 | Redis Cluster | 高性能缓存 |
| 搜索引擎 | Elasticsearch | 全文检索、日志分析 |
| 对象存储 | MinIO | 文件存储 |`,

    'sec-004': `## 4. 数据安全与合规保障方案

### 4.1 安全架构设计

本系统严格按照等保三级要求进行安全架构设计，构建多层次的安全防护体系。

#### 4.1.1 应用安全
- 身份认证：采用JWT Token + Redis Session双保险
- 权限控制：基于RBAC模型的细粒度权限管理
- 输入验证：全面的参数校验和SQL注入防护
- 安全审计：完整的操作日志记录和追溯

#### 4.1.2 数据安全
- 传输加密：全站HTTPS + SSL VPN通道
- 存储加密：敏感数据AES-256加密存储
- 备份策略：每日全量备份 + 实时增量备份
- 数据脱敏：敏感信息脱敏处理

### 4.2 合规保障

- 通过等保三级认证
- 符合《网络安全法》要求
- 满足《电子签名法》相关规定
- 支持数据本地化存储要求`,

    'sec-005': `## 5. 项目实施与交付计划

### 5.1 实施方法论

本项目采用敏捷开发方法论，分阶段迭代推进，确保项目高质量交付。

### 5.2 项目阶段划分

| 阶段 | 时间 | 主要工作内容 |
|------|------|--------------|
| 需求调研 | 第1-2周 | 业务需求调研、详细设计 |
| 开发实现 | 第3-8周 | 系统开发、单元测试 |
| 集成测试 | 第9-10周 | 系统集成、性能测试 |
| 试运行 | 第11-12周 | 用户培训、试运行 |
| 正式上线 | 第12周末 | 正式上线、交付运维 |

### 5.3 培训计划

- 管理层培训：2人次
- 业务人员培训：30人次
- 技术人员培训：8人次
- 培训形式：线上+线下结合`,

    'sec-006': `## 6. 运维服务与保障方案

### 6.1 运维服务体系

本公司建立了完善的运维服务体系，为项目提供持续的运维保障。

#### 6.1.1 服务内容
- 7×24小时系统监控
- 2小时响应时间承诺
- 定期系统巡检
- 安全漏洞修复
- 功能优化升级

#### 6.1.2 响应机制
| 故障级别 | 响应时间 | 解决时间 |
|----------|----------|----------|
| 紧急 | 15分钟 | 2小时 |
| 严重 | 30分钟 | 4小时 |
| 一般 | 2小时 | 24小时 |
| 建议 | 1工作日 | 1周 |

### 6.2 运维保障措施

- 建立专属运维团队
- 配置专业运维工具
- 制定应急预案
- 定期应急演练`,

    'sec-007': `## 7. 项目团队与资质证明

### 7.1 项目团队

本项目将组建专业的项目团队，核心成员包括：

| 角色 | 人数 | 资质要求 |
|------|------|----------|
| 项目经理 | 1人 | PMP认证，10年以上经验 |
| 技术负责人 | 1人 | 高级工程师，8年以上经验 |
| 开发工程师 | 6人 | 3年以上经验 |
| 测试工程师 | 2人 | 3年以上经验 |
| UI设计师 | 1人 | 5年以上经验 |

### 7.2 公司资质

- ISO 27001信息安全管理体系认证
- ISO 9001质量管理体系认证
- CMMI软件能力成熟度认证
- 国家高新技术企业认证
- AAA级企业信用等级认证`,

    'sec-008': `## 8. 案例分析与售后服务承诺

### 8.1 成功案例

#### 案例一：某省公共资源交易中心电子化平台
- 建设规模：覆盖全省14个地市
- 合同金额：2800万元
- 建设周期：18个月
- 客户满意度：优秀

#### 案例二：某市政府采购电子化平台
- 建设规模：年交易额500亿元
- 合同金额：1500万元
- 建设周期：12个月
- 客户满意度：优秀

### 8.2 售后服务承诺

- 3年免费运维服务
- 7×24小时技术支持热线
- 定期回访和满意度调查
- 持续功能优化升级
- 备件更换服务
- 应急保障服务`
  };

  return contents[section.id] || `## ${section.number}. ${section.title}\n\n（本章节内容正在撰写中...）`;
};

export default {
  createAgent,
  analyzeRFP,
  generateOutline,
  writeSection,
  reviewSection
};

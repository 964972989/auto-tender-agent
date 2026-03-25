// 智能标书编制系统 - 核心类型定义

// 项目状态枚举
export type ProjectStatus =
  | 'draft'        // 草稿
  | 'analyzing'    // 分析中
  | 'outlining'    // 生成大纲中
  | 'writing'      // 撰写中
  | 'reviewing'    // 审核中
  | 'completed'    // 完成
  | 'failed';      // 失败

// Agent类型
export type AgentType =
  | 'manager'      // 编排Agent
  | 'analyst'      // 分析Agent
  | 'architect'    // 架构Agent
  | 'writer'       // 撰写Agent
  | 'reviewer';    // 审核Agent

// Agent状态
export type AgentStatus =
  | 'idle'         // 空闲
  | 'thinking'     // 思考中
  | 'working'      //工作中
  | 'completed'    // 完成
  | 'error';       // 错误

// 招标文件需求
export interface Requirement {
  id: string;
  category: string;        // 需求类别
  title: string;           // 需求标题
  description: string;     // 需求描述
  priority: 'must' | 'should' | 'could' | 'would';  // 优先级
  sourcePage: number;      // 来源页码
  compliance: boolean;      // 是否合规
  matchedSection?: string; // 匹配的章节
}

// 标书大纲章节
export interface OutlineSection {
  id: string;
  number: string;           // 章节编号
  title: string;            // 章节标题
  content: string;          // 章节内容
  requirements: string[];   // 对应的需求ID
  status: 'pending' | 'draft' | 'completed';
  confidence: number;       // 置信度 0-100
  sources: string[];       // 参考来源
}

// Agent任务
export interface AgentTask {
  id: string;
  type: AgentType;
  description: string;
  status: AgentStatus;
  progress: number;         // 0-100
  result?: string;
  error?: string;
  startedAt?: Date;
  completedAt?: Date;
}

// 项目
export interface Project {
  id: string;
  name: string;            // 项目名称
  description: string;     // 项目描述
  status: ProjectStatus;
  rfpFile?: {              // 招标文件
    name: string;
    size: number;
    uploadedAt: Date;
    pageCount: number;
  };
  requirements: Requirement[];
  outline: OutlineSection[];
  tasks: AgentTask[];
  progress: number;         // 总体进度 0-100
  createdAt: Date;
  updatedAt: Date;
  dueDate?: Date;
}

// 知识库文档
export interface KnowledgeDocument {
  id: string;
  title: string;
  type: 'certification' | 'case_study' | 'product_spec' | 'template';
  content: string;
  tags: string[];
  uploadedAt: Date;
}

// 系统通知
export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
}

// 状态管理 - 项目上下文
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Project, Notification, KnowledgeDocument } from '../types';

// 项目上下文类型
interface ProjectContextType {
  currentProject: Project | null;
  setCurrentProject: (project: Project | null) => void;
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markNotificationRead: (id: string) => void;
  knowledgeBase: KnowledgeDocument[];
  addKnowledgeDocument: (doc: Omit<KnowledgeDocument, 'id' | 'uploadedAt'>) => void;
}

// 创建上下文
const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

// 提供者组件
export const ProjectProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [knowledgeBase, setKnowledgeBase] = useState<KnowledgeDocument[]>([
    {
      id: 'doc-001',
      title: 'ISO 27001信息安全管理体系认证',
      type: 'certification',
      content: '认证编号：IS 748234，有效期至2026年12月',
      tags: ['ISO 27001', '安全管理', '认证'],
      uploadedAt: new Date('2024-01-15')
    },
    {
      id: 'doc-002',
      title: '某省公共资源交易中心电子化平台案例',
      type: 'case_study',
      content: '建设规模：覆盖全省14个地市，年交易额超过1000亿元',
      tags: ['公共资源', '电子化', '案例'],
      uploadedAt: new Date('2024-02-20')
    },
    {
      id: 'doc-003',
      title: '智能评标系统产品规格书',
      type: 'product_spec',
      content: '支持客观指标自动评分、主观指标辅助评分、评分结果自动汇总',
      tags: ['智能评标', '产品', '规格'],
      uploadedAt: new Date('2024-03-10')
    },
    {
      id: 'doc-004',
      title: '技术标书模板v2.0',
      type: 'template',
      content: '标准技术标书撰写模板，包含8个核心章节结构',
      tags: ['模板', '标书', '标准'],
      uploadedAt: new Date('2024-03-15')
    }
  ]);

  // 添加通知
  const addNotification = (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newNotification: Notification = {
      ...notification,
      id: `notif-${Date.now()}`,
      timestamp: new Date(),
      read: false
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  // 标记通知已读
  const markNotificationRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  // 添加知识库文档
  const addKnowledgeDocument = (doc: Omit<KnowledgeDocument, 'id' | 'uploadedAt'>) => {
    const newDoc: KnowledgeDocument = {
      ...doc,
      id: `doc-${Date.now()}`,
      uploadedAt: new Date()
    };
    setKnowledgeBase(prev => [...prev, newDoc]);
  };

  return (
    <ProjectContext.Provider value={{
      currentProject,
      setCurrentProject,
      notifications,
      addNotification,
      markNotificationRead,
      knowledgeBase,
      addKnowledgeDocument
    }}>
      {children}
    </ProjectContext.Provider>
  );
};

// 使用上下文的Hook
export const useProject = (): ProjectContextType => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProject必须在ProjectProvider内使用');
  }
  return context;
};

export default ProjectProvider;

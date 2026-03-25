// 工作台页面 - 主仪表盘
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProject } from '../context/ProjectContext';
import {
  Plus,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  TrendingUp,
  Users,
  Zap,
  Brain,
  Bot
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { currentProject, setCurrentProject } = useProject();
  const [projects] = useState([
    {
      id: 'proj-001',
      name: '某市政府智能评标系统建设项目',
      status: 'writing',
      progress: 65,
      deadline: '2024-04-15',
      requirementsCount: 12,
      sectionsCompleted: 5
    },
    {
      id: 'proj-002',
      name: '省公共资源交易中心电子化平台升级',
      status: 'reviewing',
      progress: 90,
      deadline: '2024-04-10',
      requirementsCount: 18,
      sectionsCompleted: 8
    },
    {
      id: 'proj-003',
      name: '企业采购管理系统技术标书',
      status: 'completed',
      progress: 100,
      deadline: '2024-03-20',
      requirementsCount: 10,
      sectionsCompleted: 8
    }
  ]);

  const stats = [
    { label: '进行中项目', value: 2, icon: FileText, color: 'blue' },
    { label: '本月完成', value: 8, icon: CheckCircle, color: 'green' },
    { label: '待处理任务', value: 5, icon: Clock, color: 'orange' },
    { label: '知识库文档', value: 156, icon: Brain, color: 'purple' }
  ];

  const recentActivities = [
    { action: '完成章节撰写', project: '某市政府智能评标系统', time: '10分钟前', agent: 'writer' },
    { action: '通过合规检查', project: '省公共资源交易中心升级', time: '30分钟前', agent: 'reviewer' },
    { action: '提取需求8条', project: '某市政府智能评标系统', time: '1小时前', agent: 'analyst' },
    { action: '生成标书大纲', project: '企业采购管理系统', time: '2小时前', agent: 'architect' }
  ];

  const handleProjectClick = (project: typeof projects[0]) => {
    const newProject = {
      id: project.id,
      name: project.name,
      description: '',
      status: project.status as any,
      requirements: [],
      outline: [],
      tasks: [],
      progress: project.progress,
      createdAt: new Date(),
      updatedAt: new Date(),
      dueDate: new Date(project.deadline)
    };
    setCurrentProject(newProject);
    navigate('/workspace');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700';
      case 'reviewing': return 'bg-yellow-100 text-yellow-700';
      case 'writing': return 'bg-blue-100 text-blue-700';
      case 'analyzing': return 'bg-purple-100 text-purple-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return '已完成';
      case 'reviewing': return '审核中';
      case 'writing': return '撰写中';
      case 'analyzing': return '分析中';
      default: return '草稿';
    }
  };

  return (
    <div className="p-6">
      {/* 欢迎区域 */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-2">欢迎回来，张工</h1>
        <p className="text-slate-600">今天有 2 个项目正在进行中，让我们继续工作吧</p>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-5 border border-slate-200 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg bg-${stat.color}-100 flex items-center justify-center`}>
                <stat.icon className={`w-5 h-5 text-${stat.color}-600`} />
              </div>
              <TrendingUp className="w-4 h-4 text-green-500" />
            </div>
            <div className="text-2xl font-bold text-slate-900 mb-1">{stat.value}</div>
            <div className="text-sm text-slate-500">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* 主要内容区 */}
      <div className="grid grid-cols-3 gap-6">
        {/* 项目列表 */}
        <div className="col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900">进行中的项目</h2>
            <button className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700">
              查看全部 <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3">
            {projects.map((project) => (
              <div
                key={project.id}
                onClick={() => handleProjectClick(project)}
                className="bg-white rounded-xl p-5 border border-slate-200 hover:shadow-lg hover:border-blue-300 cursor-pointer transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-900 mb-1">{project.name}</h3>
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        截止：{project.deadline}
                      </span>
                      <span className="flex items-center gap-1">
                        <FileText className="w-3 h-3" />
                        {project.requirementsCount}条需求
                      </span>
                      <span className="flex items-center gap-1">
                        <Bot className="w-3 h-3" />
                        {project.sectionsCompleted}个章节
                      </span>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                    {getStatusText(project.status)}
                  </span>
                </div>

                {/* 进度条 */}
                <div className="mt-3">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-slate-600">完成进度</span>
                    <span className="font-medium text-slate-900">{project.progress}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full transition-all duration-500"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 新建项目卡片 */}
          <div className="mt-4">
            <button className="w-full p-6 border-2 border-dashed border-slate-300 rounded-xl text-slate-500 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 flex flex-col items-center gap-2">
              <Plus className="w-8 h-8" />
              <span className="font-medium">创建新项目</span>
              <span className="text-xs">上传招标文件开始编制标书</span>
            </button>
          </div>
        </div>

        {/* 右侧面板 */}
        <div className="space-y-4">
          {/* AI Agent状态 */}
          <div className="bg-white rounded-xl p-5 border border-slate-200">
            <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Bot className="w-5 h-5 text-blue-600" />
              Agent 工作状态
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Brain className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-900">需求分析Agent</div>
                    <div className="text-xs text-green-600">● 工作中</div>
                  </div>
                </div>
                <span className="text-xs text-slate-500">85%</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Zap className="w-4 h-4 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-900">内容撰写Agent</div>
                    <div className="text-xs text-slate-400">● 等待中</div>
                  </div>
                </div>
                <span className="text-xs text-slate-500">--</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-900">审核校对Agent</div>
                    <div className="text-xs text-green-600">● 就绪</div>
                  </div>
                </div>
                <span className="text-xs text-slate-500">100%</span>
              </div>
            </div>
          </div>

          {/* 最近活动 */}
          <div className="bg-white rounded-xl p-5 border border-slate-200">
            <h3 className="font-semibold text-slate-900 mb-4">最近活动</h3>
            <div className="space-y-3">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 mt-2 rounded-full bg-blue-500"></div>
                  <div className="flex-1">
                    <div className="text-sm text-slate-900">{activity.action}</div>
                    <div className="text-xs text-slate-500">{activity.project}</div>
                  </div>
                  <div className="text-xs text-slate-400">{activity.time}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 快捷操作 */}
          <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-xl p-5 text-white">
            <h3 className="font-semibold mb-3">快速开始</h3>
            <div className="space-y-2">
              <button className="w-full text-left px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors text-sm">
                📄 上传新招标文件
              </button>
              <button className="w-full text-left px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors text-sm">
                📚 浏览知识库
              </button>
              <button className="w-full text-left px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors text-sm">
                📝 查看标书模板
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

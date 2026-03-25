// 项目工作区页面 - 核心功能页面
import React, { useState, useEffect, useCallback } from 'react';
import { useProject } from '../context/ProjectContext';
import { analyzeRFP, generateOutline, writeSection, reviewSection } from '../services/agentSystem';
import { exportBidToWord } from '../services/docxExport';
import { AgentTask, Requirement, OutlineSection } from '../types';
import { toast } from 'sonner';
import {
  Upload,
  FileText,
  Brain,
  Bot,
  CheckCircle,
  Clock,
  AlertTriangle,
  ChevronRight,
  Play,
  Pause,
  RefreshCw,
  Download,
  Eye,
  Edit3,
  Save,
  Send,
  MessageSquare,
  X,
  Maximize2,
  Minimize2,
  PanelLeft,
  PanelRight,
  Loader2,
  Sparkles,
  ArrowLeft,
  Search,
  Filter,
  MoreVertical,
  FileType,
  FileSpreadsheet
} from 'lucide-react';

const Workspace: React.FC = () => {
  const { currentProject, setCurrentProject, addNotification } = useProject();
  const [activeTab, setActiveTab] = useState<'outline' | 'requirements' | 'knowledge'>('outline');
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentTask, setCurrentTask] = useState<AgentTask | null>(null);
  const [requirements, setRequirements] = useState<Requirement[]>([]);
  const [outline, setOutline] = useState<OutlineSection[]>([]);
  const [selectedSection, setSelectedSection] = useState<OutlineSection | null>(null);
  const [isWriting, setIsWriting] = useState(false);
  const [leftPanelCollapsed, setLeftPanelCollapsed] = useState(false);
  const [rightPanelCollapsed, setRightPanelCollapsed] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ role: string; content: string }[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isExporting, setIsExporting] = useState(false);

  // 导出Word文档
  const handleExportWord = async () => {
    if (outline.length === 0 || requirements.length === 0) {
      toast.warning('请先完成标书内容生成');
      return;
    }

    setIsExporting(true);
    try {
      const projectName = currentProject?.name || '技术标书';
      await exportBidToWord(projectName, outline, requirements);
      toast.success('Word文档导出成功！');
    } catch (error) {
      console.error('导出失败:', error);
      toast.error('导出失败，请重试');
    } finally {
      setIsExporting(false);
    }
  };

  // 模拟招标文件内容
  const rfpContent = `某市政府智能评标系统建设项目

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
3. 定期系统巡检和性能优化`;

  // 处理任务更新的回调
  const handleTaskUpdate = useCallback((task: AgentTask) => {
    setCurrentTask(task);
  }, []);

  // 开始分析招标文件
  const startAnalysis = async () => {
    if (!currentProject) return;

    setIsGenerating(true);
    setCurrentProject({ ...currentProject, status: 'analyzing' });

    try {
      // 模拟分析过程
      const extractedRequirements = await analyzeRFP(handleTaskUpdate);
      setRequirements(extractedRequirements);

      // 生成大纲
      const generatedOutline = await generateOutline(extractedRequirements, handleTaskUpdate);
      setOutline(generatedOutline);

      setCurrentProject({
        ...currentProject,
        status: 'outlining',
        progress: 30,
        requirements: extractedRequirements,
        outline: generatedOutline
      });

      addNotification({
        type: 'success',
        title: '分析完成',
        message: `成功提取${extractedRequirements.length}条需求，生成${generatedOutline.length}个章节大纲`
      });

    } catch (error) {
      addNotification({
        type: 'error',
        title: '分析失败',
        message: '招标文件分析过程中出现错误'
      });
    } finally {
      setIsGenerating(false);
    }
  };

  // 开始撰写章节
  const startWriting = async (section: OutlineSection) => {
    setIsWriting(true);
    setSelectedSection(section);

    try {
      const writtenSection = await writeSection(section, handleTaskUpdate);

      setOutline(prev => prev.map(s =>
        s.id === section.id ? writtenSection : s
      ));

      // 自动审核
      const reviewedSection = await reviewSection(writtenSection, handleTaskUpdate);

      setOutline(prev => prev.map(s =>
        s.id === section.id ? reviewedSection : s
      ));

      addNotification({
        type: 'success',
        title: '章节完成',
        message: `第${section.number}章 "${section.title}" 已完成撰写和审核`
      });

    } catch (error) {
      addNotification({
        type: 'error',
        title: '撰写失败',
        message: '章节撰写过程中出现错误'
      });
    } finally {
      setIsWriting(false);
    }
  };

  // 全部自动撰写
  const writeAllSections = async () => {
    for (const section of outline) {
      if (section.status === 'pending') {
        await startWriting(section);
        await new Promise(resolve => setTimeout(resolve, 500));
      }
    }

    if (currentProject) {
      setCurrentProject({
        ...currentProject,
        status: 'completed',
        progress: 100
      });
    }
  };

  // 发送聊天消息
  const sendMessage = () => {
    if (!chatInput.trim()) return;

    setChatMessages(prev => [...prev, { role: 'user', content: chatInput }]);

    // 模拟AI回复
    setTimeout(() => {
      setChatMessages(prev => [...prev, {
        role: 'assistant',
        content: '收到您的指令，我会根据您的要求调整标书内容。请具体说明需要修改的部分。'
      }]);
    }, 1000);

    setChatInput('');
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'must': return 'text-red-600 bg-red-50';
      case 'should': return 'text-orange-600 bg-orange-50';
      case 'could': return 'text-blue-600 bg-blue-50';
      default: return 'text-slate-600 bg-slate-50';
    }
  };

  const getSectionStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'draft': return <Edit3 className="w-4 h-4 text-blue-500" />;
      default: return <Clock className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="h-[calc(100vh-4rem)] flex">
      {/* 左侧面板：招标文件查看器 */}
      <div className={`border-r border-slate-200 bg-white transition-all duration-300 ${
        leftPanelCollapsed ? 'w-12' : 'w-1/3'
      }`}>
        {/* 面板头部 */}
        <div className="h-12 border-b border-slate-200 flex items-center justify-between px-4">
          {!leftPanelCollapsed && (
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-slate-500" />
              <span className="font-medium text-sm text-slate-900">招标文件</span>
            </div>
          )}
          <button
            onClick={() => setLeftPanelCollapsed(!leftPanelCollapsed)}
            className="p-1.5 hover:bg-slate-100 rounded"
          >
            {leftPanelCollapsed ? <PanelRight className="w-4 h-4" /> : <PanelLeft className="w-4 h-4" />}
          </button>
        </div>

        {!leftPanelCollapsed && (
          <div className="p-4 h-[calc(100%-3rem)] overflow-y-auto">
            {/* 文件上传区域 */}
            <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center mb-4 hover:border-blue-400 hover:bg-blue-50 transition-colors cursor-pointer">
              <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <p className="text-sm text-slate-600">点击或拖拽上传招标文件</p>
              <p className="text-xs text-slate-400 mt-1">支持 PDF、Word、Excel 格式</p>
            </div>

            {/* 招标文件内容 */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">当前文件：</span>
                <span className="text-slate-900 font-medium">某市政府智能评标系统建设项目.doc</span>
              </div>

              <div className="bg-slate-50 rounded-lg p-4 text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                {rfpContent}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 中间面板：标书编辑器 */}
      <div className="flex-1 flex flex-col bg-slate-50">
        {/* 工具栏 */}
        <div className="h-12 border-b border-slate-200 bg-white flex items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('outline')}
              className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                activeTab === 'outline' ? 'bg-blue-100 text-blue-700' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              大纲
            </button>
            <button
              onClick={() => setActiveTab('requirements')}
              className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                activeTab === 'requirements' ? 'bg-blue-100 text-blue-700' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              需求
            </button>
            <button
              onClick={() => setActiveTab('knowledge')}
              className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                activeTab === 'knowledge' ? 'bg-blue-100 text-blue-700' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              知识库
            </button>
          </div>

          <div className="flex items-center gap-2">
            {outline.length > 0 && outline.some(s => s.status === 'pending') && (
              <button
                onClick={writeAllSections}
                disabled={isGenerating || isWriting}
                className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Sparkles className="w-4 h-4" />
                一键生成
              </button>
            )}
            {/* 导出Word文档按钮 */}
            <button
              onClick={handleExportWord}
              disabled={isExporting || outline.length === 0}
              className="flex items-center gap-2 px-3 py-1.5 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isExporting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <FileType className="w-4 h-4" />
              )}
              {isExporting ? '导出中...' : '导出Word'}
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 border border-slate-300 text-slate-700 text-sm rounded-lg hover:bg-slate-50">
              <Download className="w-4 h-4" />
              导出
            </button>
          </div>
        </div>

        {/* 当前任务状态 */}
        {currentTask && (
          <div className="bg-blue-50 border-b border-blue-100 px-4 py-2 flex items-center gap-3">
            <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />
            <span className="text-sm text-blue-700">{currentTask.description}</span>
            <div className="flex-1 h-1 bg-blue-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600 transition-all duration-300"
                style={{ width: `${currentTask.progress}%` }}
              />
            </div>
            <span className="text-sm text-blue-600 font-medium">{currentTask.progress}%</span>
          </div>
        )}

        {/* 内容区域 */}
        <div className="flex-1 overflow-y-auto p-4">
          {activeTab === 'outline' && (
            <div className="space-y-3">
              {outline.length === 0 ? (
                <div className="text-center py-12">
                  <Brain className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-slate-900 mb-2">还未生成标书大纲</h3>
                  <p className="text-slate-500 mb-4">请先上传招标文件并点击"开始分析"按钮</p>
                  <button
                    onClick={startAnalysis}
                    disabled={isGenerating}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 mx-auto"
                  >
                    <Play className="w-4 h-4" />
                    开始分析招标文件
                  </button>
                </div>
              ) : (
                outline.map((section, index) => (
                  <div
                    key={section.id}
                    className={`bg-white rounded-lg border transition-all duration-200 ${
                      selectedSection?.id === section.id
                        ? 'border-blue-500 shadow-md'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div
                      className="p-4 cursor-pointer"
                      onClick={() => setSelectedSection(section)}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
                          <span className="text-sm font-medium text-slate-600">{section.number}</span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium text-slate-900">{section.title}</h4>
                            {getSectionStatusIcon(section.status)}
                          </div>
                          <div className="flex items-center gap-4 text-xs text-slate-500">
                            <span className="flex items-center gap-1">
                              <Brain className="w-3 h-3" />
                              置信度：{section.confidence}%
                            </span>
                            <span className="flex items-center gap-1">
                              <FileText className="w-3 h-3" />
                              关联 {section.requirements.length} 条需求
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {section.status === 'pending' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                startWriting(section);
                              }}
                              disabled={isWriting}
                              className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"
                            >
                              {isWriting && selectedSection?.id === section.id ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                              ) : (
                                <Play className="w-4 h-4" />
                              )}
                            </button>
                          )}
                          <ChevronRight className="w-4 h-4 text-slate-400" />
                        </div>
                      </div>
                    </div>

                    {/* 章节内容预览 */}
                    {selectedSection?.id === section.id && section.content && (
                      <div className="border-t border-slate-200 p-4 bg-slate-50">
                        <div className="prose prose-sm max-w-none">
                          <pre className="whitespace-pre-wrap text-sm text-slate-700 font-sans">
                            {section.content}
                          </pre>
                        </div>
                        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-200">
                          <button className="flex items-center gap-1 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100 rounded">
                            <Edit3 className="w-3 h-3" />
                            编辑
                          </button>
                          <button className="flex items-center gap-1 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100 rounded">
                            <RefreshCw className="w-3 h-3" />
                            重新生成
                          </button>
                          <button className="flex items-center gap-1 px-3 py-1.5 text-sm text-green-600 hover:bg-green-50 rounded">
                            <CheckCircle className="w-3 h-3" />
                            确认通过
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'requirements' && (
            <div className="space-y-3">
              {requirements.length === 0 ? (
                <div className="text-center py-12">
                  <AlertTriangle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-slate-900 mb-2">暂无需求数据</h3>
                  <p className="text-slate-500">分析招标文件后将自动提取需求</p>
                </div>
              ) : (
                requirements.map((req) => (
                  <div key={req.id} className="bg-white rounded-lg border border-slate-200 p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 text-xs font-medium rounded ${getPriorityColor(req.priority)}`}>
                          {req.priority === 'must' ? '必须满足' : req.priority === 'should' ? '应该满足' : '可选'}
                        </span>
                        <span className="text-xs text-slate-500">来源：第{req.sourcePage}页</span>
                      </div>
                      {req.compliance ? (
                        <span className="flex items-center gap-1 text-xs text-green-600">
                          <CheckCircle className="w-3 h-3" /> 已合规
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-xs text-orange-600">
                          <AlertTriangle className="w-3 h-3" /> 待处理
                        </span>
                      )}
                    </div>
                    <h4 className="font-medium text-slate-900 mb-1">{req.title}</h4>
                    <p className="text-sm text-slate-600">{req.description}</p>
                    <div className="mt-2 text-xs text-slate-500">
                      类别：{req.category}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'knowledge' && (
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 flex items-center gap-3 mb-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="搜索知识库..."
                    className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm hover:bg-slate-50">
                  <Filter className="w-4 h-4" />
                  筛选
                </button>
              </div>

              <div className="bg-white rounded-lg border border-slate-200 p-4 hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-xs text-slate-500">资质认证</span>
                </div>
                <h4 className="font-medium text-slate-900 mb-1">ISO 27001信息安全管理体系认证</h4>
                <p className="text-xs text-slate-500">认证编号：IS 748234，有效期至2026年12月</p>
              </div>

              <div className="bg-white rounded-lg border border-slate-200 p-4 hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-xs text-slate-500">成功案例</span>
                </div>
                <h4 className="font-medium text-slate-900 mb-1">某省公共资源交易中心案例</h4>
                <p className="text-xs text-slate-500">覆盖全省14个地市，年交易额超过1000亿元</p>
              </div>

              <div className="bg-white rounded-lg border border-slate-200 p-4 hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Brain className="w-4 h-4 text-purple-600" />
                  </div>
                  <span className="text-xs text-slate-500">产品规格</span>
                </div>
                <h4 className="font-medium text-slate-900 mb-1">智能评标系统产品规格书</h4>
                <p className="text-xs text-slate-500">支持客观指标自动评分、主观指标辅助评分</p>
              </div>

              <div className="bg-white rounded-lg border border-slate-200 p-4 hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-4 h-4 text-orange-600" />
                  </div>
                  <span className="text-xs text-slate-500">标书模板</span>
                </div>
                <h4 className="font-medium text-slate-900 mb-1">技术标书模板v2.0</h4>
                <p className="text-xs text-slate-500">标准技术标书撰写模板，包含8个核心章节结构</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 右侧面板：Agent交互 */}
      <div className={`border-l border-slate-200 bg-white transition-all duration-300 ${
        rightPanelCollapsed ? 'w-12' : 'w-80'
      }`}>
        {/* 面板头部 */}
        <div className="h-12 border-b border-slate-200 flex items-center justify-between px-4">
          {!rightPanelCollapsed && (
            <div className="flex items-center gap-2">
              <Bot className="w-4 h-4 text-blue-500" />
              <span className="font-medium text-sm text-slate-900">AI 助手</span>
            </div>
          )}
          <button
            onClick={() => setRightPanelCollapsed(!rightPanelCollapsed)}
            className="p-1.5 hover:bg-slate-100 rounded"
          >
            {rightPanelCollapsed ? <PanelLeft className="w-4 h-4" /> : <PanelRight className="w-4 h-4" />}
          </button>
        </div>

        {!rightPanelCollapsed && (
          <div className="flex flex-col h-[calc(100%-3rem)]">
            {/* Agent选择 */}
            <div className="p-3 border-b border-slate-200">
              <div className="text-xs text-slate-500 mb-2">选择Agent</div>
              <div className="flex gap-2">
                <button className="flex-1 px-2 py-1.5 text-xs bg-blue-100 text-blue-700 rounded-lg">
                  全部
                </button>
                <button className="flex-1 px-2 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded-lg">
                  撰写
                </button>
                <button className="flex-1 px-2 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded-lg">
                  审核
                </button>
              </div>
            </div>

            {/* 聊天区域 */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              <div className="flex gap-2">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot className="w-3 h-3 text-blue-600" />
                </div>
                <div className="bg-blue-50 rounded-lg p-2 text-sm text-slate-700">
                  您好！我是智能标书编制助手。我可以帮助您：
                  <ul className="mt-1 ml-4 text-xs text-slate-500 list-disc">
                    <li>分析招标文件</li>
                    <li>撰写标书章节</li>
                    <li>检查合规性</li>
                    <li>优化内容质量</li>
                  </ul>
                </div>
              </div>

              {chatMessages.map((msg, index) => (
                <div key={index} className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                    msg.role === 'user' ? 'bg-green-100' : 'bg-blue-100'
                  }`}>
                    {msg.role === 'user' ? (
                      <User className="w-3 h-3 text-green-600" />
                    ) : (
                      <Bot className="w-3 h-3 text-blue-600" />
                    )}
                  </div>
                  <div className={`rounded-lg p-2 text-sm max-w-[80%] ${
                    msg.role === 'user' ? 'bg-green-50 text-slate-700' : 'bg-blue-50 text-slate-700'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
            </div>

            {/* 输入区域 */}
            <div className="p-3 border-t border-slate-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="输入指令..."
                  className="flex-1 px-3 py-2 bg-slate-100 border-0 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={sendMessage}
                  className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// 辅助组件
const User: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

export default Workspace;

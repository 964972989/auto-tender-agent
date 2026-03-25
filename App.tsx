import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ProjectProvider } from './context/ProjectContext';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Dashboard from './pages/Dashboard';
import Workspace from './pages/Workspace';
import './index.css';

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <ProjectProvider>
      <Router>
        <div className="min-h-screen bg-slate-50">
          <Sidebar
            collapsed={sidebarCollapsed}
            onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          />
          <Header sidebarCollapsed={sidebarCollapsed} />
          <main
            className={`pt-16 min-h-screen transition-all duration-300 ${
              sidebarCollapsed ? 'ml-16' : 'ml-64'
            }`}
          >
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/projects" element={<Dashboard />} />
              <Route path="/workspace" element={<Workspace />} />
              <Route path="/knowledge" element={<KnowledgeBase />} />
              <Route path="/team" element={<TeamPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/notifications" element={<NotificationsPage />} />
              <Route path="/help" element={<HelpPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </Router>
    </ProjectProvider>
  );
}

// 知识库页面
const KnowledgeBase: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">知识库管理</h1>
      <div className="grid grid-cols-3 gap-4">
        {[
          { title: '资质认证', count: 12, color: 'green' },
          { title: '成功案例', count: 48, color: 'blue' },
          { title: '产品规格', count: 35, color: 'purple' },
          { title: '标书模板', count: 25, color: 'orange' },
          { title: '技术文档', count: 67, color: 'cyan' },
          { title: '法律法规', count: 18, color: 'red' }
        ].map((item, index) => (
          <div key={index} className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-shadow cursor-pointer">
            <div className={`w-12 h-12 bg-${item.color}-100 rounded-xl flex items-center justify-center mb-4`}>
              <span className={`text-2xl font-bold text-${item.color}-600`}>{item.count}</span>
            </div>
            <h3 className="font-semibold text-slate-900">{item.title}</h3>
            <p className="text-sm text-slate-500 mt-1">共 {item.count} 个文档</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// 团队管理页面
const TeamPage: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">团队管理</h1>
      <div className="bg-white rounded-xl border border-slate-200">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="font-semibold text-slate-900">团队成员</h2>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">
            添加成员
          </button>
        </div>
        <div className="p-4">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-slate-500">
                <th className="pb-3 font-medium">成员</th>
                <th className="pb-3 font-medium">角色</th>
                <th className="pb-3 font-medium">部门</th>
                <th className="pb-3 font-medium">状态</th>
                <th className="pb-3 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: '张工', role: '项目经理', dept: '售前部', status: 'online' },
                { name: '李工', role: '技术专家', dept: '研发部', status: 'online' },
                { name: '王工', role: '标书工程师', dept: '售前部', status: 'away' },
                { name: '赵工', role: '架构师', dept: '研发部', status: 'online' }
              ].map((member, index) => (
                <tr key={index} className="border-t border-slate-100">
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full"></div>
                      <span className="font-medium text-slate-900">{member.name}</span>
                    </div>
                  </td>
                  <td className="py-3 text-sm text-slate-600">{member.role}</td>
                  <td className="py-3 text-sm text-slate-600">{member.dept}</td>
                  <td className="py-3">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs ${
                      member.status === 'online' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        member.status === 'online' ? 'bg-green-500' : 'bg-yellow-500'
                      }`}></span>
                      {member.status === 'online' ? '在线' : '离开'}
                    </span>
                  </td>
                  <td className="py-3">
                    <button className="text-sm text-blue-600 hover:text-blue-700">编辑</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// 设置页面
const SettingsPage: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">系统设置</h1>
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="font-semibold text-slate-900 mb-4">LLM 设置</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">API Key</label>
              <input type="password" value="sk-***" readOnly className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-slate-50" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">模型选择</label>
              <select className="w-full px-3 py-2 border border-slate-200 rounded-lg">
                <option>GPT-4o</option>
                <option>Claude 3.5 Sonnet</option>
                <option>自定义模型</option>
              </select>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="font-semibold text-slate-900 mb-4">标书设置</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">默认模板</label>
              <select className="w-full px-3 py-2 border border-slate-200 rounded-lg">
                <option>标准技术标书模板</option>
                <option>政府采购标书模板</option>
                <option>工程建设标书模板</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">公司名称</label>
              <input type="text" defaultValue="某某科技有限公司" className="w-full px-3 py-2 border border-slate-200 rounded-lg" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 通知页面
const NotificationsPage: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">通知中心</h1>
      <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
        {[
          { title: '项目进度更新', desc: '某市政府智能评标系统 - 第3章已完成', time: '10分钟前', type: 'success' },
          { title: '合规检查提醒', desc: '省公共资源交易中心升级项目 - 2条需求待处理', time: '30分钟前', type: 'warning' },
          { title: '审核通过', desc: '企业采购管理系统 - 全部章节审核通过', time: '1小时前', type: 'success' },
          { title: '新任务分配', desc: '您被分配到新项目：智慧城市信息化建设项目', time: '2小时前', type: 'info' }
        ].map((notif, index) => (
          <div key={index} className="p-4 hover:bg-slate-50 cursor-pointer">
            <div className="flex items-start gap-3">
              <div className={`w-2 h-2 mt-2 rounded-full ${
                notif.type === 'success' ? 'bg-green-500' :
                notif.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
              }`}></div>
              <div className="flex-1">
                <h3 className="font-medium text-slate-900">{notif.title}</h3>
                <p className="text-sm text-slate-500 mt-0.5">{notif.desc}</p>
              </div>
              <span className="text-xs text-slate-400">{notif.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 帮助页面
const HelpPage: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">帮助中心</h1>
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="font-semibold text-slate-900 mb-4">常见问题</h2>
          <div className="space-y-3">
            {[
              '如何上传招标文件？',
              '如何编辑标书内容？',
              '如何导出Word文档？',
              'Agent是如何工作的？',
              '如何检查合规性？'
            ].map((q, index) => (
              <div key={index} className="text-sm text-slate-600 hover:text-blue-600 cursor-pointer">
                {q}
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="font-semibold text-slate-900 mb-4">使用指南</h2>
          <div className="space-y-3">
            {[
              '新手指南 - 快速上手',
              '招标文件分析教程',
              '标书撰写最佳实践',
              '知识库管理技巧',
              'API集成文档'
            ].map((g, index) => (
              <div key={index} className="text-sm text-slate-600 hover:text-blue-600 cursor-pointer">
                {g}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

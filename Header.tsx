// 顶部导航栏组件
import React from 'react';
import { useProject } from '../../context/ProjectContext';
import {
  Search,
  Bell,
  User,
  Plus,
  ChevronDown,
  LogOut,
  Settings,
  HelpCircle
} from 'lucide-react';

interface HeaderProps {
  sidebarCollapsed: boolean;
}

const Header: React.FC<HeaderProps> = ({ sidebarCollapsed }) => {
  const { currentProject, notifications } = useProject();
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header
      className={`fixed top-0 right-0 h-16 bg-white border-b border-slate-200 z-40 flex items-center justify-between px-6 transition-all duration-300 ${
        sidebarCollapsed ? 'left-16' : 'left-64'
      }`}
    >
      {/* 左侧：项目信息 */}
      <div className="flex items-center gap-4">
        {currentProject ? (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">标</span>
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">{currentProject.name}</h2>
              <p className="text-xs text-slate-500">
                进度：{currentProject.progress}% · 状态：{
                  currentProject.status === 'analyzing' ? '分析中' :
                  currentProject.status === 'writing' ? '撰写中' :
                  currentProject.status === 'reviewing' ? '审核中' :
                  currentProject.status === 'completed' ? '已完成' : '草稿'
                }
              </p>
            </div>
          </div>
        ) : (
          <div>
            <h2 className="font-semibold text-slate-900">欢迎使用智能标书编制系统</h2>
            <p className="text-xs text-slate-500">请选择或创建新项目开始工作</p>
          </div>
        )}
      </div>

      {/* 右侧：操作按钮 */}
      <div className="flex items-center gap-3">
        {/* 新建项目按钮 */}
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-4 h-4" />
          <span className="text-sm font-medium">新建项目</span>
        </button>

        {/* 搜索框 */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="搜索项目..."
            className="w-64 pl-10 pr-4 py-2 bg-slate-100 border-0 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* 通知按钮 */}
        <button className="relative p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>

        {/* 用户菜单 */}
        <div className="relative group">
          <button className="flex items-center gap-2 p-1.5 hover:bg-slate-100 rounded-lg transition-colors">
            <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-medium text-slate-700">张工</span>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </button>

          {/* 下拉菜单 */}
          <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-slate-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
            <div className="py-1">
              <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100">
                <User className="w-4 h-4" />
                个人资料
              </button>
              <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100">
                <Settings className="w-4 h-4" />
                系统设置
              </button>
              <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100">
                <HelpCircle className="w-4 h-4" />
                帮助中心
              </button>
              <div className="border-t border-slate-200 my-1"></div>
              <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                <LogOut className="w-4 h-4" />
                退出登录
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

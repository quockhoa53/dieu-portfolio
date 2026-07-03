import React from 'react';
import { Menu, MessageSquare, ListTodo, Sun, Moon } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useLocation } from 'react-router-dom';



interface TopbarProps {
  onOpenMobileSidebar: () => void;
}

export const AdminTopbar: React.FC<TopbarProps> = ({ onOpenMobileSidebar }) => {
  const { profile, tasks, contacts, theme, toggleTheme } = useApp();
  const location = useLocation();


  // Get current section title based on path
  const getSectionTitle = () => {
    const path = location.pathname;
    if (path === '/admin') return 'Bảng Điều Khiển Tổng Quan';
    if (path.startsWith('/admin/profile')) return 'Quản Lý Hồ Sơ Cá Nhân';
    if (path.startsWith('/admin/portfolio')) return 'Hệ Thống CMS Dự Án';
    if (path.startsWith('/admin/blog')) return 'Hệ Thống CMS Bài Viết';
    if (path.startsWith('/admin/planner')) return 'Lập Kế Hoạch & Phân Việc';
    if (path.startsWith('/admin/calendar')) return 'Lịch Biên Tập Nội Dung';
    if (path.startsWith('/admin/ai-assistant')) return 'Trợ Lý Sáng Tạo AI';
    if (path.startsWith('/admin/contacts')) return 'Hộp Thư Liên Hệ Khách Hàng';
    if (path.startsWith('/admin/settings')) return 'Cài Đặt Cấu Hình Hệ Thống';
    return 'Admin CMS';
  };

  const pendingTasksCount = tasks.filter(t => t.status !== 'Done').length;
  const newContactsCount = contacts.filter(c => c.status === 'New').length;

  return (
    <header className="h-16 border-b border-brand-border bg-brand-bg px-6 flex items-center justify-between sticky top-0 z-40">
      {/* Left: Hamburger + Section title */}
      <div className="flex items-center gap-4">
        <button
          onClick={onOpenMobileSidebar}
          className="md:hidden p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-base md:text-lg font-semibold text-white tracking-wide font-display">
          {getSectionTitle()}
        </h1>
      </div>

      {/* Right: Quick actions and avatar */}
      <div className="flex items-center gap-6">
        {/* Quick status counters */}
        <div className="hidden sm:flex items-center gap-4 border-r border-brand-border pr-6 text-xs text-gray-400">
          <div className="flex items-center gap-1.5" title="Công việc chưa hoàn thành">
            <ListTodo className="w-4 h-4 text-brand-violet" />
            <span>Nhiệm vụ:</span>
            <span className="font-bold text-white bg-brand-violet/20 px-1.5 py-0.5 rounded-full text-[10px]">
              {pendingTasksCount}
            </span>
          </div>
          <div className="flex items-center gap-1.5" title="Tin nhắn liên hệ mới">
            <MessageSquare className="w-4 h-4 text-brand-cyan" />
            <span>Yêu cầu mới:</span>
            <span className="font-bold text-white bg-brand-cyan/20 px-1.5 py-0.5 rounded-full text-[10px]">
              {newContactsCount}
            </span>
          </div>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl border border-brand-border hover:bg-white/5 text-gray-400 hover:text-white transition-all cursor-pointer shrink-0"
          title="Đổi giao diện Sáng/Tối"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-brand-violet" />}
        </button>

        {/* User Info & Avatar */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex flex-col text-right">
            <span className="text-xs font-semibold text-white leading-tight">{profile.name}</span>
            <span className="text-[10px] text-gray-400 leading-none mt-0.5">Admin Role</span>
          </div>
          <img
            src={profile.avatar}
            alt={profile.name}
            className="w-9 h-9 rounded-xl object-cover ring-2 ring-brand-violet/30"
          />
        </div>

      </div>
    </header>
  );
};
export default AdminTopbar;

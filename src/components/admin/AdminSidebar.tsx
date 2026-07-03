import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  User, 
  Briefcase, 
  BookOpen, 
  CalendarRange, 
  ListTodo, 
  Bot, 
  MessageSquare, 
  Settings as SettingsIcon,
  Globe,
  Sparkles
} from 'lucide-react';

interface SidebarProps {
  onCloseMobile?: () => void;
}

export const AdminSidebar: React.FC<SidebarProps> = ({ onCloseMobile }) => {
  const location = useLocation();

  const menuItems = [
    { path: '/admin', label: 'Tổng quan', icon: LayoutDashboard },
    { path: '/admin/profile', label: 'Quản lý Profile', icon: User },
    { path: '/admin/portfolio', label: 'Dự án (CMS)', icon: Briefcase },
    { path: '/admin/blog', label: 'Bài viết (CMS)', icon: BookOpen },
    { path: '/admin/planner', label: 'Kế hoạch việc', icon: ListTodo },
    { path: '/admin/calendar', label: 'Lịch Nội dung', icon: CalendarRange },
    { path: '/admin/ai-assistant', label: 'Trợ lý AI', icon: Bot, highlight: true },
    { path: '/admin/contacts', label: 'Liên hệ khách', icon: MessageSquare },
    { path: '/admin/settings', label: 'Cấu hình', icon: SettingsIcon },
  ];

  const isActive = (path: string) => {
    if (path === '/admin') {
      return location.pathname === '/admin';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <aside className="w-64 h-screen bg-brand-card/90 border-r border-brand-border flex flex-col shrink-0">
      {/* Brand Header */}
      <div className="p-6 border-b border-brand-border flex items-center justify-between">
        <Link to="/admin" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-cyan to-brand-violet flex items-center justify-center shadow-md">
            <span className="font-display font-bold text-white text-sm">A</span>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-white tracking-wide text-sm leading-none">CMS PORTFOLIO</span>
            <span className="text-[9px] text-brand-cyan mt-1 tracking-widest uppercase font-semibold">Workspace</span>
          </div>
        </Link>
      </div>

      {/* Menu items */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {menuItems.map(item => {
          const Icon = item.icon;
          const active = isActive(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={onCloseMobile}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                active 
                  ? 'bg-gradient-to-r from-brand-violet/25 to-brand-fuchsia/10 text-white border border-brand-violet/40' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Icon className={`w-4 h-4 ${
                active 
                  ? 'text-brand-fuchsia' 
                  : item.highlight 
                    ? 'text-brand-cyan animate-pulse' 
                    : 'text-gray-400'
              }`} />
              <span>{item.label}</span>
              {item.highlight && (
                <span className="ml-auto bg-brand-cyan/20 text-brand-cyan text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-0.5">
                  <Sparkles className="w-2 h-2" /> AI
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Button to public site */}
      <div className="p-4 border-t border-brand-border">
        <Link
          to="/"
          className="w-full py-3 px-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 text-white font-medium text-xs flex items-center justify-center gap-2 transition-all hover:bg-white/10"
        >
          <Globe className="w-3.5 h-3.5 text-brand-cyan" />
          Xem Trang Public
        </Link>
      </div>
    </aside>
  );
};
export default AdminSidebar;

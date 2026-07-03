import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Briefcase, 
  BookOpen, 
  MessageSquare, 
  ListTodo, 
  ArrowRight, 
  Plus, 
  Sparkles,
  TrendingUp, 
  Clock
} from 'lucide-react';

import { useApp } from '../../context/AppContext';

export const Dashboard: React.FC = () => {
  const { projects, blogs, tasks, calendarItems, contacts } = useApp();

  const totalProjects = projects.length;
  const totalBlogs = blogs.length;
  const totalContacts = contacts.length;
  const pendingTasks = tasks.filter(t => t.status !== 'Done');
  const recentMessages = contacts.slice(0, 3);
  const upcomingContent = calendarItems.filter(i => i.status === 'Scheduled').slice(0, 3);

  return (
    <div className="flex flex-col gap-8">
      {/* Overview Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Projects */}
        <div className="bg-brand-card border border-brand-border p-5 rounded-2xl flex items-center justify-between">
          <div className="flex flex-col gap-1.5">
            <span className="text-xs text-gray-500 font-semibold uppercase">Tổng số dự án</span>
            <span className="text-2xl font-display font-extrabold text-white">{totalProjects}</span>
            <span className="text-[10px] text-brand-cyan font-medium">Đã xuất bản Portfolio</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-brand-cyan shrink-0">
            <Briefcase className="w-5 h-5" />
          </div>
        </div>

        {/* Card 2: Blogs */}
        <div className="bg-brand-card border border-brand-border p-5 rounded-2xl flex items-center justify-between">
          <div className="flex flex-col gap-1.5">
            <span className="text-xs text-gray-500 font-semibold uppercase">Bài viết Blog</span>
            <span className="text-2xl font-display font-extrabold text-white">{totalBlogs}</span>
            <span className="text-[10px] text-brand-violet font-medium">Tip & Kiến thức chia sẻ</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-brand-violet/10 border border-brand-violet/20 flex items-center justify-center text-brand-violet shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
        </div>

        {/* Card 3: Leads/Messages */}
        <div className="bg-brand-card border border-brand-border p-5 rounded-2xl flex items-center justify-between">
          <div className="flex flex-col gap-1.5">
            <span className="text-xs text-gray-500 font-semibold uppercase">Yêu cầu hợp tác</span>
            <span className="text-2xl font-display font-extrabold text-white">{totalContacts}</span>
            <span className="text-[10px] text-emerald-400 font-medium">Hộp thư khách hàng</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
            <MessageSquare className="w-5 h-5" />
          </div>
        </div>

        {/* Card 4: Pending Tasks */}
        <div className="bg-brand-card border border-brand-border p-5 rounded-2xl flex items-center justify-between">
          <div className="flex flex-col gap-1.5">
            <span className="text-xs text-gray-500 font-semibold uppercase">Nhiệm vụ tồn đọng</span>
            <span className="text-2xl font-display font-extrabold text-white">{pendingTasks.length}</span>
            <span className="text-[10px] text-brand-fuchsia font-medium">Đang triển khai</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-brand-fuchsia/10 border border-brand-fuchsia/20 flex items-center justify-center text-brand-fuchsia shrink-0">
            <ListTodo className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Main Grid: Analytical Chart & Quick Action shortcuts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left main: simulated traffic chart */}
        <div className="lg:col-span-8 bg-brand-card border border-brand-border p-6 rounded-3xl flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Thống kê tiếp cận tuần này</h3>
              <span className="text-xs text-gray-500">Mạng xã hội và truy cập website (Reach)</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+24.5%</span>
            </div>
          </div>

          {/* Simple Vector Chart representing fake data analytics */}
          <div className="h-[220px] w-full mt-2 relative flex items-end justify-between px-2 pt-6">
            {/* Grid lines */}
            <div className="absolute inset-x-0 top-6 border-t border-white/5" />
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t border-white/5" />
            <div className="absolute inset-x-0 bottom-8 border-t border-white/5" />

            {/* Fake SVG line representing smooth traffic curves */}
            <svg className="absolute inset-x-0 bottom-8 h-[160px] w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chart-glow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Glow area */}
              <path d="M 0 100 Q 15 50 30 70 T 60 30 T 90 20 T 100 10 L 100 100 Z" fill="url(#chart-glow)" />
              {/* Purple outline line */}
              <path d="M 0 100 Q 15 50 30 70 T 60 30 T 90 20 T 100 10" fill="none" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round" />
              {/* Cyan outline line */}
              <path d="M 0 95 Q 20 60 40 45 T 80 25 T 100 15" fill="none" stroke="#06b6d4" strokeWidth="1.5" strokeDasharray="3 3" />
            </svg>

            {/* Labels and Bars */}
            {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((day, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2 relative z-10 w-full">
                <span className="text-[10px] text-gray-500 font-semibold">{day}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-6 text-[10px] text-gray-500 mt-2 font-medium border-t border-brand-border pt-4">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-violet block" />
              <span>Lượt tiếp cận video (Reels/TikTok)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-cyan block border border-dashed border-white/20" />
              <span>Truy cập tự nhiên (Organic Web)</span>
            </div>
          </div>
        </div>

        {/* Right side: Quick actions */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-brand-card border border-brand-border p-6 rounded-3xl flex flex-col gap-5">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Lối tắt thao tác nhanh</h3>
            <div className="flex flex-col gap-3">
              <Link
                to="/admin/portfolio"
                className="flex items-center gap-3 p-3.5 bg-white/5 border border-white/10 hover:border-brand-violet/40 hover:bg-brand-violet/5 rounded-xl text-xs font-semibold text-white transition-all"
              >
                <Plus className="w-4 h-4 text-brand-violet shrink-0" />
                <span>Thêm dự án Portfolio mới</span>
              </Link>
              <Link
                to="/admin/blog"
                className="flex items-center gap-3 p-3.5 bg-white/5 border border-white/10 hover:border-brand-fuchsia/40 hover:bg-brand-fuchsia/5 rounded-xl text-xs font-semibold text-white transition-all"
              >
                <Plus className="w-4 h-4 text-brand-fuchsia shrink-0" />
                <span>Viết bài blog chia sẻ mới</span>
              </Link>
              <Link
                to="/admin/planner"
                className="flex items-center gap-3 p-3.5 bg-white/5 border border-white/10 hover:border-brand-cyan/40 hover:bg-brand-cyan/5 rounded-xl text-xs font-semibold text-white transition-all"
              >
                <Plus className="w-4 h-4 text-brand-cyan shrink-0" />
                <span>Thêm nhiệm vụ Kanban mới</span>
              </Link>
              <Link
                to="/admin/ai-assistant"
                className="flex items-center gap-3 p-3.5 bg-gradient-to-r from-brand-violet to-brand-fuchsia text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-brand-violet/10 hover:opacity-90"
              >
                <Sparkles className="w-4 h-4 text-white shrink-0 animate-pulse" />
                <span>Trợ lý AI: Soạn kịch bản TikTok</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-grid: Recent Messages and Scheduled content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Messages inbox list */}
        <div className="lg:col-span-6 bg-brand-card border border-brand-border p-6 rounded-3xl flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-brand-border pb-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Yêu cầu liên hệ mới nhất</h3>
            <Link to="/admin/contacts" className="text-xs text-brand-cyan hover:text-white flex items-center gap-0.5">
              Xem tất cả
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            {recentMessages.map((msg) => (

              <Link
                key={msg.id}
                to="/admin/contacts"
                className="p-3 bg-brand-bg/50 border border-brand-border rounded-xl flex flex-col gap-1.5 hover:border-brand-violet/30 transition-colors"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white">{msg.name}</span>
                  <span className="text-[10px] text-gray-500 font-semibold">{msg.createdDate}</span>
                </div>
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-brand-fuchsia font-medium">{msg.serviceInterested}</span>
                  <span className={`px-2 py-0.5 rounded-full ${
                    msg.status === 'New' 
                      ? 'bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/20' 
                      : 'bg-white/5 text-gray-400'
                  }`}>
                    {msg.status}
                  </span>
                </div>
                <p className="text-[11px] text-gray-400 line-clamp-1 italic mt-1">"{msg.message}"</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Scheduled Content List */}
        <div className="lg:col-span-6 bg-brand-card border border-brand-border p-6 rounded-3xl flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-brand-border pb-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Lịch đăng nội dung sắp tới</h3>
            <Link to="/admin/calendar" className="text-xs text-brand-fuchsia hover:text-white flex items-center gap-0.5">
              Xem lịch biểu
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            {upcomingContent.length > 0 ? (
              upcomingContent.map(item => (
                <div
                  key={item.id}
                  className="p-3.5 bg-brand-bg/50 border border-brand-border rounded-xl flex items-center justify-between gap-4"
                >
                  <div className="flex flex-col gap-1 min-w-0">
                    <h4 className="text-xs font-bold text-white truncate">{item.title}</h4>
                    <div className="flex items-center gap-2 text-[10px] text-gray-500">
                      <span className="text-brand-cyan font-bold">[{item.platform}]</span>
                      <span>·</span>
                      <span>{item.contentType}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-brand-fuchsia bg-brand-fuchsia/10 border border-brand-fuchsia/20 px-2.5 py-1 rounded-xl shrink-0">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{item.publishDate.split('-')[2]}/{item.publishDate.split('-')[1]}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-xs text-gray-500 italic">
                Không có bài viết nào được lên lịch trước.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default Dashboard;

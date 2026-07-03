import React, { useState } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  Copy, 
  Calendar, 
  Plus, 
  BookOpen, 
  Check, 
  ChevronRight
} from 'lucide-react';

import { useApp } from '../../context/AppContext';
import { runGeneralAIChat, generateTikTokScript, generateBlogOutline } from '../../lib/aiHelper';

export const AIAssistant: React.FC = () => {
  const { addTask, addBlog, addCalendarItem } = useApp();

  const [inputMessage, setInputMessage] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
    { role: 'assistant', content: 'Chào Diệu! Hôm nay mình sẽ giúp Diệu lên kịch bản TikTok, viết caption Facebook/LinkedIn, hay brainstorming ý tưởng tiếp thị nhé. Diệu muốn viết gì hôm nay?' }
  ]);
  
  const [isTyping, setIsTyping] = useState(false);
  const [lastGeneratedContent, setLastGeneratedContent] = useState('');
  const [copySuccess, setCopySuccess] = useState(false);

  // Success notifications for integrations
  const [integrationSuccess, setIntegrationSuccess] = useState<string | null>(null);

  const promptTemplates = [
    { 
      title: 'Soạn kịch bản TikTok', 
      prompt: 'Hãy viết cho tôi kịch bản video TikTok 45s giới thiệu dòng son dưỡng thuần chay GlowUp, tone giọng nhí nhảnh Gen Z, kết hợp thử thách ăn lẩu.',
      type: 'tiktok'
    },
    { 
      title: 'Dàn ý Blog chuẩn SEO', 
      prompt: 'Viết dàn bài chi tiết chuẩn SEO cho bài viết blog chia sẻ về: "Tầm quan trọng của Personal Branding đối với Marketer trẻ".',
      type: 'blog'
    },
    { 
      title: 'Caption LinkedIn B2B', 
      prompt: 'Soạn thảo bài đăng LinkedIn chuyên nghiệp, ngắn gọn chia sẻ kinh nghiệm ứng dụng AI viết kịch bản giúp tăng 40% năng suất.',
      type: 'chat'
    },
    { 
      title: 'Ý tưởng chiến dịch Xanh', 
      prompt: 'Brainstorm 3 ý tưởng truyền thông xã hội tiếp thị xanh cho dự án giao đồ ăn hữu cơ EcoEat tại thành phố Hồ Chí Minh.',
      type: 'chat'
    }
  ];

  const handleSend = async (text: string, type: string = 'chat') => {
    if (!text.trim() || isTyping) return;

    const newMsgs = [...messages, { role: 'user' as const, content: text }];
    setMessages(newMsgs);
    setInputMessage('');
    setIsTyping(true);
    setLastGeneratedContent('');

    try {
      let reply = '';
      if (type === 'tiktok') {
        const res = await generateTikTokScript('Mỹ phẩm son dưỡng GlowUp', 'Son Dưỡng Thuần Chay', 'Nhí nhảnh Gen Z');
        reply = res.content;
      } else if (type === 'blog') {
        const res = await generateBlogOutline(text.replace('Viết dàn bài chi tiết chuẩn SEO cho bài viết blog chia sẻ về: ', ''));
        reply = res.content;
      } else {
        const res = await runGeneralAIChat(newMsgs, text);
        reply = res.content;
      }

      setMessages(prev => [...prev, { role: 'assistant' as const, content: reply }]);
      setLastGeneratedContent(reply);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'assistant' as const, content: 'Đã xảy ra lỗi kết nối. Hãy thử lại.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleCopy = () => {
    if (!lastGeneratedContent) return;
    navigator.clipboard.writeText(lastGeneratedContent);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const handleAddToPlanner = () => {
    if (!lastGeneratedContent) return;
    addTask({
      id: `task-${Date.now()}`,
      title: 'Triển khai nội dung AI vừa tạo',
      description: lastGeneratedContent.slice(0, 300) + '...',
      campaign: 'Branding Cá nhân - Phan Thị Diệu',
      priority: 'Medium',
      deadline: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0], // 2 days later
      status: 'Todo',
      checklist: [],
      aiSuggestions: 'Gợi ý từ AI: Hãy điều chỉnh kịch bản phù hợp với tệp micro-KOCs của bạn.'
    });
    triggerToast('Đã thêm vào Kế hoạch việc!');
  };

  const handleAddToCalendar = () => {
    if (!lastGeneratedContent) return;
    addCalendarItem({
      id: `cal-${Date.now()}`,
      title: 'Bài đăng MXH khởi tạo từ AI Assistant',
      platform: 'TikTok',
      contentType: 'Reel',
      publishDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0], // 3 days later
      status: 'Draft',
      caption: lastGeneratedContent.slice(0, 200) + '...',
      visualBrief: 'Quay dựng theo outline kịch bản AI đề xuất.',
      hashtags: ['AIContent', 'TikTokMarketing']
    });
    triggerToast('Đã lên lịch nháp bài đăng!');
  };

  const handleSaveToBlog = () => {
    if (!lastGeneratedContent) return;
    addBlog({
      id: `blog-${Date.now()}`,
      title: 'Bài viết nháp từ Trợ lý AI',
      slug: `nhap-bai-viet-ai-${Date.now()}`,
      category: 'AI Marketing',
      excerpt: 'Ý tưởng bài viết được lên cấu trúc tự động bởi trợ lý AI.',
      content: lastGeneratedContent,
      coverImage: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&auto=format&fit=crop&q=80',
      author: {
        name: 'Phan Thị Diệu',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
      },
      date: new Date().toLocaleDateString('vi-VN'),
      readTime: '5 phút'
    });
    triggerToast('Đã lưu bài viết nháp thành công!');
  };

  const triggerToast = (msg: string) => {
    setIntegrationSuccess(msg);
    setTimeout(() => setIntegrationSuccess(null), 3000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative pb-20">
      
      {/* Toast notifications */}
      {integrationSuccess && (
        <div className="fixed bottom-6 right-6 bg-emerald-500 text-white font-bold text-xs px-4 py-3 rounded-xl shadow-lg z-50 flex items-center gap-2">
          <span>✓ {integrationSuccess}</span>
        </div>
      )}

      {/* Left Column: Chat Area */}
      <div className="lg:col-span-8 bg-brand-card border border-brand-border rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[560px]">
        {/* Chat Header */}
        <div className="bg-brand-bg/60 border-b border-brand-border px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-cyan to-brand-violet flex items-center justify-center text-white">
              <Bot className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white leading-tight">Dieu's AI Assistant</h3>
              <span className="text-[10px] text-brand-cyan font-semibold flex items-center gap-1 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Đang trực tuyến | Chế độ nâng cao
              </span>
            </div>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4 scrollbar-thin">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] text-xs md:text-sm leading-relaxed p-4 rounded-2xl whitespace-pre-line ${
                  msg.role === 'user'
                    ? 'bg-brand-violet text-white rounded-tr-none'
                    : 'bg-white/5 border border-white/8 text-gray-200 rounded-tl-none'
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white/5 border border-white/8 text-gray-400 text-xs p-4 rounded-2xl rounded-tl-none flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}
        </div>

        {/* Chat input footer */}
        <div className="p-4 border-t border-brand-border bg-brand-bg/85 flex gap-3">
          <input
            type="text"
            placeholder="Mô tả nội dung bạn muốn AI lập kịch bản hoặc lên kế hoạch..."
            value={inputMessage}
            onChange={e => setInputMessage(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend(inputMessage)}
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-brand-cyan/50 focus:bg-white/10 transition-all"
          />
          <button
            onClick={() => handleSend(inputMessage)}
            className="p-3 rounded-xl bg-gradient-to-r from-brand-violet to-brand-fuchsia text-white hover:opacity-90 active:scale-95 transition-all cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Right Column: Prompt templates & CMS Action integration */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        
        {/* Prompt Templates */}
        <div className="bg-brand-card border border-brand-border p-6 rounded-3xl flex flex-col gap-4">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Mẫu prompt chuyên sâu</h3>
          <div className="flex flex-col gap-3">
            {promptTemplates.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(item.prompt, item.type)}
                className="text-left bg-white/5 border border-white/10 hover:border-brand-cyan/40 hover:bg-brand-cyan/5 p-3 rounded-xl transition-all flex items-start gap-2.5 cursor-pointer text-xs"
              >
                <ChevronRight className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span className="font-bold text-white leading-tight">{item.title}</span>
                  <span className="text-[10px] text-gray-500 mt-1 line-clamp-1">{item.prompt}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Integration Actions */}
        {lastGeneratedContent && (
          <div className="bg-brand-card border border-brand-border p-6 rounded-3xl flex flex-col gap-4 animate-fade-in">
            <h3 className="text-xs font-bold text-brand-fuchsia uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Đồng bộ vào CMS
            </h3>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              Bạn có thể sao chép văn bản vừa tạo hoặc đẩy trực tiếp vào các phân khu quản trị của website.
            </p>

            <div className="flex flex-col gap-2.5">
              {/* Copy */}
              <button
                onClick={handleCopy}
                className="w-full py-2.5 px-3.5 bg-white/5 border border-white/10 hover:border-white/20 text-white font-bold text-xs rounded-xl flex items-center gap-2 transition-all cursor-pointer"
              >
                {copySuccess ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-brand-cyan" />}
                <span>{copySuccess ? 'Đã copy vào Clipboard!' : 'Copy nội dung'}</span>
              </button>
              {/* Save to Planner */}
              <button
                onClick={handleAddToPlanner}
                className="w-full py-2.5 px-3.5 bg-white/5 border border-white/10 hover:border-white/20 text-white font-bold text-xs rounded-xl flex items-center gap-2 transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4 text-brand-violet" />
                <span>Đẩy vào Kế hoạch việc</span>
              </button>
              {/* Save to Calendar */}
              <button
                onClick={handleAddToCalendar}
                className="w-full py-2.5 px-3.5 bg-white/5 border border-white/10 hover:border-white/20 text-white font-bold text-xs rounded-xl flex items-center gap-2 transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-brand-pink" />
                <span>Đăng vào Lịch biên tập</span>
              </button>
              {/* Save to Blog */}
              <button
                onClick={handleSaveToBlog}
                className="w-full py-2.5 px-3.5 bg-white/5 border border-white/10 hover:border-white/20 text-white font-bold text-xs rounded-xl flex items-center gap-2 transition-all cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-emerald-400" />
                <span>Lưu nháp vào Blog CMS</span>
              </button>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
export default AIAssistant;

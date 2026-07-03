import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Sparkles, 
  Send, 
  TrendingUp, 
  Video, 
  Award, 
  Linkedin, 
  Facebook, 
  MessageSquare,
  Bot,
  CheckCircle,
  Play
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { runGeneralAIChat } from '../../lib/aiHelper';
import { budgetRanges, servicesList } from '../../data/contactData';

export const Home: React.FC = () => {
  const { profile, projects, addContactMessage } = useApp();

  // AI Assistant Teaser State
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
    { role: 'assistant', content: 'Xin chào! Mình là Trợ lý AI của Diệu. Bạn muốn tìm hiểu gì về kỹ năng marketing, dự án video ngắn TikTok hay các dịch vụ viết content của Diệu?' }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  // Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    serviceInterested: 'Content Strategy' as any,
    budget: budgetRanges[1],
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Quick Chat Prompts
  const quickPrompts = [
    'Xem kịch bản TikTok mẫu',
    'Kinh nghiệm làm Video Marketing',
    'Các dự án nổi bật nhất'
  ];

  const handleSendPrompt = async (text: string) => {
    if (!text.trim() || isTyping) return;
    
    // Add user message
    const newMsgs = [...chatMessages, { role: 'user' as const, content: text }];
    setChatMessages(newMsgs);
    setChatInput('');
    setIsTyping(true);

    try {
      const response = await runGeneralAIChat(newMsgs, text);
      setChatMessages(prev => [...prev, { role: 'assistant' as const, content: response.content }]);
    } catch (e) {
      setChatMessages(prev => [...prev, { role: 'assistant' as const, content: 'Xin lỗi, trợ lý AI đang quá tải. Bạn hãy thử lại sau nhé!' }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    addContactMessage(formData);
    setFormSubmitted(true);
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        company: '',
        serviceInterested: 'Content Strategy',
        budget: budgetRanges[1],
        message: ''
      });
      setFormSubmitted(false);
    }, 4000);
  };

  // Get 3 featured projects
  const featuredProjects = projects.filter(p => p.isFeatured).slice(0, 3);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } }
  };

  return (
    <div className="flex flex-col w-full pb-20">
      {/* Hero Section */}
      <section className="relative px-4 md:px-8 pt-12 md:pt-24 pb-16 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left column info */}
        <motion.div 
          className="lg:col-span-7 flex flex-col gap-6"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Active status badge */}
          <div className="inline-flex items-center gap-2 self-start bg-brand-violet/10 border border-brand-violet/30 px-3.5 py-1.5 rounded-full text-xs font-semibold text-brand-violet shadow-sm shadow-brand-violet/10">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Đang nhận dự án Freelance / Tìm kiếm cơ hội mới
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight leading-[1.1] text-glow">
            Xin chào, mình là <br />
            <span className="gradient-text-primary">{profile.name}</span>
          </h1>

          <h2 className="text-lg md:text-xl font-semibold text-gray-200">
            {profile.title}
          </h2>

          <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-2xl">
            {profile.bio}
          </p>

          {/* Call to Actions */}
          <div className="flex flex-wrap items-center gap-4 mt-2">
            <Link
              to="/portfolio"
              className="px-6 py-3.5 bg-gradient-to-r from-brand-violet via-brand-pink to-brand-fuchsia hover:shadow-xl hover:shadow-brand-violet/30 rounded-2xl text-white font-bold text-sm transition-all flex items-center gap-2 group"
            >
              Xem Dự Án Sáng Tạo
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="#contact"
              className="px-6 py-3.5 bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 rounded-2xl text-white font-bold text-sm transition-all flex items-center gap-2"
            >
              Liên Hệ Hợp Tác
            </a>
          </div>

          {/* Social connections */}
          <div className="flex items-center gap-6 mt-4">
            <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">Kết nối với Diệu:</span>
            <div className="flex items-center gap-3">
              <a href={profile.socials.tiktok} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" title="TikTok Profile">
                <span className="font-bold text-sm">𝞃 TikTok</span>
              </a>
              <span className="text-gray-700">|</span>
              <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors flex items-center gap-1" title="LinkedIn Profile">
                <Linkedin className="w-4 h-4" />
                <span className="text-sm">LinkedIn</span>
              </a>
              <span className="text-gray-700">|</span>
              <a href={profile.socials.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors flex items-center gap-1" title="Facebook Profile">
                <Facebook className="w-4 h-4" />
                <span className="text-sm">Facebook</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right column: Beautiful portrait card */}
        <motion.div 
          className="lg:col-span-5 flex justify-center relative"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Radial light glow under portrait */}
          <div className="absolute inset-0 bg-brand-violet/20 blur-[100px] rounded-full scale-75" />
          
          <div className="relative group w-full max-w-[380px]">
            {/* Outline gradient animation */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-violet via-brand-pink to-brand-cyan rounded-3xl opacity-60 blur-md group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Visual Container */}
            <div className="relative bg-brand-card rounded-3xl overflow-hidden border border-white/10 p-3 shadow-2xl">
              <img
                src={profile.avatar}
                alt={profile.name}
                className="w-full h-[400px] object-cover rounded-2xl filter brightness-95 group-hover:scale-[1.02] transition-transform duration-500"
              />
              {/* Overlay card */}
              <div className="absolute bottom-6 left-6 right-6 glass-effect p-4 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-fuchsia/20 flex items-center justify-center border border-brand-fuchsia/30">
                  <Play className="w-4 h-4 text-brand-fuchsia fill-brand-fuchsia" />
                </div>
                <div>
                  <h4 className="text-white text-xs font-bold leading-tight">Short-form Video Master</h4>
                  <p className="text-[10px] text-gray-400 mt-0.5">Xây dựng kênh TikTok 250K+ followers</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="px-4 md:px-8 py-12 border-y border-brand-border bg-brand-card/20 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex flex-col items-center justify-center text-center">
            <span className="text-3xl md:text-4xl font-display font-extrabold text-white">3+ Năm</span>
            <span className="text-xs text-gray-400 mt-2 font-medium tracking-wide uppercase">Thực chiến Marketing</span>
          </div>
          <div className="flex flex-col items-center justify-center text-center">
            <span className="text-3xl md:text-4xl font-display font-extrabold text-brand-fuchsia">40+</span>
            <span className="text-xs text-gray-400 mt-2 font-medium tracking-wide uppercase">Chiến dịch hoàn tất</span>
          </div>
          <div className="flex flex-col items-center justify-center text-center">
            <span className="text-3xl md:text-4xl font-display font-extrabold text-brand-cyan">100M+</span>
            <span className="text-xs text-gray-400 mt-2 font-medium tracking-wide uppercase">Lượt tiếp cận (Reach)</span>
          </div>
          <div className="flex flex-col items-center justify-center text-center">
            <span className="text-3xl md:text-4xl font-display font-extrabold text-brand-violet">30+</span>
            <span className="text-xs text-gray-400 mt-2 font-medium tracking-wide uppercase">Thương hiệu đồng hành</span>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="px-4 md:px-8 py-20 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h3 className="text-xs font-bold text-brand-cyan uppercase tracking-wider mb-2">Chiến dịch nổi bật</h3>
            <h2 className="text-2xl md:text-4xl font-display font-bold text-white leading-tight">Dự án đã làm <br />nên thương hiệu</h2>
          </div>
          <Link to="/portfolio" className="text-sm font-semibold text-brand-fuchsia hover:text-white flex items-center gap-1 group transition-colors">
            Xem tất cả dự án
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* Project grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {featuredProjects.map(project => (
            <motion.div 
              key={project.id} 
              className="bg-brand-card border border-brand-border rounded-2xl overflow-hidden hover:border-brand-violet/50 hover:shadow-lg hover:shadow-brand-violet/5 transition-all group flex flex-col h-full"
              variants={itemVariants}
            >
              {/* Thumbnail image wrapper */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-brand-bg/85 backdrop-blur-sm text-brand-cyan text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider border border-white/5">
                  {project.category}
                </span>
              </div>

              {/* Info content */}
              <div className="p-6 flex flex-col flex-1 gap-4">
                <div className="flex flex-col gap-2">
                  <h4 className="text-xs font-medium text-gray-500">Khách hàng: {project.client}</h4>
                  <h3 className="text-base md:text-lg font-bold text-white group-hover:text-brand-violet transition-colors line-clamp-1">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-xs md:text-sm line-clamp-3 leading-relaxed">
                    {project.shortDesc}
                  </p>
                </div>

                {/* Key metric highlights */}
                <div className="bg-brand-bg/60 border border-brand-border/60 rounded-xl p-3 flex flex-col gap-1 mt-auto">
                  <span className="text-[10px] text-gray-500 uppercase font-semibold">Kết quả nổi bật:</span>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-white">{project.metrics[0].value}</span>
                    <span className="text-[9px] text-emerald-400 font-medium">{project.metrics[0].label}</span>
                  </div>
                </div>

                {/* Direct Link */}
                <Link
                  to={`/portfolio/${project.slug}`}
                  className="text-xs font-bold text-white border-t border-brand-border pt-4 flex items-center justify-between group-hover:text-brand-fuchsia transition-colors"
                >
                  Xem Case Study Chi Tiết
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Services Section */}
      <section className="px-4 md:px-8 py-20 bg-brand-card/10 border-t border-brand-border relative">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h3 className="text-xs font-bold text-brand-fuchsia uppercase tracking-wider mb-2">Giá trị mang lại</h3>
            <h2 className="text-2xl md:text-4xl font-display font-bold text-white leading-tight">Dịch Vụ Chuyên Nghiệp</h2>
            <p className="text-gray-400 text-xs md:text-sm mt-3 leading-relaxed">
              Giải pháp tiếp thị toàn diện từ xây dựng phễu nội dung đến tối ưu hóa độ phủ thương hiệu bằng video ngắn và trí tuệ nhân tạo.
            </p>
          </div>

          {/* Services cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Service 1: Content Strategy */}
            <div className="bg-brand-card border border-brand-border p-6 rounded-2xl hover:border-brand-cyan/40 hover:shadow-lg hover:shadow-brand-cyan/5 transition-all flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-brand-cyan">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white">Content Strategy</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Thiết lập phễu nội dung đa kênh, phân tích hành vi khách hàng mục tiêu và xây dựng bộ lịch đăng bài chi tiết.
              </p>
            </div>

            {/* Service 2: Short-form Video */}
            <div className="bg-brand-card border border-brand-border p-6 rounded-2xl hover:border-brand-fuchsia/40 hover:shadow-lg hover:shadow-brand-fuchsia/5 transition-all flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-brand-fuchsia/10 border border-brand-fuchsia/20 flex items-center justify-center text-brand-fuchsia">
                <Video className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white">Video Production</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Sản xuất trọn gói video ngắn (TikTok/Reels/Shorts) chuẩn SEO, từ kịch bản giật gân đến edit hậu kỳ CapCut cực cuốn.
              </p>
            </div>

            {/* Service 3: Copywriting */}
            <div className="bg-brand-card border border-brand-border p-6 rounded-2xl hover:border-brand-violet/40 hover:shadow-lg hover:shadow-brand-violet/5 transition-all flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-brand-violet/10 border border-brand-violet/20 flex items-center justify-center text-brand-violet">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white">AI Copywriting</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Sáng tạo nội dung bài PR chuẩn SEO, kịch bản landing page bán hàng bằng việc ứng dụng trí tuệ nhân tạo (AI) tăng tốc hiệu suất.
              </p>
            </div>

            {/* Service 4: Personal Branding */}
            <div className="bg-brand-card border border-brand-border p-6 rounded-2xl hover:border-brand-pink/40 hover:shadow-lg hover:shadow-brand-pink/5 transition-all flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-brand-pink/10 border border-brand-pink/20 flex items-center justify-center text-brand-pink">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white">Personal Branding</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Định hình phong cách lãnh đạo (Thought Leadership) trên LinkedIn/TikTok cho chuyên gia, tăng uy tín thu hút đầu tư.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Assistant Simulated Chatbox Section */}
      <section className="px-4 md:px-8 py-20 max-w-5xl mx-auto w-full relative">
        {/* Glow behind chatbox */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand-cyan/10 blur-[130px] rounded-full pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Text introduce */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="inline-flex items-center gap-1.5 self-start bg-brand-cyan/10 border border-brand-cyan/30 px-3 py-1 rounded-full text-xs font-semibold text-brand-cyan">
              <Sparkles className="w-3 h-3 text-brand-cyan animate-pulse" />
              AI Assistant Center
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-white leading-tight">
              Trò Chuyện Với Trợ Lý AI Của Diệu
            </h2>
            <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
              Hãy đặt câu hỏi bất kỳ để tìm hiểu nhanh về quy trình làm việc, năng lực thực chiến, các dự án trước đây của Diệu. Trợ lý AI sẽ tự động phân tích dữ liệu và phản hồi bạn ngay lập tức!
            </p>
            <div className="flex flex-col gap-2 mt-2">
              <span className="text-xs text-gray-500 font-semibold uppercase">Mẫu câu hỏi sẵn có:</span>
              <div className="flex flex-col gap-2">
                {quickPrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendPrompt(prompt)}
                    className="text-left text-xs text-gray-300 bg-white/5 border border-white/10 hover:border-brand-cyan/50 hover:bg-brand-cyan/5 px-4 py-2.5 rounded-xl transition-all cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Simulated Chat Box interface */}
          <div className="lg:col-span-7 bg-brand-card/90 border border-brand-border rounded-2xl overflow-hidden shadow-2xl flex flex-col h-[400px]">
            {/* Header chatbox */}
            <div className="bg-brand-bg/80 border-b border-brand-border px-4 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-cyan to-brand-violet flex items-center justify-center text-white">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white leading-tight">Dieu's AI Marketer</h4>
                  <span className="text-[10px] text-brand-cyan font-medium flex items-center gap-1 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Online | Sẵn sàng hỗ trợ
                  </span>
                </div>
              </div>
            </div>

            {/* Message Body */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3.5 scrollbar-thin">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] text-xs leading-relaxed p-3.5 rounded-2xl whitespace-pre-line ${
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
                  <div className="bg-white/5 border border-white/8 text-gray-400 text-xs p-3.5 rounded-2xl rounded-tl-none flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
            </div>

            {/* Input Footer */}
            <div className="p-3 border-t border-brand-border bg-brand-bg/85 flex gap-2">
              <input
                type="text"
                placeholder="Nhập câu hỏi của bạn tại đây..."
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSendPrompt(chatInput)}
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-brand-cyan/50 focus:bg-white/10 transition-all"
              />
              <button
                onClick={() => handleSendPrompt(chatInput)}
                className="p-2.5 rounded-xl bg-gradient-to-r from-brand-violet to-brand-fuchsia text-white hover:opacity-90 active:scale-95 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-4 md:px-8 py-20 bg-brand-card/30 border-t border-brand-border">
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h3 className="text-xs font-bold text-brand-violet uppercase tracking-wider mb-2">Đăng ký tư vấn</h3>
            <h2 className="text-2xl md:text-4xl font-display font-bold text-white">Bắt đầu câu chuyện thương hiệu của bạn</h2>
            <p className="text-gray-400 text-xs md:text-sm mt-3 leading-relaxed">
              Bạn đang tìm kiếm chiến dịch video ngắn viral, xây dựng thương hiệu cá nhân hay tư vấn chiến lược tiếp thị xanh? Hãy để lại thông tin, Diệu sẽ phản hồi ngay sau 24h.
            </p>
          </div>

          {/* Form container */}
          <div className="bg-brand-card border border-brand-border p-6 md:p-8 rounded-3xl shadow-xl">
            {formSubmitted ? (
              <div className="text-center py-12 flex flex-col items-center gap-4 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-500/10">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-white">Gửi thông tin thành công!</h3>
                <p className="text-sm text-gray-400 max-w-md">
                  Cảm ơn bạn đã quan tâm. Thông tin của bạn đã được chuyển tới hệ thống quản trị của Diệu. Diệu sẽ liên lạc với bạn sớm nhất có thể.
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs text-gray-400 font-semibold uppercase">Họ và Tên <span className="text-brand-fuchsia">*</span></label>
                  <input
                    type="text"
                    required
                    placeholder="Nguyễn Văn A"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-brand-violet/50 focus:bg-white/10 transition-all"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs text-gray-400 font-semibold uppercase">Địa chỉ Email <span className="text-brand-fuchsia">*</span></label>
                  <input
                    type="email"
                    required
                    placeholder="nguyenvana@gmail.com"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-brand-violet/50 focus:bg-white/10 transition-all"
                  />
                </div>

                {/* Company */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs text-gray-400 font-semibold uppercase">Công ty / Thương hiệu</label>
                  <input
                    type="text"
                    placeholder="GlowUp Cosmetics (Không bắt buộc)"
                    value={formData.company}
                    onChange={e => setFormData({ ...formData, company: e.target.value })}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-brand-violet/50 focus:bg-white/10 transition-all"
                  />
                </div>

                {/* Serviceinterested select */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs text-gray-400 font-semibold uppercase">Dịch vụ quan tâm</label>
                  <select
                    value={formData.serviceInterested}
                    onChange={e => setFormData({ ...formData, serviceInterested: e.target.value as any })}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-violet/50 focus:bg-white/10 transition-all cursor-pointer"
                  >
                    {servicesList.map(s => (
                      <option key={s.id} value={s.id} className="bg-brand-card text-white">
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Budget range select */}
                <div className="md:col-span-2 flex flex-col gap-2">
                  <label className="text-xs text-gray-400 font-semibold uppercase">Ngân sách dự kiến</label>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-1">
                    {budgetRanges.map((range, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setFormData({ ...formData, budget: range })}
                        className={`py-2 px-3 rounded-xl border text-[10px] font-semibold text-center transition-all cursor-pointer ${
                          formData.budget === range
                            ? 'bg-brand-violet border-brand-violet text-white glow-violet'
                            : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/20'
                        }`}
                      >
                        {range.replace(' VND', '')}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div className="md:col-span-2 flex flex-col gap-2">
                  <label className="text-xs text-gray-400 font-semibold uppercase">Nội dung yêu cầu / Lời nhắn <span className="text-brand-fuchsia">*</span></label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Mô tả sơ lược về sản phẩm, chiến dịch và các mục tiêu bạn muốn đạt được cùng Diệu..."
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-brand-violet/50 focus:bg-white/10 transition-all resize-none"
                  />
                </div>

                {/* Submit button */}
                <div className="md:col-span-2 flex justify-end mt-2">
                  <button
                    type="submit"
                    className="px-8 py-3.5 bg-gradient-to-r from-brand-violet to-brand-fuchsia text-white font-bold text-xs rounded-xl hover:shadow-lg hover:shadow-brand-violet/20 transition-all cursor-pointer flex items-center gap-2"
                  >
                    Gửi yêu cầu hợp tác
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
export default Home;

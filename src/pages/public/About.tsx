import React from 'react';
import { 
  Award, 
  Mail, 
  Download, 
  Compass, 
  Video, 
  Bot, 
  Sparkles, 
  ClipboardList, 
  BarChart3
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const About: React.FC = () => {
  const { profile } = useApp();

  // Helper to render appropriate tool icons dynamically
  const getToolIcon = (iconName: string) => {
    switch (iconName) {
      case 'Compass': return <Compass className="w-5 h-5 text-brand-cyan" />;
      case 'Video': return <Video className="w-5 h-5 text-brand-fuchsia" />;
      case 'Bot': return <Bot className="w-5 h-5 text-brand-violet" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-brand-pink" />;
      case 'ClipboardList': return <ClipboardList className="w-5 h-5 text-amber-400" />;
      case 'BarChart3': return <BarChart3 className="w-5 h-5 text-emerald-400" />;
      default: return <Sparkles className="w-5 h-5 text-brand-violet" />;
    }
  };


  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20 w-full flex flex-col gap-20">
      {/* Intro section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Profile image with neon frame */}
        <div className="lg:col-span-5 flex justify-center relative">
          <div className="absolute inset-0 bg-brand-fuchsia/15 blur-[80px] rounded-full scale-75" />
          <div className="relative group w-full max-w-[340px]">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-fuchsia to-brand-violet rounded-3xl opacity-50 blur-sm" />
            <div className="relative bg-brand-card rounded-3xl p-2.5 border border-white/10 overflow-hidden shadow-2xl">
              <img
                src={profile.avatar}
                alt={profile.name}
                className="w-full h-[440px] object-cover rounded-2xl filter brightness-95"
              />
            </div>
          </div>
        </div>

        {/* Text biography */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          <div className="inline-flex items-center gap-1.5 self-start bg-brand-violet/10 border border-brand-violet/30 px-3 py-1 rounded-full text-xs font-semibold text-brand-violet">
            Hồ sơ cá nhân
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white tracking-tight text-glow">
            Kỷ nguyên số cần <br />
            <span className="gradient-text-primary">Những câu chuyện đột phá</span>
          </h2>
          <p className="text-gray-300 text-sm md:text-base leading-relaxed">
            {profile.detailedBio}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-brand-border pt-6 mt-2 text-xs md:text-sm text-gray-400">
            <div className="flex items-center gap-3">
              <span className="text-gray-500 font-bold uppercase text-[10px] w-24">Sinh năm:</span>
              <span className="text-white font-medium">{profile.birthYear} (Gen Z)</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-gray-500 font-bold uppercase text-[10px] w-24">Quốc tịch:</span>
              <span className="text-white font-medium">Việt Nam</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-gray-500 font-bold uppercase text-[10px] w-24">Nơi làm việc:</span>
              <span className="text-white font-medium">{profile.location.split(',')[0]}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-gray-500 font-bold uppercase text-[10px] w-24">Ngoại ngữ:</span>
              <span className="text-white font-medium">Tiếng Việt, Tiếng Anh (IELTS 7.0)</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 mt-4">
            <a
              href={profile.cvUrl}
              className="px-5 py-3 bg-gradient-to-r from-brand-violet to-brand-fuchsia hover:shadow-lg hover:shadow-brand-violet/20 rounded-xl text-white font-bold text-xs transition-all flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Tải hồ sơ năng lực (CV)
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="px-5 py-3 bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 rounded-xl text-white font-bold text-xs transition-all flex items-center gap-2"
            >
              <Mail className="w-4 h-4 text-brand-cyan" />
              Gửi email trực tiếp
            </a>
          </div>
        </div>
      </section>

      {/* Skills Grid Section */}
      <section className="flex flex-col gap-8">
        <div className="text-center max-w-xl mx-auto">
          <h3 className="text-xs font-bold text-brand-cyan uppercase tracking-wider mb-2">Chuyên môn thực chiến</h3>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white">Bộ Kỹ Năng Đột Phá</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-4">
          {/* Strategic Skills */}
          <div className="bg-brand-card border border-brand-border p-6 rounded-2xl flex flex-col gap-6">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-brand-border pb-3 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-cyan shadow-sm shadow-brand-cyan" />
              Strategic (Chiến lược)
            </h3>
            <div className="flex flex-col gap-4">
              {profile.skills.filter(s => s.category === 'Strategic').map((skill, idx) => (
                <div key={idx} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-300 font-semibold">{skill.name}</span>
                    <span className="text-brand-cyan font-bold">{skill.level}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-brand-bg rounded-full overflow-hidden border border-white/5">
                    <div className="h-full bg-brand-cyan rounded-full" style={{ width: `${skill.level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Creative Skills */}
          <div className="bg-brand-card border border-brand-border p-6 rounded-2xl flex flex-col gap-6">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-brand-border pb-3 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-fuchsia shadow-sm shadow-brand-fuchsia" />
              Creative (Sáng tạo)
            </h3>
            <div className="flex flex-col gap-4">
              {profile.skills.filter(s => s.category === 'Creative').map((skill, idx) => (
                <div key={idx} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-300 font-semibold">{skill.name}</span>
                    <span className="text-brand-fuchsia font-bold">{skill.level}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-brand-bg rounded-full overflow-hidden border border-white/5">
                    <div className="h-full bg-brand-fuchsia rounded-full" style={{ width: `${skill.level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div className="bg-brand-card border border-brand-border p-6 rounded-2xl flex flex-col gap-6">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-brand-border pb-3 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-violet shadow-sm shadow-brand-violet" />
              Technical (Kỹ thuật)
            </h3>
            <div className="flex flex-col gap-4">
              {profile.skills.filter(s => s.category === 'Technical').map((skill, idx) => (
                <div key={idx} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-300 font-semibold">{skill.name}</span>
                    <span className="text-brand-violet font-bold">{skill.level}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-brand-bg rounded-full overflow-hidden border border-white/5">
                    <div className="h-full bg-brand-violet rounded-full" style={{ width: `${skill.level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tools Stack Section */}
      <section className="flex flex-col gap-8 bg-brand-card/25 border border-brand-border p-8 rounded-3xl">
        <div className="flex flex-col gap-2 max-w-lg">
          <h3 className="text-xs font-bold text-brand-fuchsia uppercase tracking-wider">Hệ thống công cụ</h3>
          <h2 className="text-2xl font-display font-bold text-white">Trang thiết bị & Phần mềm chuyên dụng</h2>
          <p className="text-gray-400 text-xs mt-1">
            Bộ công cụ hỗ trợ quá trình nghiên cứu phân tích dữ liệu, sản xuất hình ảnh/video chất lượng cao và tự động hóa quy trình sáng tạo bằng AI.
          </p>
        </div>

        {/* Tools grid */}
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-4 mt-2">
          {profile.tools.map((tool, idx) => (
            <div key={idx} className="bg-brand-card/90 border border-brand-border/60 p-4 rounded-xl flex items-center gap-3 hover:border-brand-violet/40 transition-colors">
              <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                {getToolIcon(tool.icon)}
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-white">{tool.name.split(' & ')[0]}</span>
                <span className="text-[9px] text-gray-500 font-medium uppercase mt-0.5">{tool.category}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Career Timeline Section */}
      <section className="flex flex-col gap-8 max-w-4xl mx-auto w-full">
        <div className="text-center max-w-xl mx-auto">
          <h3 className="text-xs font-bold text-brand-violet uppercase tracking-wider mb-2">Hành trình phát triển</h3>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white">Kinh Nghiệm Thực Chiến</h2>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l-2 border-brand-border ml-4 md:ml-32 mt-8 flex flex-col gap-12">
          {profile.experiences.map((exp, idx) => (
            <div key={idx} className="relative pl-6 md:pl-8">
              {/* Colored node on timeline */}
              <div className="absolute left-[-9px] top-1 w-4.5 h-4.5 rounded-full bg-brand-bg border-4 border-brand-violet" />
              
              {/* Period marker on side */}
              <div className="hidden md:block absolute left-[-150px] top-0.5 w-[120px] text-right">
                <span className="text-xs font-bold text-brand-cyan bg-brand-cyan/10 border border-brand-cyan/20 px-3 py-1 rounded-full">
                  {exp.period}
                </span>
              </div>

              {/* Box Info */}
              <div className="bg-brand-card border border-brand-border p-6 rounded-2xl hover:border-brand-violet/30 transition-colors flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <span className="md:hidden text-xs font-bold text-brand-cyan mb-1">{exp.period}</span>
                  <h3 className="text-base md:text-lg font-bold text-white">{exp.role}</h3>
                  <h4 className="text-xs font-semibold text-brand-fuchsia">{exp.company}</h4>
                </div>
                
                {/* Description bullet points */}
                <ul className="flex flex-col gap-2 text-xs md:text-sm text-gray-400 leading-relaxed list-disc pl-4">
                  {exp.description.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Certificates Section */}
      <section className="flex flex-col gap-8">
        <div className="text-center max-w-xl mx-auto">
          <h3 className="text-xs font-bold text-brand-cyan uppercase tracking-wider mb-2">Bảo chứng năng lực</h3>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white">Chứng Chỉ Quốc Tế</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mt-4">
          {profile.certificates.map((cert, idx) => (
            <div key={idx} className="bg-brand-card border border-brand-border p-6 rounded-2xl flex flex-col justify-between hover:border-brand-cyan/30 transition-colors gap-6">
              <div className="flex flex-col gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-brand-cyan">
                  <Award className="w-5.5 h-5.5" />
                </div>
                <h3 className="text-xs md:text-sm font-bold text-white leading-snug">{cert.name}</h3>
              </div>
              <div className="flex items-center justify-between border-t border-brand-border pt-4 text-[10px] text-gray-500 font-semibold uppercase">
                <span>{cert.issuer}</span>
                <span className="text-brand-cyan">{cert.year}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
export default About;

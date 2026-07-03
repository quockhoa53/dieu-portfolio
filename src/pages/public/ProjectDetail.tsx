import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Building, ChevronRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';


export const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { projects } = useApp();
  const navigate = useNavigate();

  const project = projects.find(p => p.slug === slug);

  if (!project) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center flex flex-col items-center gap-4">
        <h2 className="text-2xl font-bold text-white">Không tìm thấy dự án</h2>
        <p className="text-gray-400">Dự án yêu cầu không tồn tại hoặc đã bị xóa.</p>
        <Link to="/portfolio" className="px-5 py-2.5 bg-brand-violet rounded-xl text-white font-bold text-xs">
          Quay lại Portfolio
        </Link>
      </div>
    );
  }

  // Get 2 related projects (same category or not this project)
  const relatedProjects = projects
    .filter(p => p.id !== project.id && (p.category === project.category || p.isFeatured))
    .slice(0, 2);

  return (
    <div className="w-full pb-20">
      {/* Top Banner / Hero Image */}
      <div className="relative h-[250px] md:h-[450px] overflow-hidden">
        {/* Background dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/50 to-transparent z-10" />
        <img
          src={project.thumbnail}
          alt={project.title}
          className="w-full h-full object-cover filter brightness-50"
        />
        
        {/* Breadcrumb & Navigation */}
        <div className="absolute top-6 left-4 md:left-8 z-20 flex items-center gap-2 text-xs md:text-sm text-gray-300">
          <Link to="/portfolio" className="hover:text-white transition-colors">Dự án</Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
          <span className="text-gray-500 truncate max-w-[200px]">{project.title}</span>
        </div>
      </div>

      {/* Case study body */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-[-60px] md:mt-[-120px] relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left main content col */}
        <div className="lg:col-span-8 flex flex-col gap-10">
          {/* Header titles */}
          <div className="flex flex-col gap-4">
            <span className="bg-brand-cyan/20 border border-brand-cyan/30 text-brand-cyan text-xs font-bold px-3 py-1 rounded-full self-start uppercase tracking-wider">
              {project.category}
            </span>
            <h1 className="text-2xl md:text-4xl font-display font-extrabold text-white leading-tight">
              {project.title}
            </h1>
            <p className="text-gray-300 text-sm md:text-base leading-relaxed font-medium border-l-4 border-brand-violet pl-4">
              {project.shortDesc}
            </p>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-brand-card border border-brand-border p-6 rounded-2xl">
            {project.metrics.map((metric, idx) => (
              <div key={idx} className="flex flex-col gap-1 text-center sm:text-left">
                <span className="text-2xl font-display font-extrabold text-white">{metric.value}</span>
                <span className="text-[10px] text-brand-cyan font-semibold uppercase tracking-wider">{metric.label}</span>
                <span className="text-[9px] text-emerald-400 mt-0.5">{metric.change}</span>
              </div>
            ))}
          </div>

          {/* Section details */}
          <div className="flex flex-col gap-8 text-xs md:text-sm text-gray-300 leading-relaxed">
            {/* Objective */}
            <div className="flex flex-col gap-3">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-violet" />
                Mục tiêu chiến dịch (Objectives)
              </h3>
              <p>{project.objective}</p>
            </div>

            {/* Challenge */}
            <div className="flex flex-col gap-3">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-pink" />
                Thách thức khó khăn (Challenges)
              </h3>
              <p>{project.challenge}</p>
            </div>

            {/* Strategy */}
            <div className="flex flex-col gap-3">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-cyan" />
                Giải pháp & Chiến lược (Strategy)
              </h3>
              <p>{project.strategy}</p>
            </div>

            {/* Execution */}
            <div className="flex flex-col gap-3">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                Quá trình triển khai thực hiện (Execution)
              </h3>
              <p>{project.execution}</p>
            </div>

            {/* Result Description */}
            <div className="flex flex-col gap-3 bg-brand-card/35 border border-brand-border p-6 rounded-2xl">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Kết quả & Bài học kinh nghiệm (Results)
              </h3>
              <p>{project.resultDesc}</p>
            </div>
          </div>

          {/* Photo gallery */}
          {project.gallery && project.gallery.length > 0 && (
            <div className="flex flex-col gap-4">
              <h3 className="text-base font-bold text-white uppercase tracking-wider">Hình ảnh tư liệu chiến dịch</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.gallery.map((img, idx) => (
                  <div key={idx} className="rounded-xl overflow-hidden border border-brand-border aspect-video">
                    <img src={img} alt={`Gallery ${idx}`} className="w-full h-full object-cover hover:scale-102 transition-transform duration-300" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right side static project info (sticky desktop) */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          <div className="bg-brand-card border border-brand-border p-6 rounded-3xl lg:sticky lg:top-24 flex flex-col gap-6">
            <h3 className="text-base font-bold text-white tracking-wider border-b border-brand-border pb-4">
              Thông tin dự án
            </h3>

            <div className="flex flex-col gap-4 text-xs md:text-sm">
              {/* Client */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-brand-cyan">
                  <Building className="w-4.5 h-4.5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-gray-500 font-semibold uppercase">Khách hàng</span>
                  <span className="text-white font-medium mt-0.5">{project.client}</span>
                </div>
              </div>

              {/* Timeline */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-brand-fuchsia">
                  <Calendar className="w-4.5 h-4.5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-gray-500 font-semibold uppercase">Thời gian</span>
                  <span className="text-white font-medium mt-0.5">{project.timeline}</span>
                </div>
              </div>

              {/* Role */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-brand-violet">
                  <User className="w-4.5 h-4.5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-gray-500 font-semibold uppercase">Vai trò chính</span>
                  <span className="text-white font-medium mt-0.5">{project.role}</span>
                </div>
              </div>
            </div>

            {/* Tags list */}
            <div className="flex flex-col gap-2 pt-2 border-t border-brand-border">
              <span className="text-[10px] text-gray-500 font-semibold uppercase">Lĩnh vực & Công nghệ</span>
              <div className="flex flex-wrap gap-2 mt-1">
                {project.tags.map((tag, idx) => (
                  <span key={idx} className="text-[10px] bg-white/5 text-gray-300 border border-white/5 px-2.5 py-1 rounded-lg">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Back to list button */}
            <button
              onClick={() => navigate('/portfolio')}
              className="w-full py-3 bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all mt-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-brand-cyan" />
              Quay lại danh sách
            </button>
          </div>
        </div>
      </div>

      {/* Related Projects suggestion bar */}
      {relatedProjects.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-20 pt-16 border-t border-brand-border w-full flex flex-col gap-8">
          <h2 className="text-xl md:text-2xl font-display font-bold text-white">Dự án liên quan khác</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedProjects.map(p => (
              <Link
                key={p.id}
                to={`/portfolio/${p.slug}`}
                className="bg-brand-card border border-brand-border p-5 rounded-2xl hover:border-brand-violet/50 transition-all flex items-center gap-4 group"
              >
                <div className="w-24 h-16 rounded-xl overflow-hidden shrink-0 border border-white/5">
                  <img src={p.thumbnail} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                </div>
                <div className="flex-1 flex flex-col justify-center min-w-0">
                  <span className="text-[10px] text-brand-cyan uppercase font-bold tracking-wider">{p.category}</span>
                  <h3 className="text-sm font-bold text-white truncate mt-1 group-hover:text-brand-fuchsia transition-colors">
                    {p.title}
                  </h3>
                  <span className="text-[10px] text-gray-500 mt-0.5 truncate">Client: {p.client}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
export default ProjectDetail;

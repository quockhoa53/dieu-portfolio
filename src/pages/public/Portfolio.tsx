import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, SlidersHorizontal, ArrowRight, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Portfolio: React.FC = () => {
  const { projects } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tất cả');
  const [sortBy, setSortBy] = useState<'Newest' | 'Featured'>('Newest');

  // Categories list
  const categories = ['Tất cả', 'Campaign', 'Social Media', 'Video Content', 'Branding', 'SEO Article'];

  // Filtered and sorted projects
  const filteredProjects = useMemo(() => {
    let result = [...projects];

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.tags.some(t => t.toLowerCase().includes(q)) ||
        p.client.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (selectedCategory !== 'Tất cả') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Sorting
    if (sortBy === 'Featured') {
      // Prioritize featured, then preserve array order
      result.sort((a, b) => (a.isFeatured === b.isFeatured ? 0 : a.isFeatured ? -1 : 1));
    } else {
      // Default: Newest first (projects are stored in order, newer at the beginning)
      // Since ids are msg/task based or simple list, we preserve default order (newest first)
    }

    return result;
  }, [projects, searchQuery, selectedCategory, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20 w-full flex flex-col gap-12">
      {/* Header title */}
      <div className="flex flex-col gap-3">
        <div className="inline-flex items-center gap-1.5 self-start bg-brand-cyan/10 border border-brand-cyan/30 px-3 py-1 rounded-full text-xs font-semibold text-brand-cyan">
          Case Studies
        </div>
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white tracking-tight text-glow">
          Bộ Sưu Tập <span className="gradient-text-primary">Dự Án Sáng Tạo</span>
        </h2>
        <p className="text-gray-400 text-xs md:text-sm max-w-xl leading-relaxed">
          Tổng hợp các dự án thực tế, chiến dịch truyền thông xã hội và case study do Phan Thị Diệu lập kế hoạch và triển khai với số liệu KPI cụ thể.
        </p>
      </div>

      {/* Filter and Search controls */}
      <div className="bg-brand-card border border-brand-border p-4 rounded-2xl flex flex-col md:flex-row gap-4 justify-between items-center relative z-20 shadow-lg">
        {/* Category buttons list */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`py-2 px-4 rounded-xl text-xs font-semibold shrink-0 transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-brand-violet to-brand-fuchsia text-white shadow-md'
                  : 'bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat === 'Tất cả' ? 'Tất cả dự án' : cat}
            </button>
          ))}
        </div>

        {/* Right side: search and sorting dropdown */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          {/* Search bar */}
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Tìm kiếm dự án, tags..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-8 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-brand-violet/50 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Sort dropdown */}
          <div className="flex items-center gap-2 shrink-0">
            <SlidersHorizontal className="w-4 h-4 text-gray-500" />
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as any)}
              className="bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-gray-300 focus:outline-none focus:border-brand-violet/50 cursor-pointer"
            >
              <option value="Newest" className="bg-brand-card text-white">Mới nhất</option>
              <option value="Featured" className="bg-brand-card text-white">Nổi bật trước</option>
            </select>
          </div>
        </div>
      </div>

      {/* Projects list grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredProjects.map(project => (
            <div
              key={project.id}
              className="bg-brand-card border border-brand-border rounded-2xl overflow-hidden hover:border-brand-violet/50 hover:shadow-xl hover:shadow-brand-violet/5 transition-all group flex flex-col h-full"
            >
              {/* Image preview */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-brand-bg/85 backdrop-blur-sm text-brand-cyan text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider border border-white/5">
                    {project.category}
                  </span>
                  {project.isFeatured && (
                    <span className="bg-brand-violet/90 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                      ★ Nổi bật
                    </span>
                  )}
                </div>
              </div>

              {/* Contents block */}
              <div className="p-6 flex flex-col flex-1 gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] text-gray-500 font-semibold uppercase">Khách hàng: {project.client}</span>
                  <h3 className="text-base md:text-lg font-bold text-white group-hover:text-brand-fuchsia transition-colors line-clamp-1">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-xs md:text-sm line-clamp-3 leading-relaxed">
                    {project.shortDesc}
                  </p>
                </div>

                {/* Highlight metrics */}
                <div className="bg-brand-bg/60 border border-brand-border/60 rounded-xl p-3 flex flex-col gap-1 mt-auto">
                  <span className="text-[10px] text-gray-500 uppercase font-semibold">KPI đạt được:</span>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-white">{project.metrics[0]?.value || 'N/A'}</span>
                    <span className="text-[9px] text-emerald-400 font-medium">{project.metrics[0]?.label || ''}</span>
                  </div>
                </div>

                {/* Tag badges list */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.tags.slice(0, 3).map((tag, idx) => (
                    <span key={idx} className="text-[9px] bg-white/5 text-gray-400 px-2 py-0.5 rounded-md">
                      #{tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="text-[9px] bg-white/5 text-gray-500 px-2 py-0.5 rounded-md">
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>

                {/* Direct Page Link */}
                <Link
                  to={`/portfolio/${project.slug}`}
                  className="text-xs font-bold text-white border-t border-brand-border pt-4 flex items-center justify-between group-hover:text-brand-cyan transition-colors"
                >
                  Xem Case Study chi tiết
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-20 bg-brand-card/30 border border-brand-border rounded-3xl flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-gray-500 text-2xl">
            📭
          </div>
          <h3 className="text-lg font-bold text-white">Không tìm thấy dự án</h3>
          <p className="text-sm text-gray-400 max-w-xs">
            Thử thay đổi từ khóa tìm kiếm hoặc chọn danh mục bộ lọc khác.
          </p>
        </div>
      )}
    </div>
  );
};
export default Portfolio;

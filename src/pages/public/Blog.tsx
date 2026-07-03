import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, Clock, Check, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { categoriesData } from '../../data/blogData';

export const Blog: React.FC = () => {
  const { blogs } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tất cả');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Filtered blogs
  const filteredBlogs = useMemo(() => {
    let result = [...blogs];

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(b => 
        b.title.toLowerCase().includes(q) || 
        b.excerpt.toLowerCase().includes(q) ||
        (b.keywords && b.keywords.some(k => k.toLowerCase().includes(q)))
      );
    }

    // Category filter
    if (selectedCategory !== 'Tất cả') {
      result = result.filter(b => b.category === selectedCategory);
    }

    return result;
  }, [blogs, searchQuery, selectedCategory]);

  // Featured blog (usually the first one in the list)
  const featuredBlog = useMemo(() => {
    if (blogs.length === 0) return null;
    return blogs[0];
  }, [blogs]);

  // Regular grid blogs (excluding the featured one if no category filter is applied)
  const gridBlogs = useMemo(() => {
    if (filteredBlogs.length === 0) return [];
    
    // If we have filters, show all filtered blogs in grid.
    if (selectedCategory !== 'Tất cả' || searchQuery.trim()) {
      return filteredBlogs;
    }
    
    // Otherwise, exclude the first featured blog.
    return filteredBlogs.slice(1);
  }, [filteredBlogs, selectedCategory, searchQuery]);

  const handleSubscribeNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => {
      setNewsletterSubscribed(false);
    }, 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20 w-full flex flex-col gap-12">
      {/* Page Title */}
      <div className="flex flex-col gap-3">
        <div className="inline-flex items-center gap-1.5 self-start bg-brand-violet/10 border border-brand-violet/30 px-3 py-1 rounded-full text-xs font-semibold text-brand-violet">
          Blog & Knowledge
        </div>
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white tracking-tight text-glow">
          Góc Chia Sẻ <span className="gradient-text-primary">Kiến Thức Marketing</span>
        </h2>
        <p className="text-gray-400 text-xs md:text-sm max-w-xl leading-relaxed">
          Nơi Phan Thị Diệu chia sẻ các thủ thuật thực chiến về thuật toán TikTok, cách ứng dụng AI tăng hiệu suất, và nghệ thuật viết bài PR cuốn hút.
        </p>
      </div>

      {/* Featured Post Banner */}
      {!searchQuery && selectedCategory === 'Tất cả' && featuredBlog && (
        <section className="bg-brand-card border border-brand-border rounded-3xl overflow-hidden hover:border-brand-violet/40 transition-all group shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Banner Cover */}
            <div className="lg:col-span-7 aspect-video lg:aspect-auto h-[250px] lg:h-[400px] overflow-hidden relative">
              <img
                src={featuredBlog.coverImage}
                alt={featuredBlog.title}
                className="w-full h-full object-cover group-hover:scale-101 transition-transform duration-500"
              />
              <span className="absolute top-6 left-6 bg-brand-violet text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                ★ Bài viết nổi bật
              </span>
            </div>

            {/* Banner Content */}
            <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-center gap-5">
              <span className="text-xs font-bold text-brand-cyan uppercase tracking-wider">{featuredBlog.category}</span>
              <h3 className="text-lg md:text-2xl font-display font-bold text-white group-hover:text-brand-violet transition-colors leading-snug">
                <Link to={`/blog/${featuredBlog.slug}`}>{featuredBlog.title}</Link>
              </h3>
              <p className="text-gray-400 text-xs md:text-sm leading-relaxed line-clamp-3">
                {featuredBlog.excerpt}
              </p>

              {/* Author and Date */}
              <div className="flex items-center justify-between border-t border-brand-border pt-4 mt-2">
                <div className="flex items-center gap-3">
                  <img src={featuredBlog.author.avatar} alt={featuredBlog.author.name} className="w-8 h-8 rounded-full object-cover" />
                  <span className="text-xs font-bold text-white">{featuredBlog.author.name}</span>
                </div>
                <div className="flex items-center gap-4 text-xs text-gray-500 font-semibold">
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{featuredBlog.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{featuredBlog.readTime}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Filters & Search bar */}
      <div className="bg-brand-card border border-brand-border p-4 rounded-2xl flex flex-col md:flex-row gap-4 justify-between items-center relative z-20 shadow-md mt-4">
        {/* Category buttons list */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          {categoriesData.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`py-2 px-4 rounded-xl text-xs font-semibold shrink-0 transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-brand-violet to-brand-fuchsia text-white shadow-md'
                  : 'bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat === 'Tất cả' ? 'Tất cả bài viết' : cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Tìm kiếm bài viết..."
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
      </div>

      {/* Grid posts list */}
      {gridBlogs.length > 0 || (searchQuery || selectedCategory !== 'Tất cả') && filteredBlogs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {(selectedCategory !== 'Tất cả' || searchQuery.trim() ? filteredBlogs : gridBlogs).map(post => (
            <div
              key={post.id}
              className="bg-brand-card border border-brand-border rounded-2xl overflow-hidden hover:border-brand-violet/50 hover:shadow-xl hover:shadow-brand-violet/5 transition-all group flex flex-col h-full"
            >
              {/* Cover wrapper */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-brand-bg/85 backdrop-blur-sm text-brand-cyan text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider border border-white/5">
                  {post.category}
                </span>
              </div>

              {/* Card info */}
              <div className="p-6 flex flex-col flex-1 gap-4">
                <div className="flex flex-col gap-2">
                  <h3 className="text-sm md:text-base font-bold text-white group-hover:text-brand-fuchsia transition-colors line-clamp-2 leading-snug">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="text-gray-400 text-xs md:text-sm line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                {/* Author and Date footer */}
                <div className="flex items-center justify-between border-t border-brand-border pt-4 mt-auto">
                  <div className="flex items-center gap-2">
                    <img src={post.author.avatar} alt={post.author.name} className="w-6.5 h-6.5 rounded-full object-cover" />
                    <span className="text-[10px] font-bold text-white">{post.author.name}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[10px] text-gray-500 font-semibold">
                    <span className="flex items-center gap-0.5"><Calendar className="w-3 h-3" />{post.date.split('/')[0]}/{post.date.split('/')[1]}</span>
                    <span className="flex items-center gap-0.5"><Clock className="w-3 h-3" />{post.readTime}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-20 bg-brand-card/30 border border-brand-border rounded-3xl flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-gray-500 text-2xl">
            📚
          </div>
          <h3 className="text-lg font-bold text-white">Không tìm thấy bài viết</h3>
          <p className="text-sm text-gray-400 max-w-xs">
            Thử thay đổi từ khóa hoặc bộ lọc chủ đề.
          </p>
        </div>
      )}

      {/* Newsletter signup box */}
      <section className="bg-gradient-to-r from-brand-violet/20 via-brand-pink/5 to-brand-cyan/20 border border-brand-border p-8 rounded-3xl mt-12 flex flex-col md:flex-row items-center gap-8 justify-between relative overflow-hidden">
        {/* Glow */}
        <div className="absolute inset-0 bg-brand-violet/5 blur-[50px] pointer-events-none" />

        <div className="flex flex-col gap-2 max-w-md relative z-10">
          <h3 className="text-lg font-bold text-white leading-tight">Đăng ký nhận cẩm nang Marketing mới nhất</h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            Nhận ngay tài liệu prompt ChatGPT viết content, tài liệu TikTok SEO và thông báo bài viết mới nhất định kỳ 2 tuần một lần trực tiếp vào email của bạn.
          </p>
        </div>

        <div className="w-full md:w-auto relative z-10 min-w-[280px]">
          {newsletterSubscribed ? (
            <div className="flex items-center gap-2 text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-4 py-3 rounded-xl text-xs font-semibold">
              <Check className="w-4 h-4 shrink-0" />
              <span>Đăng ký thành công! Hãy check email nhé.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribeNewsletter} className="flex gap-2 w-full">
              <input
                type="email"
                required
                placeholder="emailcuaban@gmail.com"
                value={newsletterEmail}
                onChange={e => setNewsletterEmail(e.target.value)}
                className="flex-1 bg-brand-bg border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-brand-violet/50 transition-all"
              />
              <button
                type="submit"
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-brand-violet to-brand-fuchsia text-white font-bold text-xs hover:shadow-lg active:scale-95 transition-all cursor-pointer shrink-0"
              >
                Đăng ký ngay
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
export default Blog;

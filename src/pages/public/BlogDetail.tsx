import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Share2, Heart, ChevronRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';


export const BlogDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { blogs } = useApp();
  const navigate = useNavigate();

  const post = blogs.find(b => b.slug === slug);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Monitor scroll for progress bar
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const progress = (window.pageYOffset / totalScroll) * 100;
        setScrollProgress(progress);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!post) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center flex flex-col items-center gap-4">
        <h2 className="text-2xl font-bold text-white">Không tìm thấy bài viết</h2>
        <p className="text-gray-400">Bài viết yêu cầu không tồn tại hoặc đã bị ẩn.</p>
        <Link to="/blog" className="px-5 py-2.5 bg-brand-violet rounded-xl text-white font-bold text-xs">
          Quay lại Blog
        </Link>
      </div>
    );
  }

  // Get 2 related posts
  const relatedPosts = blogs
    .filter(b => b.id !== post.id && b.category === post.category)
    .slice(0, 2);

  return (
    <div className="w-full pb-20 relative">
      {/* Scroll Progress Bar */}
      <div className="fixed top-[73px] left-0 w-full h-1 bg-white/5 z-50">
        <div className="h-full bg-gradient-to-r from-brand-violet to-brand-fuchsia" style={{ width: `${scrollProgress}%` }} />
      </div>

      {/* Header Cover Banner */}
      <div className="relative h-[250px] md:h-[400px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/60 to-transparent z-10" />
        <img
          src={post.coverImage}
          alt={post.title}
          className="w-full h-full object-cover filter brightness-[0.4]"
        />
        
        {/* Navigation Breadcrumbs */}
        <div className="absolute top-6 left-4 md:left-8 z-20 flex items-center gap-2 text-xs md:text-sm text-gray-300">
          <Link to="/blog" className="hover:text-white transition-colors">Blog</Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
          <span className="text-gray-500 truncate max-w-[200px]">{post.title}</span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-4xl mx-auto px-4 md:px-8 mt-[-60px] md:mt-[-100px] relative z-20 flex flex-col gap-8">
        {/* Article Meta */}
        <div className="flex flex-col gap-4">
          <span className="bg-brand-violet/20 border border-brand-violet/30 text-brand-violet text-xs font-bold px-3 py-1 rounded-full self-start uppercase tracking-wider">
            {post.category}
          </span>
          <h1 className="text-2xl md:text-4xl font-display font-extrabold text-white leading-tight">
            {post.title}
          </h1>
          <div className="flex items-center justify-between border-y border-brand-border py-4 my-2 text-xs md:text-sm">
            <div className="flex items-center gap-3">
              <img src={post.author.avatar} alt={post.author.name} className="w-9 h-9 rounded-full object-cover" />
              <div className="flex flex-col">
                <span className="text-white font-bold">{post.author.name}</span>
                <span className="text-[10px] text-gray-500 font-semibold uppercase mt-0.5">Tác giả</span>
              </div>
            </div>
            <div className="flex items-center gap-4 text-gray-400 font-medium">
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-brand-cyan" />{post.date}</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-brand-fuchsia" />{post.readTime} đọc</span>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <article className="prose prose-invert max-w-none text-gray-300 text-sm md:text-base leading-relaxed flex flex-col gap-6">
          {/* We process content splitting by paragraphs and display them cleanly */}
          {post.content.split('\n\n').map((paragraph, idx) => {
            const p = paragraph.trim();
            if (!p) return null;

            // Handle Headings
            if (p.startsWith('## ')) {
              return <h2 key={idx} className="text-xl md:text-2xl font-bold text-white mt-8 mb-4 border-b border-brand-border pb-2">{p.replace('## ', '')}</h2>;
            }
            if (p.startsWith('### ')) {
              return <h3 key={idx} className="text-lg font-bold text-white mt-6 mb-3">{p.replace('### ', '')}</h3>;
            }

            // Handle bullet points
            if (p.startsWith('- ')) {
              return (
                <ul key={idx} className="list-disc pl-6 flex flex-col gap-2 my-2">
                  {p.split('\n').map((li, liIdx) => (
                    <li key={liIdx}>{li.replace('- ', '')}</li>
                  ))}
                </ul>
              );
            }

            // Handle numbered lists
            if (/^\d+\./.test(p)) {
              return (
                <ol key={idx} className="list-decimal pl-6 flex flex-col gap-2 my-2">
                  {p.split('\n').map((li, liIdx) => (
                    <li key={liIdx}>{li.replace(/^\d+\.\s+/, '')}</li>
                  ))}
                </ol>
              );
            }

            // Handle blockquotes
            if (p.startsWith('> ')) {
              return (
                <blockquote key={idx} className="border-l-4 border-brand-cyan bg-white/5 p-4 rounded-r-xl my-4 text-xs md:text-sm font-mono whitespace-pre-line text-gray-300">
                  {p.replace(/>\s+/g, '')}
                </blockquote>
              );
            }

            // Handle horizontal rules
            if (p === '---') {
              return <hr key={idx} className="border-brand-border my-6" />;
            }

            // Default Paragraph
            return <p key={idx} className="whitespace-pre-wrap">{p}</p>;
          })}
        </article>

        {/* Footer Actions (Like/Share/Back) */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-brand-border pt-8 mt-6">
          <button
            onClick={() => navigate('/blog')}
            className="text-xs font-semibold text-gray-400 hover:text-white flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-brand-cyan" />
            Quay lại góc chia sẻ
          </button>
          
          <div className="flex items-center gap-4 text-xs font-bold">
            <button className="flex items-center gap-1.5 text-gray-400 hover:text-brand-pink transition-colors">
              <Heart className="w-4 h-4" />
              <span>Yêu thích (48)</span>
            </button>
            <button className="flex items-center gap-1.5 text-gray-400 hover:text-brand-cyan transition-colors">
              <Share2 className="w-4 h-4" />
              <span>Chia sẻ bài viết</span>
            </button>
          </div>
        </div>

        {/* Author signature box */}
        <section className="bg-brand-card border border-brand-border p-6 rounded-3xl mt-8 flex flex-col sm:flex-row items-center gap-6">
          <img src={post.author.avatar} alt={post.author.name} className="w-16 h-16 rounded-full object-cover shrink-0 ring-2 ring-brand-violet/20" />
          <div className="flex flex-col gap-1.5 text-center sm:text-left">
            <span className="text-[10px] text-brand-cyan uppercase font-bold tracking-wider">Viết bởi {post.author.name}</span>
            <p className="text-xs text-gray-400 leading-relaxed">
              Chuyên viên Marketing & Content Creator sinh năm 2003. Xây dựng các giải pháp truyền thông mạng xã hội và hướng dẫn khai thác AI tối ưu.
            </p>
          </div>
        </section>

        {/* Related Posts recommendations */}
        {relatedPosts.length > 0 && (
          <section className="mt-16 border-t border-brand-border pt-12 flex flex-col gap-6">
            <h3 className="text-lg font-display font-bold text-white">Xem bài viết liên quan</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedPosts.map(p => (
                <Link
                  key={p.id}
                  to={`/blog/${p.slug}`}
                  className="bg-brand-card border border-brand-border p-4.5 rounded-2xl hover:border-brand-violet/40 transition-all flex items-center gap-4 group"
                >
                  <div className="w-20 h-14 rounded-lg overflow-hidden shrink-0 border border-white/5">
                    <img src={p.coverImage} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[9px] text-brand-cyan font-bold uppercase tracking-wider">{p.category}</span>
                    <h4 className="text-xs font-bold text-white truncate mt-1 group-hover:text-brand-fuchsia transition-colors">
                      {p.title}
                    </h4>
                    <span className="text-[9px] text-gray-500 mt-0.5 block">{p.date} · {p.readTime}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
export default BlogDetail;

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { type BlogPost } from '../../data/blogData';

import { Plus, Search, Edit2, Trash2, X, Bot, Sparkles, AlertCircle } from 'lucide-react';
import { generateBlogOutline } from '../../lib/aiHelper';

export const BlogManagement: React.FC = () => {
  const { blogs, addBlog, updateBlog, deleteBlog, profile } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');

  // Form states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [isAiGenerating, setIsAiGenerating] = useState(false);

  // Form values
  const [formValues, setFormValues] = useState<Omit<BlogPost, 'id' | 'author' | 'date'>>({
    title: '',
    slug: '',
    category: 'AI Marketing',
    excerpt: '',
    content: '',
    coverImage: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&auto=format&fit=crop&q=80',
    readTime: '4 phút',
    seoTitle: '',
    metaDesc: '',
    keywords: []
  });

  const [keywordInput, setKeywordInput] = useState('');

  const handleOpenAdd = () => {
    setEditingPost(null);
    setFormValues({
      title: '',
      slug: '',
      category: 'AI Marketing',
      excerpt: '',
      content: '',
      coverImage: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&auto=format&fit=crop&q=80',
      readTime: '4 phút',
      seoTitle: '',
      metaDesc: '',
      keywords: []
    });
    setKeywordInput('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (post: BlogPost) => {
    setEditingPost(post);
    setFormValues({ ...post });
    setKeywordInput(post.keywords ? post.keywords.join(', ') : '');
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formValues.title || !formValues.content) return;

    const processedKeywords = keywordInput
      .split(',')
      .map(k => k.trim())
      .filter(k => k.length > 0);

    const slugified = formValues.slug || formValues.title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[đĐ]/g, 'd')
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-');

    const postData = {
      ...formValues,
      slug: slugified,
      keywords: processedKeywords,
      author: {
        name: profile.name,
        avatar: profile.avatar
      },
      date: new Date().toLocaleDateString('vi-VN')
    };

    if (editingPost) {
      updateBlog({
        ...postData,
        id: editingPost.id
      });
    } else {
      addBlog({
        ...postData,
        id: `blog-${Date.now()}`
      });
    }

    setIsModalOpen(false);
  };

  const handleTriggerAiOutline = async () => {
    if (!formValues.title) return;
    setIsAiGenerating(true);

    try {
      const response = await generateBlogOutline(formValues.title);
      // Update outline in body content
      setFormValues(prev => ({
        ...prev,
        content: response.content,
        seoTitle: `${prev.title} - Cẩm Nang Đột Phá 2026`,
        metaDesc: `Khám phá bài viết chia sẻ về ${prev.title} đầy hữu ích, giúp các marketer cải thiện quy trình tối ưu chuyển đổi.`
      }));
    } catch (e) {
      console.error(e);
    } finally {
      setIsAiGenerating(false);
    }
  };

  const filteredBlogs = blogs.filter(b => {
    const matchSearch = b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        b.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCat = selectedCategory === 'Tất cả' || b.category === selectedCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="flex flex-col gap-6">
      
      {/* Search and control filter */}
      <div className="flex flex-col sm:flex-row items-center gap-4 justify-between bg-brand-card border border-brand-border p-4 rounded-2xl">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* Search bar */}
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Tìm kiếm bài viết..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none"
            />
          </div>
          {/* Category filter */}
          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
            className="bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-gray-300 focus:outline-none cursor-pointer"
          >
            <option value="Tất cả" className="bg-brand-card">Tất cả danh mục</option>
            <option value="TikTok Content" className="bg-brand-card">TikTok Content</option>
            <option value="AI Marketing" className="bg-brand-card">AI Marketing</option>
            <option value="Branding Tips" className="bg-brand-card">Branding Tips</option>
            <option value="Copywriting" className="bg-brand-card">Copywriting</option>
          </select>
        </div>

        {/* Add trigger */}
        <button
          onClick={handleOpenAdd}
          className="w-full sm:w-auto px-4 py-2.5 bg-gradient-to-r from-brand-violet to-brand-fuchsia text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 hover:shadow-lg transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Tạo bài viết mới
        </button>
      </div>

      {/* Blogs Table list */}
      <div className="bg-brand-card border border-brand-border rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-brand-border bg-white/2 text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                <th className="py-4 px-5">Bài viết</th>
                <th className="py-4 px-5">Chủ đề</th>
                <th className="py-4 px-5">Thời gian</th>
                <th className="py-4 px-5">Số phút đọc</th>
                <th className="py-4 px-5 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="text-xs text-gray-300 divide-y divide-brand-border/60">
              {filteredBlogs.length > 0 ? (
                filteredBlogs.map(post => (
                  <tr key={post.id} className="hover:bg-white/1">
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3.5 min-w-[280px]">
                        <img src={post.coverImage} alt={post.title} className="w-12 h-8 rounded-lg object-cover border border-white/5 shrink-0" />
                        <div className="flex flex-col min-w-0">
                          <span className="font-bold text-white truncate">{post.title}</span>
                          <span className="text-[10px] text-gray-500 mt-0.5 truncate">{post.excerpt}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-5">
                      <span className="bg-white/5 border border-white/8 text-brand-violet text-[10px] font-bold px-2 py-0.5 rounded-md">
                        {post.category}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-gray-400 font-medium">{post.date}</td>
                    <td className="py-4 px-5 text-gray-400 font-medium">{post.readTime}</td>
                    <td className="py-4 px-5 text-right">
                      <div className="flex items-center justify-end gap-2.5">
                        <button
                          onClick={() => handleOpenEdit(post)}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 cursor-pointer"
                          title="Chỉnh sửa"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteBlog(post.id)}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-brand-fuchsia hover:bg-white/5 cursor-pointer"
                          title="Xóa"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-gray-500 italic">
                    Không có bài viết nào khớp với tìm kiếm.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal Drawer */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-end">
          <div onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          
          <div className="relative w-full max-w-3xl bg-brand-bg border-l border-brand-border h-full flex flex-col z-10 animate-slide-in shadow-2xl">
            {/* Header */}
            <div className="p-6 border-b border-brand-border flex items-center justify-between">
              <h2 className="text-sm md:text-base font-bold text-white tracking-wide">
                {editingPost ? 'Chỉnh sửa bài viết' : 'Viết bài mới'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Scrollable Form */}
            <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
              {/* Row 1: Title and Category */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-400 font-semibold uppercase">Tiêu đề bài viết *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ví dụ: Cách tối ưu SEO TikTok 2026"
                    value={formValues.title}
                    onChange={e => setFormValues({ ...formValues, title: e.target.value })}
                    className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-400 font-semibold uppercase">Danh mục bài viết</label>
                  <select
                    value={formValues.category}
                    onChange={e => setFormValues({ ...formValues, category: e.target.value as any })}
                    className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-gray-300 focus:outline-none cursor-pointer"
                  >
                    <option value="TikTok Content">TikTok Content</option>
                    <option value="AI Marketing">AI Marketing</option>
                    <option value="Branding Tips">Branding Tips</option>
                    <option value="Copywriting">Copywriting</option>
                  </select>
                </div>
              </div>

              {/* Row 2: Cover image & read time */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="sm:col-span-2 flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-400 font-semibold uppercase">Ảnh bìa bài viết (URL)</label>
                  <input
                    type="text"
                    value={formValues.coverImage}
                    onChange={e => setFormValues({ ...formValues, coverImage: e.target.value })}
                    className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-400 font-semibold uppercase">Số phút đọc dự tính</label>
                  <input
                    type="text"
                    placeholder="Ví dụ: 5 phút"
                    value={formValues.readTime}
                    onChange={e => setFormValues({ ...formValues, readTime: e.target.value })}
                    className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Excerpt */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-gray-400 font-semibold uppercase">Tóm tắt ngắn (Excerpt)</label>
                <textarea
                  rows={2}
                  placeholder="Mô tả tóm tắt nội dung bài viết..."
                  value={formValues.excerpt}
                  onChange={e => setFormValues({ ...formValues, excerpt: e.target.value })}
                  className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none resize-none"
                />
              </div>

              {/* AI helper outline generator */}
              <div className="bg-brand-violet/10 border border-brand-violet/20 p-4 rounded-xl flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs">
                  <Bot className="w-5 h-5 text-brand-violet animate-pulse shrink-0" />
                  <span className="text-gray-300 font-medium">Để AI lập cấu trúc dàn bài và gợi ý thẻ SEO Meta tự động.</span>
                </div>
                <button
                  type="button"
                  disabled={isAiGenerating || !formValues.title}
                  onClick={handleTriggerAiOutline}
                  className="px-3.5 py-2 rounded-lg bg-brand-violet text-white text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 hover:opacity-90 disabled:opacity-50 cursor-pointer"
                >
                  {isAiGenerating ? 'Đang viết...' : 'Lập dàn ý AI'}
                  <Sparkles className="w-3 h-3" />
                </button>
              </div>

              {/* Content text */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-gray-400 font-semibold uppercase">Nội dung bài viết (Hỗ trợ định dạng markdown cơ bản)</label>
                <textarea
                  rows={10}
                  required
                  placeholder="## Tiêu đề chính...&#10;&#10;Nội dung bài viết...&#10;&#10;- Gạch đầu dòng..."
                  value={formValues.content}
                  onChange={e => setFormValues({ ...formValues, content: e.target.value })}
                  className="bg-brand-card border border-white/10 rounded-xl px-3.5 py-3 text-xs text-white font-mono focus:outline-none resize-none"
                />
              </div>

              {/* SEO parameters block */}
              <div className="space-y-4 pt-4 border-t border-brand-border bg-white/1 p-4 rounded-2xl">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1">
                  <AlertCircle className="w-4 h-4 text-brand-cyan" /> Thiết lập SEO nâng cao
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] text-gray-500 font-semibold uppercase">Thẻ SEO Title</label>
                    <input
                      type="text"
                      placeholder="SEO Title"
                      value={formValues.seoTitle || ''}
                      onChange={e => setFormValues({ ...formValues, seoTitle: e.target.value })}
                      className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] text-gray-500 font-semibold uppercase">Từ khóa chính (Keywords, phẩy)</label>
                    <input
                      type="text"
                      placeholder="Từ khóa SEO"
                      value={keywordInput}
                      onChange={e => setKeywordInput(e.target.value)}
                      className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2 flex flex-col gap-1.5">
                    <label className="text-[9px] text-gray-500 font-semibold uppercase">Thẻ Meta Description</label>
                    <textarea
                      rows={2}
                      placeholder="Thẻ meta description hiển thị trên Google..."
                      value={formValues.metaDesc || ''}
                      onChange={e => setFormValues({ ...formValues, metaDesc: e.target.value })}
                      className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Form submit buttons */}
              <div className="border-t border-brand-border pt-4 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-white/10 rounded-xl text-xs font-bold text-gray-400 hover:text-white"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-gradient-to-r from-brand-violet to-brand-fuchsia text-white font-bold text-xs rounded-xl hover:shadow-lg"
                >
                  Lưu bài viết
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default BlogManagement;

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { type Project } from '../../data/projectsData';
import { Plus, Search, Edit2, Trash2, X, Star, Bot, Sparkles } from 'lucide-react';


export const PortfolioManagement: React.FC = () => {
  const { projects, addProject, updateProject, deleteProject } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');

  // Form modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isAiGenerating, setIsAiGenerating] = useState(false);

  // Form values
  const [formValues, setFormValues] = useState<Omit<Project, 'id'>>({
    title: '',
    slug: '',
    category: 'Campaign',
    shortDesc: '',
    description: '',
    client: '',
    timeline: '',
    role: '',
    objective: '',
    challenge: '',
    strategy: '',
    execution: '',
    resultDesc: '',
    isFeatured: false,
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
    gallery: [],
    metrics: [
      { label: 'Tổng lượt hiển thị', value: '1M+', change: '+25%' },
      { label: 'Tỷ lệ chuyển đổi', value: '12%', change: '+5%' }
    ],
    tags: []
  });

  const [tagInput, setTagInput] = useState('');

  const handleOpenAdd = () => {
    setEditingProject(null);
    setFormValues({
      title: '',
      slug: '',
      category: 'Campaign',
      shortDesc: '',
      description: '',
      client: '',
      timeline: '',
      role: '',
      objective: '',
      challenge: '',
      strategy: '',
      execution: '',
      resultDesc: '',
      isFeatured: false,
      thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
      gallery: [],
      metrics: [
        { label: 'Tổng lượt hiển thị', value: '1M+', change: '+25%' },
        { label: 'Tỷ lệ chuyển đổi', value: '12%', change: '+5%' }
      ],
      tags: []
    });
    setTagInput('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (project: Project) => {
    setEditingProject(project);
    setFormValues({ ...project });
    setTagInput(project.tags.join(', '));
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formValues.title || !formValues.client) return;

    // Process tags
    const processedTags = tagInput
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);

    const slugified = formValues.slug || formValues.title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[đĐ]/g, 'd')
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-');

    const projectData = {
      ...formValues,
      slug: slugified,
      tags: processedTags
    };

    if (editingProject) {
      updateProject({
        ...projectData,
        id: editingProject.id
      });
    } else {
      addProject({
        ...projectData,
        id: `project-${Date.now()}`
      });
    }

    setIsModalOpen(false);
  };

  const handleTriggerAiGenerate = async () => {
    if (!formValues.title) return;
    setIsAiGenerating(true);
    
    // Simulate AI generation of Case Study
    setTimeout(() => {
      setFormValues(prev => ({
        ...prev,
        objective: `Gợi ý mục tiêu từ AI: Đưa chiến dịch tiếp thị thương hiệu ${prev.title} tiếp cận tệp khách hàng Gen Z tiềm năng, gia tăng lượng tương tác trên mạng xã hội lên 200% và tăng tỷ lệ click-through-rate (CTR) đạt 15% trong 3 tháng.`,
        challenge: `Gợi ý thách thức từ AI: Thương hiệu ${prev.client} đang đối mặt với sự cạnh tranh gay gắt từ các đối thủ ngoại nhập, ngân sách triển khai ở mức trung bình và khách hàng mục tiêu dễ bị xao lãng bởi nhiều quảng cáo khác.`,
        strategy: `Gợi ý chiến lược từ AI: Tập trung phát triển chuỗi video ngắn viral kể câu chuyện chân thực, booking tệp micro-influencers tạo trào lưu biến hình và tối ưu hóa SEO hashtag tìm kiếm để phân phối tự nhiên.`,
        execution: `Gợi ý triển khai từ AI: Sử dụng AI phân tích kịch bản viết nháp, hợp tác cùng 15 KOCs để sản xuất video đồng loạt, phối hợp lồng nhạc độc quyền bắt tai và cài cắm voucher mua hàng ở cuối video.`,
        resultDesc: `Gợi ý kết quả từ AI: Đạt top thịnh hành sau 1 tuần, tổng lượt xem tự nhiên vượt 5 triệu views, thu được hàng nghìn đơn hàng mới và đẩy cao GMV bán hàng tăng trưởng 45% so với cùng kỳ.`
      }));
      setIsAiGenerating(false);
    }, 1500);
  };

  // Filter list
  const filteredProjects = projects.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        p.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchCat = selectedCategory === 'Tất cả' || p.category === selectedCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="flex flex-col gap-6">
      
      {/* Table search controls */}
      <div className="flex flex-col sm:flex-row items-center gap-4 justify-between bg-brand-card border border-brand-border p-4 rounded-2xl">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* Search bar */}
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Tìm kiếm dự án..."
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
            <option value="Campaign" className="bg-brand-card">Campaign</option>
            <option value="Social Media" className="bg-brand-card">Social Media</option>
            <option value="Video Content" className="bg-brand-card">Video Content</option>
            <option value="Branding" className="bg-brand-card">Branding</option>
            <option value="SEO Article" className="bg-brand-card">SEO Article</option>
          </select>
        </div>

        {/* Add Project trigger */}
        <button
          onClick={handleOpenAdd}
          className="w-full sm:w-auto px-4 py-2.5 bg-gradient-to-r from-brand-violet to-brand-fuchsia text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 hover:shadow-lg transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Thêm dự án mới
        </button>
      </div>

      {/* Projects Table */}
      <div className="bg-brand-card border border-brand-border rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-brand-border bg-white/2 text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                <th className="py-4 px-5">Dự án</th>
                <th className="py-4 px-5">Khách hàng</th>
                <th className="py-4 px-5">Danh mục</th>
                <th className="py-4 px-5">Thời gian</th>
                <th className="py-4 px-5 text-center">Nổi bật</th>
                <th className="py-4 px-5 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="text-xs text-gray-300 divide-y divide-brand-border/60">
              {filteredProjects.length > 0 ? (
                filteredProjects.map(project => (
                  <tr key={project.id} className="hover:bg-white/1">
                    {/* Thumbnail + Title */}
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3.5 min-w-[240px]">
                        <img src={project.thumbnail} alt={project.title} className="w-12 h-8 rounded-lg object-cover border border-white/5 shrink-0" />
                        <div className="flex flex-col min-w-0">
                          <span className="font-bold text-white truncate">{project.title}</span>
                          <span className="text-[10px] text-gray-500 mt-0.5 truncate">{project.role}</span>
                        </div>
                      </div>
                    </td>

                    {/* Client */}
                    <td className="py-4 px-5 font-medium text-white">{project.client}</td>

                    {/* Category */}
                    <td className="py-4 px-5">
                      <span className="bg-white/5 border border-white/8 text-brand-cyan text-[10px] font-bold px-2 py-0.5 rounded-md">
                        {project.category}
                      </span>
                    </td>

                    {/* Timeline */}
                    <td className="py-4 px-5 text-gray-400 font-medium">{project.timeline.split(' ')[0]}</td>

                    {/* Featured status */}
                    <td className="py-4 px-5 text-center">
                      <button
                        onClick={() => updateProject({ ...project, isFeatured: !project.isFeatured })}
                        className="p-1 hover:scale-110 transition-transform cursor-pointer"
                      >
                        <Star className={`w-4 h-4 mx-auto ${project.isFeatured ? 'text-amber-400 fill-amber-400' : 'text-gray-600'}`} />
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-5 text-right">
                      <div className="flex items-center justify-end gap-2.5">
                        <button
                          onClick={() => handleOpenEdit(project)}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 cursor-pointer"
                          title="Chỉnh sửa"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteProject(project.id)}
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
                  <td colSpan={6} className="py-12 text-center text-gray-500 italic">
                    Không có dự án nào khớp với bộ lọc.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Form Modal Drawer for Add / Edit project */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-end">
          {/* Backdrop blur */}
          <div onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

          {/* Form drawer container */}
          <div className="relative w-full max-w-3xl bg-brand-bg border-l border-brand-border h-full flex flex-col z-10 animate-slide-in shadow-2xl">
            {/* Modal Header */}
            <div className="p-6 border-b border-brand-border flex items-center justify-between">
              <h2 className="text-sm md:text-base font-bold text-white tracking-wide">
                {editingProject ? 'Chỉnh sửa dự án Case Study' : 'Thêm dự án mới'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Scrollable Form Body */}
            <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
              {/* Row 1: Title and Category */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-400 font-semibold uppercase">Tiêu đề dự án *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ví dụ: Chiến dịch Viral TikTok"
                    value={formValues.title}
                    onChange={e => setFormValues({ ...formValues, title: e.target.value })}
                    className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-violet/50"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-400 font-semibold uppercase">Danh mục dự án</label>
                  <select
                    value={formValues.category}
                    onChange={e => setFormValues({ ...formValues, category: e.target.value as any })}
                    className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-gray-300 focus:outline-none cursor-pointer"
                  >
                    <option value="Campaign">Campaign</option>
                    <option value="Social Media">Social Media</option>
                    <option value="Video Content">Video Content</option>
                    <option value="Branding">Branding</option>
                    <option value="SEO Article">SEO Article</option>
                  </select>
                </div>
              </div>

              {/* Row 2: Client & Timeline */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-400 font-semibold uppercase">Khách hàng (Client) *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ví dụ: GlowUp Cosmetics"
                    value={formValues.client}
                    onChange={e => setFormValues({ ...formValues, client: e.target.value })}
                    className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-400 font-semibold uppercase">Thời gian thực hiện</label>
                  <input
                    type="text"
                    placeholder="Ví dụ: 3 tháng (01/2026 - 03/2026)"
                    value={formValues.timeline}
                    onChange={e => setFormValues({ ...formValues, timeline: e.target.value })}
                    className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-400 font-semibold uppercase">Vai trò của bạn</label>
                  <input
                    type="text"
                    placeholder="Ví dụ: Content Producer"
                    value={formValues.role}
                    onChange={e => setFormValues({ ...formValues, role: e.target.value })}
                    className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Tags & Thumbnail */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-400 font-semibold uppercase">Ảnh đại diện dự án (URL)</label>
                  <input
                    type="text"
                    value={formValues.thumbnail}
                    onChange={e => setFormValues({ ...formValues, thumbnail: e.target.value })}
                    className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-400 font-semibold uppercase">Tags (Ngăn cách bằng dấu phẩy)</label>
                  <input
                    type="text"
                    placeholder="Ví dụ: TikTok SEO, Copywriting"
                    value={tagInput}
                    onChange={e => setTagInput(e.target.value)}
                    className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Short Description */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-gray-400 font-semibold uppercase">Mô tả ngắn (Hiển thị ở trang danh sách)</label>
                <textarea
                  rows={2}
                  placeholder="Một câu mô tả tóm tắt..."
                  value={formValues.shortDesc}
                  onChange={e => setFormValues({ ...formValues, shortDesc: e.target.value })}
                  className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none resize-none"
                />
              </div>

              {/* AI Auto Outline Trigger */}
              <div className="bg-brand-violet/10 border border-brand-violet/20 p-4 rounded-xl flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs">
                  <Bot className="w-5 h-5 text-brand-violet animate-pulse shrink-0" />
                  <span className="text-gray-300 font-medium">Bí ý tưởng viết Case Study? Hãy để Trợ lý AI gợi ý outline mẫu.</span>
                </div>
                <button
                  type="button"
                  disabled={isAiGenerating || !formValues.title}
                  onClick={handleTriggerAiGenerate}
                  className="px-3.5 py-2 rounded-lg bg-brand-violet text-white text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 hover:opacity-90 disabled:opacity-50 cursor-pointer"
                >
                  {isAiGenerating ? 'Đang viết...' : 'Viết bằng AI'}
                  <Sparkles className="w-3 h-3" />
                </button>
              </div>

              {/* Rich detail tabs */}
              <div className="space-y-4 pt-2 border-t border-brand-border">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Nội dung chi tiết Case Study</h4>
                
                <div className="grid grid-cols-1 gap-4">
                  {/* Objective input */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] text-gray-500 font-semibold uppercase">1. Mục tiêu (Objective)</label>
                    <textarea
                      rows={3}
                      value={formValues.objective}
                      onChange={e => setFormValues({ ...formValues, objective: e.target.value })}
                      className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none resize-none"
                    />
                  </div>

                  {/* Challenge input */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] text-gray-500 font-semibold uppercase">2. Thách thức (Challenge)</label>
                    <textarea
                      rows={3}
                      value={formValues.challenge}
                      onChange={e => setFormValues({ ...formValues, challenge: e.target.value })}
                      className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none resize-none"
                    />
                  </div>

                  {/* Strategy input */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] text-gray-500 font-semibold uppercase">3. Chiến lược (Strategy)</label>
                    <textarea
                      rows={3}
                      value={formValues.strategy}
                      onChange={e => setFormValues({ ...formValues, strategy: e.target.value })}
                      className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none resize-none"
                    />
                  </div>

                  {/* Execution input */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] text-gray-500 font-semibold uppercase">4. Triển khai (Execution)</label>
                    <textarea
                      rows={3}
                      value={formValues.execution}
                      onChange={e => setFormValues({ ...formValues, execution: e.target.value })}
                      className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none resize-none"
                    />
                  </div>

                  {/* Results input */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] text-gray-500 font-semibold uppercase">5. Kết quả & Bài học (Results)</label>
                    <textarea
                      rows={3}
                      value={formValues.resultDesc}
                      onChange={e => setFormValues({ ...formValues, resultDesc: e.target.value })}
                      className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Submit panel buttons */}
              <div className="border-t border-brand-border pt-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="isFeatured"
                    checked={formValues.isFeatured}
                    onChange={e => setFormValues({ ...formValues, isFeatured: e.target.checked })}
                    className="w-4 h-4 cursor-pointer accent-brand-violet"
                  />
                  <label htmlFor="isFeatured" className="text-xs text-gray-300 cursor-pointer font-medium select-none">
                    Ghim dự án nổi bật lên Trang chủ
                  </label>
                </div>

                <div className="flex items-center gap-3">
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
                    Lưu dự án
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default PortfolioManagement;

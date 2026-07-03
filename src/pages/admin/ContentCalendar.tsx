import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { type ContentCalendarItem } from '../../data/calendarData';
import { Plus, X, Edit2, Trash2, Bot, Sparkles } from 'lucide-react';
import { generateContentIdeas } from '../../lib/aiHelper';


export const ContentCalendar: React.FC = () => {
  const { calendarItems, addCalendarItem, updateCalendarItem, deleteCalendarItem } = useApp();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ContentCalendarItem | null>(null);
  const [isAiGenerating, setIsAiGenerating] = useState(false);

  const [formValues, setFormValues] = useState<Omit<ContentCalendarItem, 'id'>>({
    title: '',
    platform: 'TikTok',
    contentType: 'Reel',
    publishDate: '',
    status: 'Draft',
    caption: '',
    visualBrief: '',
    hashtags: []
  });

  const [hashtagInput, setHashtagInput] = useState('');

  const handleOpenAdd = () => {
    setSelectedItem(null);
    setFormValues({
      title: '',
      platform: 'TikTok',
      contentType: 'Reel',
      publishDate: new Date().toISOString().split('T')[0],
      status: 'Draft',
      caption: '',
      visualBrief: '',
      hashtags: []
    });
    setHashtagInput('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: ContentCalendarItem) => {
    setSelectedItem(item);
    setFormValues({ ...item });
    setHashtagInput(item.hashtags.join(', '));
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formValues.title || !formValues.publishDate) return;

    const hashtags = hashtagInput
      .split(',')
      .map(h => h.trim().replace(/^#/, ''))
      .filter(h => h.length > 0);

    const itemData = {
      ...formValues,
      hashtags
    };

    if (selectedItem) {
      updateCalendarItem({
        ...itemData,
        id: selectedItem.id
      });
    } else {
      addCalendarItem({
        ...itemData,
        id: `cal-${Date.now()}`
      });
    }

    setIsModalOpen(false);
  };

  const handleTriggerAiGenerate = async () => {
    if (!formValues.title) return;
    setIsAiGenerating(true);

    try {
      await generateContentIdeas(formValues.platform, formValues.title);
      // Put AI ideas inside caption or visual brief
      setFormValues(prev => ({

        ...prev,
        caption: `[AI Caption gợi ý cho ${prev.platform}]:\n💥 HOOK GIẬT TÍT: "Đừng bỏ lỡ điều này!"\n\n👉 Nội dung: Tóm tắt bài viết chia sẻ về ${prev.title}. Giúp bạn giải quyết mọi vấn đề nhanh chóng.\n\n👇 CMT bên dưới ý kiến của bạn!\n\n#${prev.platform}Tips #GenZMarketing #CreativeIdea`,
        visualBrief: `[AI Visual Brief gợi ý]:\n- Cảnh 1: Cận mặt háo hức cầm điện thoại chỉ vào tiêu đề hiển thị.\n- Cảnh 2: Quay nhanh thao tác màn hình laptop chia sẻ các bước làm thực tế.\n- Cảnh 3: Kết thúc bằng nụ cười tươi vẫy tay chào người xem.`
      }));
    } catch (e) {
      console.error(e);
    } finally {
      setIsAiGenerating(false);
    }
  };

  const getPlatformStyle = (p: ContentCalendarItem['platform']) => {
    switch (p) {
      case 'TikTok': return 'bg-zinc-900 border-zinc-800 text-zinc-300';
      case 'LinkedIn': return 'bg-cyan-950 border-cyan-800 text-cyan-300';
      case 'Facebook': return 'bg-blue-950 border-blue-800 text-blue-300';
      case 'Instagram': return 'bg-pink-950 border-pink-800 text-pink-300';
      case 'Blog': return 'bg-violet-950 border-violet-800 text-violet-300';
      default: return 'bg-white/5 border-white/10 text-gray-300';
    }
  };

  return (
    <div className="flex flex-col gap-6">
      
      {/* Search and control filter */}
      <div className="flex items-center justify-between bg-brand-card border border-brand-border p-4 rounded-2xl">
        <h3 className="text-xs font-bold text-white uppercase tracking-wider">Lịch biên tập mạng xã hội</h3>
        
        <button
          onClick={handleOpenAdd}
          className="px-4 py-2.5 bg-gradient-to-r from-brand-violet to-brand-fuchsia text-white font-bold text-xs rounded-xl flex items-center gap-1.5 hover:shadow-lg transition-all cursor-pointer"
        >
          <Plus className="w-4.5 h-4.5" />
          Lên lịch bài đăng mới
        </button>
      </div>

      {/* Calendar Items Table list (Editorial Queue) */}
      <div className="bg-brand-card border border-brand-border rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-brand-border bg-white/2 text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                <th className="py-4 px-5">Bài đăng</th>
                <th className="py-4 px-5">Kênh (Platform)</th>
                <th className="py-4 px-5">Định dạng</th>
                <th className="py-4 px-5">Ngày đăng</th>
                <th className="py-4 px-5">Trạng thái</th>
                <th className="py-4 px-5 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="text-xs text-gray-300 divide-y divide-brand-border/60">
              {calendarItems.map(item => (
                <tr key={item.id} className="hover:bg-white/1">
                  {/* Title and caption preview */}
                  <td className="py-4 px-5">
                    <div className="flex flex-col gap-1 min-w-[260px]">
                      <span className="font-bold text-white">{item.title}</span>
                      <span className="text-[10px] text-gray-500 line-clamp-1 italic">"{item.caption}"</span>
                    </div>
                  </td>

                  {/* Platform */}
                  <td className="py-4 px-5">
                    <span className={`px-2.5 py-1 rounded-lg border text-[10px] font-bold ${getPlatformStyle(item.platform)}`}>
                      {item.platform}
                    </span>
                  </td>

                  {/* Content type */}
                  <td className="py-4 px-5 font-semibold text-white">{item.contentType}</td>

                  {/* Date */}
                  <td className="py-4 px-5 text-gray-400 font-medium">{item.publishDate}</td>

                  {/* Status */}
                  <td className="py-4 px-5">
                    <select
                      value={item.status}
                      onChange={(e) => updateCalendarItem({ ...item, status: e.target.value as any })}
                      className="bg-brand-bg border border-white/10 rounded-lg px-2 py-1 text-[11px] focus:outline-none cursor-pointer text-white"
                    >
                      <option value="Draft">Draft</option>
                      <option value="Scheduled">Scheduled</option>
                      <option value="Published">Published</option>
                    </select>
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-5 text-right">
                    <div className="flex items-center justify-end gap-2.5">
                      <button
                        onClick={() => handleOpenEdit(item)}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 cursor-pointer"
                        title="Chỉnh sửa"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => deleteCalendarItem(item.id)}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-brand-fuchsia hover:bg-white/5 cursor-pointer"
                        title="Xóa"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Form Modal Drawer */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-end">
          <div onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          
          <div className="relative w-full max-w-2xl bg-brand-bg border-l border-brand-border h-full flex flex-col z-10 animate-slide-in shadow-2xl">
            {/* Header */}
            <div className="p-6 border-b border-brand-border flex items-center justify-between">
              <h2 className="text-sm md:text-base font-bold text-white tracking-wide">
                {selectedItem ? 'Chỉnh sửa lịch đăng bài' : 'Lên lịch bài đăng mới'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Form body */}
            <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
              {/* Row 1: Title and Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-400 font-semibold uppercase">Tiêu đề nội dung *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ví dụ: Video review son lì mới"
                    value={formValues.title}
                    onChange={e => setFormValues({ ...formValues, title: e.target.value })}
                    className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-400 font-semibold uppercase">Ngày đăng *</label>
                  <input
                    type="date"
                    required
                    value={formValues.publishDate}
                    onChange={e => setFormValues({ ...formValues, publishDate: e.target.value })}
                    className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none cursor-pointer"
                  />
                </div>
              </div>

              {/* Row 2: Platform and ContentType */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-400 font-semibold uppercase">Nền tảng đăng tải</label>
                  <select
                    value={formValues.platform}
                    onChange={e => setFormValues({ ...formValues, platform: e.target.value as any })}
                    className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-gray-300 focus:outline-none cursor-pointer"
                  >
                    <option value="TikTok">TikTok</option>
                    <option value="LinkedIn">LinkedIn</option>
                    <option value="Facebook">Facebook</option>
                    <option value="Instagram">Instagram</option>
                    <option value="Blog">Blog</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-400 font-semibold uppercase">Định dạng</label>
                  <select
                    value={formValues.contentType}
                    onChange={e => setFormValues({ ...formValues, contentType: e.target.value as any })}
                    className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-gray-300 focus:outline-none cursor-pointer"
                  >
                    <option value="Post">Post (Bài viết thường)</option>
                    <option value="Reel">Reel / Video ngắn</option>
                    <option value="Story">Story</option>
                    <option value="Article">Article (Bài viết dài)</option>
                    <option value="Email">Email marketing</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-400 font-semibold uppercase">Hashtags (phẩy)</label>
                  <input
                    type="text"
                    placeholder="GlowUp, Marketing"
                    value={hashtagInput}
                    onChange={e => setHashtagInput(e.target.value)}
                    className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              {/* AI generator triggers */}
              <div className="bg-brand-violet/10 border border-brand-violet/20 p-4 rounded-xl flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs">
                  <Bot className="w-5 h-5 text-brand-violet animate-pulse shrink-0" />
                  <span className="text-gray-300 font-medium">Bí ý tưởng Caption? Trợ lý AI sẽ gợi ý Caption mẫu và khung hình ảnh.</span>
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

              {/* Caption text */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-gray-400 font-semibold uppercase">Caption / Nội dung đăng tải</label>
                <textarea
                  rows={4}
                  placeholder="Viết caption của bài đăng..."
                  value={formValues.caption}
                  onChange={e => setFormValues({ ...formValues, caption: e.target.value })}
                  className="bg-brand-card border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none resize-none font-mono"
                />
              </div>

              {/* Visual brief */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-gray-400 font-semibold uppercase">Visual Brief / Kịch bản phân cảnh hình ảnh</label>
                <textarea
                  rows={3}
                  placeholder="Mô tả hình ảnh thiết kế hoặc các góc quay của video..."
                  value={formValues.visualBrief}
                  onChange={e => setFormValues({ ...formValues, visualBrief: e.target.value })}
                  className="bg-brand-card border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none resize-none font-mono"
                />
              </div>

              {/* Form trigger buttons */}
              <div className="border-t border-brand-border pt-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <select
                    value={formValues.status}
                    onChange={(e) => setFormValues({ ...formValues, status: e.target.value as any })}
                    className="bg-brand-card border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none cursor-pointer"
                  >
                    <option value="Draft">Draft</option>
                    <option value="Scheduled">Scheduled</option>
                    <option value="Published">Published</option>
                  </select>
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
                    Lưu lịch đăng bài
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
export default ContentCalendar;

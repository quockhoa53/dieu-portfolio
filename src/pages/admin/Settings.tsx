import React, { useState } from 'react';
import { Save, Shield, Globe, Bot } from 'lucide-react';


export const Settings: React.FC = () => {
  const [apiKey, setApiKey] = useState('sk-proj-••••••••••••••••••••');
  const [siteName, setSiteName] = useState('Creator Portfolio Hub');
  const [seoDescription, setSeoDescription] = useState('Personal branding website for Phan Thi Dieu - Marketing Specialist & Content Creator.');
  const [notifyEmail, setNotifyEmail] = useState(true);

  const handleSave = () => {
    alert('Đã lưu cấu hình cài đặt hệ thống thành công!');
  };

  return (
    <div className="max-w-3xl mx-auto bg-brand-card border border-brand-border p-6 md:p-8 rounded-3xl flex flex-col gap-8 shadow-xl">
      <div className="flex flex-col gap-1.5 border-b border-brand-border pb-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider">Cài đặt cấu hình hệ thống</h3>
        <p className="text-xs text-gray-500">Thiết lập các tham số SEO, kết nối API Key và tùy chọn cấu hình của Portfolio.</p>
      </div>

      <div className="space-y-6">
        {/* Section 1: Website Metadata */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Globe className="w-4.5 h-4.5 text-brand-cyan" />
            Cấu hình trang web (Site Metadata)
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-gray-500 font-semibold uppercase">Tên Website</label>
              <input
                type="text"
                value={siteName}
                onChange={e => setSiteName(e.target.value)}
                className="bg-brand-bg border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-gray-500 font-semibold uppercase">Ngôn ngữ mặc định</label>
              <select className="bg-brand-bg border border-white/10 rounded-xl px-3 py-2 text-gray-300 focus:outline-none cursor-pointer">
                <option value="vi">Tiếng Việt (vi-VN)</option>
                <option value="en">English (en-US)</option>
              </select>
            </div>
            <div className="sm:col-span-2 flex flex-col gap-1.5">
              <label className="text-[10px] text-gray-500 font-semibold uppercase">Thẻ Meta Description mặc định</label>
              <textarea
                rows={2}
                value={seoDescription}
                onChange={e => setSeoDescription(e.target.value)}
                className="bg-brand-bg border border-white/10 rounded-xl px-3.5 py-2 text-white focus:outline-none resize-none"
              />
            </div>
          </div>
        </div>

        {/* Section 2: AI Integrations */}
        <div className="space-y-4 pt-4 border-t border-brand-border">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Bot className="w-4.5 h-4.5 text-brand-violet" />
            Tích hợp dịch vụ trí tuệ nhân tạo (AI Setup)
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-gray-500 font-semibold uppercase">Mô hình AI mặc định</label>
              <select className="bg-brand-bg border border-white/10 rounded-xl px-3 py-2 text-gray-300 focus:outline-none cursor-pointer">
                <option value="gpt-4o">ChatGPT GPT-4o (Khuyên dùng)</option>
                <option value="claude-3-5">Claude 3.5 Sonnet</option>
                <option value="gemini-flash">Gemini 1.5 Flash</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-gray-500 font-semibold uppercase">OpenAI API Key (Giả lập)</label>
              <input
                type="password"
                value={apiKey}
                onChange={e => setApiKey(e.target.value)}
                className="bg-brand-bg border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none font-mono"
              />
            </div>
          </div>
        </div>

        {/* Section 3: System behavior toggles */}
        <div className="space-y-4 pt-4 border-t border-brand-border">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Shield className="w-4.5 h-4.5 text-brand-fuchsia" />
            Hệ thống & Thông báo
          </h4>
          <div className="flex items-center justify-between text-xs p-3.5 bg-brand-bg/50 border border-brand-border rounded-xl">
            <div className="flex flex-col gap-0.5">
              <span className="font-bold text-white leading-none">Thông báo Email khi có liên hệ mới</span>
              <span className="text-[10px] text-gray-500">Tự động gửi mail alert khi khách hàng điền form contact.</span>
            </div>
            <input
              type="checkbox"
              checked={notifyEmail}
              onChange={e => setNotifyEmail(e.target.checked)}
              className="w-4.5 h-4.5 cursor-pointer accent-brand-violet shrink-0"
            />
          </div>
        </div>
      </div>

      {/* Submit */}
      <div className="border-t border-brand-border pt-4 flex justify-end">
        <button
          onClick={handleSave}
          className="px-6 py-3 bg-gradient-to-r from-brand-violet to-brand-fuchsia text-white font-bold text-xs rounded-xl flex items-center gap-1.5 hover:shadow-lg cursor-pointer"
        >
          <Save className="w-4 h-4" />
          Lưu tất cả cấu hình
        </button>
      </div>
    </div>
  );
};
export default Settings;

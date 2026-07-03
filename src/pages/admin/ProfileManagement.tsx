import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Save, Plus, Trash2 } from 'lucide-react';


export const ProfileManagement: React.FC = () => {
  const { profile, updateProfile } = useApp();
  const [activeTab, setActiveTab] = useState<'basic' | 'skills' | 'experience'>('basic');
  const [editProfile, setEditProfile] = useState({ ...profile });
  const [showSavedToast, setShowSavedToast] = useState(false);

  // Skills adding state
  const [newSkill, setNewSkill] = useState({ name: '', category: 'Strategic' as any, level: 80 });

  // Experience adding state
  const [newExp, setNewExp] = useState({ role: '', company: '', period: '', description: '' });

  const handleSave = () => {
    updateProfile(editProfile);
    setShowSavedToast(true);
    setTimeout(() => setShowSavedToast(false), 3000);
  };

  const handleAddSkill = () => {
    if (!newSkill.name.trim()) return;
    setEditProfile(prev => ({
      ...prev,
      skills: [...prev.skills, newSkill]
    }));
    setNewSkill({ name: '', category: 'Strategic', level: 80 });
  };

  const handleRemoveSkill = (index: number) => {
    setEditProfile(prev => ({
      ...prev,
      skills: prev.skills.filter((_, idx) => idx !== index)
    }));
  };

  const handleAddExp = () => {
    if (!newExp.role.trim() || !newExp.company.trim()) return;
    setEditProfile(prev => ({
      ...prev,
      experiences: [
        {
          role: newExp.role,
          company: newExp.company,
          period: newExp.period || 'Hiện tại',
          description: newExp.description.split('\n').filter(d => d.trim())
        },
        ...prev.experiences
      ]
    }));
    setNewExp({ role: '', company: '', period: '', description: '' });
  };

  const handleRemoveExp = (index: number) => {
    setEditProfile(prev => ({
      ...prev,
      experiences: prev.experiences.filter((_, idx) => idx !== index)
    }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative pb-20">
      
      {/* Toast Alert */}
      {showSavedToast && (
        <div className="fixed bottom-6 right-6 bg-emerald-500 text-white font-bold text-xs px-4 py-3 rounded-xl shadow-lg z-50 flex items-center gap-2">
          <span>✓ Đã lưu hồ sơ cá nhân thành công!</span>
        </div>
      )}

      {/* Left side: Tabs and Form inputs */}
      <div className="lg:col-span-8 bg-brand-card border border-brand-border p-6 rounded-3xl flex flex-col gap-6">
        {/* Tabs trigger */}
        <div className="flex border-b border-brand-border">
          <button
            onClick={() => setActiveTab('basic')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-all cursor-pointer ${
              activeTab === 'basic' ? 'border-brand-violet text-white' : 'border-transparent text-gray-500 hover:text-white'
            }`}
          >
            Thông tin cơ bản
          </button>
          <button
            onClick={() => setActiveTab('skills')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-all cursor-pointer ${
              activeTab === 'skills' ? 'border-brand-violet text-white' : 'border-transparent text-gray-500 hover:text-white'
            }`}
          >
            Bộ Kỹ Năng
          </button>
          <button
            onClick={() => setActiveTab('experience')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-all cursor-pointer ${
              activeTab === 'experience' ? 'border-brand-violet text-white' : 'border-transparent text-gray-500 hover:text-white'
            }`}
          >
            Kinh Nghiệm Làm Việc
          </button>
        </div>

        {/* Tab contents */}
        {activeTab === 'basic' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 animate-fade-in">
            {/* Full Name */}
            <div className="flex flex-col gap-2">
              <label className="text-xs text-gray-400 font-semibold uppercase">Họ và Tên</label>
              <input
                type="text"
                value={editProfile.name}
                onChange={e => setEditProfile({ ...editProfile, name: e.target.value })}
                className="bg-brand-bg border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-violet/55 transition-all"
              />
            </div>

            {/* Birth Year */}
            <div className="flex flex-col gap-2">
              <label className="text-xs text-gray-400 font-semibold uppercase">Năm sinh</label>
              <input
                type="number"
                value={editProfile.birthYear}
                onChange={e => setEditProfile({ ...editProfile, birthYear: parseInt(e.target.value) || 2003 })}
                className="bg-brand-bg border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-violet/55 transition-all"
              />
            </div>

            {/* Title */}
            <div className="sm:col-span-2 flex flex-col gap-2">
              <label className="text-xs text-gray-400 font-semibold uppercase">Tiêu đề nghề nghiệp (Title)</label>
              <input
                type="text"
                value={editProfile.title}
                onChange={e => setEditProfile({ ...editProfile, title: e.target.value })}
                className="bg-brand-bg border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-violet/55 transition-all"
              />
            </div>

            {/* Brief Bio */}
            <div className="sm:col-span-2 flex flex-col gap-2">
              <label className="text-xs text-gray-400 font-semibold uppercase">Bio ngắn (Trang chủ)</label>
              <textarea
                rows={3}
                value={editProfile.bio}
                onChange={e => setEditProfile({ ...editProfile, bio: e.target.value })}
                className="bg-brand-bg border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-violet/55 transition-all resize-none"
              />
            </div>

            {/* Detailed Bio */}
            <div className="sm:col-span-2 flex flex-col gap-2">
              <label className="text-xs text-gray-400 font-semibold uppercase">Bio chi tiết (Giới thiệu)</label>
              <textarea
                rows={5}
                value={editProfile.detailedBio}
                onChange={e => setEditProfile({ ...editProfile, detailedBio: e.target.value })}
                className="bg-brand-bg border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-violet/55 transition-all resize-none"
              />
            </div>

            {/* Contacts details */}
            <div className="flex flex-col gap-2">
              <label className="text-xs text-gray-400 font-semibold uppercase">Email liên lạc</label>
              <input
                type="email"
                value={editProfile.email}
                onChange={e => setEditProfile({ ...editProfile, email: e.target.value })}
                className="bg-brand-bg border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-violet/55 transition-all"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs text-gray-400 font-semibold uppercase">Số điện thoại</label>
              <input
                type="text"
                value={editProfile.phone}
                onChange={e => setEditProfile({ ...editProfile, phone: e.target.value })}
                className="bg-brand-bg border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-violet/55 transition-all"
              />
            </div>

            {/* Location */}
            <div className="sm:col-span-2 flex flex-col gap-2">
              <label className="text-xs text-gray-400 font-semibold uppercase">Địa chỉ</label>
              <input
                type="text"
                value={editProfile.location}
                onChange={e => setEditProfile({ ...editProfile, location: e.target.value })}
                className="bg-brand-bg border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-violet/55 transition-all"
              />
            </div>
          </div>
        )}

        {/* Tab: Skills */}
        {activeTab === 'skills' && (
          <div className="flex flex-col gap-6 animate-fade-in">
            {/* List current skills */}
            <div className="flex flex-col gap-3">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">Danh sách kỹ năng hiện tại</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {editProfile.skills.map((skill, idx) => (
                  <div key={idx} className="bg-brand-bg/50 border border-brand-border px-3.5 py-2.5 rounded-xl flex items-center justify-between gap-4 text-xs">
                    <div className="flex flex-col min-w-0">
                      <span className="font-bold text-white truncate">{skill.name}</span>
                      <span className="text-[9px] text-gray-500 uppercase mt-0.5">{skill.category} · {skill.level}%</span>
                    </div>
                    <button
                      onClick={() => handleRemoveSkill(idx)}
                      className="p-1.5 rounded-lg text-gray-500 hover:text-brand-fuchsia hover:bg-white/5 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Form to add skill */}
            <div className="bg-brand-bg/40 border border-brand-border p-5 rounded-2xl flex flex-col gap-4">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1">
                <Plus className="w-4 h-4 text-brand-cyan" /> Thêm kỹ năng mới
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-500 font-semibold uppercase">Tên kỹ năng</label>
                  <input
                    type="text"
                    placeholder="Ví dụ: TikTok SEO"
                    value={newSkill.name}
                    onChange={e => setNewSkill({ ...newSkill, name: e.target.value })}
                    className="bg-brand-bg border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-500 font-semibold uppercase">Phân loại</label>
                  <select
                    value={newSkill.category}
                    onChange={e => setNewSkill({ ...newSkill, category: e.target.value as any })}
                    className="bg-brand-bg border border-white/10 rounded-xl px-3 py-2 text-xs text-gray-300 focus:outline-none cursor-pointer"
                  >
                    <option value="Strategic" className="bg-brand-card">Strategic</option>
                    <option value="Creative" className="bg-brand-card">Creative</option>
                    <option value="Technical" className="bg-brand-card">Technical</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-500 font-semibold uppercase">Độ thuần thục ({newSkill.level}%)</label>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    step="5"
                    value={newSkill.level}
                    onChange={e => setNewSkill({ ...newSkill, level: parseInt(e.target.value) })}
                    className="h-7 cursor-pointer accent-brand-violet"
                  />
                </div>
              </div>

              <button
                onClick={handleAddSkill}
                className="self-end px-4 py-2 bg-brand-cyan text-brand-bg font-bold text-xs rounded-lg hover:shadow-md cursor-pointer"
              >
                Thêm vào bộ kỹ năng
              </button>
            </div>
          </div>
        )}

        {/* Tab: Experiences */}
        {activeTab === 'experience' && (
          <div className="flex flex-col gap-6 animate-fade-in">
            {/* List experiences */}
            <div className="flex flex-col gap-4">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">Lịch sử kinh nghiệm</h3>
              <div className="flex flex-col gap-4">
                {editProfile.experiences.map((exp, idx) => (
                  <div key={idx} className="bg-brand-bg/50 border border-brand-border p-4 rounded-xl flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-1.5 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white">{exp.role}</span>
                        <span className="text-[9px] bg-brand-cyan/15 text-brand-cyan px-2 py-0.5 rounded-full">{exp.period}</span>
                      </div>
                      <span className="font-semibold text-brand-fuchsia">{exp.company}</span>
                      <ul className="list-disc pl-4 flex flex-col gap-1 text-[11px] text-gray-400 mt-1">
                        {exp.description.map((bullet, bIdx) => (
                          <li key={bIdx}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                    <button
                      onClick={() => handleRemoveExp(idx)}
                      className="p-1.5 rounded-lg text-gray-500 hover:text-brand-fuchsia hover:bg-white/5 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Form to add experience */}
            <div className="bg-brand-bg/40 border border-brand-border p-5 rounded-2xl flex flex-col gap-4">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1">
                <Plus className="w-4 h-4 text-brand-cyan" /> Thêm lịch sử làm việc
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-500 font-semibold uppercase">Vị trí (Role)</label>
                  <input
                    type="text"
                    placeholder="Ví dụ: TikTok Strategist"
                    value={newExp.role}
                    onChange={e => setNewExp({ ...newExp, role: e.target.value })}
                    className="bg-brand-bg border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-500 font-semibold uppercase">Công ty (Company)</label>
                  <input
                    type="text"
                    placeholder="Ví dụ: Viral Media Agency"
                    value={newExp.company}
                    onChange={e => setNewExp({ ...newExp, company: e.target.value })}
                    className="bg-brand-bg border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-500 font-semibold uppercase">Thời gian (Period)</label>
                  <input
                    type="text"
                    placeholder="Ví dụ: 10/2024 - Hiện tại"
                    value={newExp.period}
                    onChange={e => setNewExp({ ...newExp, period: e.target.value })}
                    className="bg-brand-bg border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-gray-500 font-semibold uppercase">Mô tả chi tiết công việc (Mỗi ý một dòng)</label>
                <textarea
                  rows={3}
                  placeholder="Xây dựng kịch bản video ngắn...&#10;Đo lường GMV tăng trưởng 35%..."
                  value={newExp.description}
                  onChange={e => setNewExp({ ...newExp, description: e.target.value })}
                  className="bg-brand-bg border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none resize-none"
                />
              </div>

              <button
                onClick={handleAddExp}
                className="self-end px-4 py-2 bg-brand-cyan text-brand-bg font-bold text-xs rounded-lg hover:shadow-md cursor-pointer"
              >
                Thêm kinh nghiệm
              </button>
            </div>
          </div>
        )}

        {/* Save button trigger */}
        <div className="border-t border-brand-border pt-4 flex justify-end">
          <button
            onClick={handleSave}
            className="px-6 py-3 bg-gradient-to-r from-brand-violet to-brand-fuchsia text-white font-bold text-xs rounded-xl flex items-center gap-1.5 hover:shadow-lg transition-all cursor-pointer"
          >
            <Save className="w-4 h-4" />
            Lưu thay đổi hồ sơ
          </button>
        </div>
      </div>

      {/* Right side: Live Preview panel */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        <div className="bg-brand-card border border-brand-border p-6 rounded-3xl lg:sticky lg:top-24 flex flex-col gap-5">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-brand-border pb-3 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" /> Live Preview (Trang chủ)
          </h3>
          
          {/* Mocked Home Hero section preview */}
          <div className="bg-brand-bg/60 border border-brand-border/60 p-5 rounded-2xl flex flex-col gap-3.5 relative overflow-hidden">
            {/* Glowing spot */}
            <div className="absolute top-[-20%] left-[-20%] w-[100px] h-[100px] bg-brand-violet/10 blur-[30px] pointer-events-none" />

            <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-white font-bold text-xs">
              D
            </div>

            <div className="flex flex-col gap-1 mt-1">
              <span className="text-[8px] bg-brand-violet/20 border border-brand-violet/30 text-brand-violet px-2 py-0.5 rounded-full font-bold self-start uppercase">
                Open to work
              </span>
              <h4 className="text-white text-xs font-bold mt-1">Xin chào, mình là</h4>
              <h3 className="text-base font-display font-extrabold bg-gradient-to-r from-brand-violet via-brand-pink to-brand-cyan bg-clip-text text-transparent leading-tight mt-0.5">
                {editProfile.name || 'Họ và tên'}
              </h3>
              <p className="text-[10px] text-gray-300 font-semibold leading-tight mt-0.5">
                {editProfile.title || 'Creative Specialist'}
              </p>
            </div>

            <p className="text-[9px] text-gray-500 leading-normal line-clamp-3 italic">
              "{editProfile.bio || 'Mô tả ngắn của bạn'}"
            </p>

            <div className="border-t border-brand-border/50 pt-2 flex items-center justify-between text-[8px] text-gray-500 font-bold uppercase mt-1">
              <span>{editProfile.email}</span>
              <span className="text-brand-cyan">{editProfile.location.split(',')[0]}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ProfileManagement;

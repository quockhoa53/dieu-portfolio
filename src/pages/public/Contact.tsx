import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Calendar, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { budgetRanges, servicesList } from '../../data/contactData';

export const Contact: React.FC = () => {
  const { profile, addContactMessage } = useApp();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    serviceInterested: 'Content Strategy' as any,
    budget: budgetRanges[1],
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Booking scheduler dummy state
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    addContactMessage(formData);
    setFormSubmitted(true);
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        company: '',
        serviceInterested: 'Content Strategy',
        budget: budgetRanges[1],
        message: ''
      });
      setFormSubmitted(false);
    }, 4000);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingDate || !bookingTime) return;
    setBookingSubmitted(true);
    setTimeout(() => {
      setBookingDate('');
      setBookingTime('');
      setBookingSubmitted(false);
    }, 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20 w-full flex flex-col gap-16">
      {/* Page Title */}
      <div className="flex flex-col gap-3">
        <div className="inline-flex items-center gap-1.5 self-start bg-brand-cyan/10 border border-brand-cyan/30 px-3 py-1 rounded-full text-xs font-semibold text-brand-cyan">
          Kết nối liên hệ
        </div>
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white tracking-tight text-glow">
          Hãy Tạo Nên <span className="gradient-text-primary">Điều Kỳ Diệu Cùng Nhau</span>
        </h2>
        <p className="text-gray-400 text-xs md:text-sm max-w-xl leading-relaxed">
          Bạn sẵn sàng nâng tầm thương hiệu cá nhân hoặc tăng trưởng doanh thu TikTok? Liên hệ với Diệu ngay hôm nay để được tư vấn chiến lược miễn phí.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left col: Contact info & Calendly dummy booking */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          {/* Card list contact */}
          <div className="bg-brand-card border border-brand-border p-6 rounded-3xl flex flex-col gap-6">
            <h3 className="text-base font-bold text-white tracking-wider border-b border-brand-border pb-4">
              Thông tin trực tiếp
            </h3>
            
            <div className="flex flex-col gap-4 text-xs md:text-sm">
              {/* Email */}
              <a href={`mailto:${profile.email}`} className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors group">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-brand-cyan group-hover:border-brand-cyan/50 transition-colors">
                  <Mail className="w-4.5 h-4.5" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-[10px] text-gray-500 font-semibold uppercase">Email</span>
                  <span className="text-white font-medium mt-0.5 truncate">{profile.email}</span>
                </div>
              </a>

              {/* Phone */}
              <a href={`tel:${profile.phone}`} className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors group">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-brand-fuchsia group-hover:border-brand-fuchsia/50 transition-colors">
                  <Phone className="w-4.5 h-4.5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-gray-500 font-semibold uppercase">Điện thoại</span>
                  <span className="text-white font-medium mt-0.5">{profile.phone}</span>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-4 text-gray-400 group">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-brand-violet">
                  <MapPin className="w-4.5 h-4.5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-gray-500 font-semibold uppercase">Địa bàn hoạt động</span>
                  <span className="text-white font-medium mt-0.5">{profile.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Calendly simulator booking */}
          <div className="bg-brand-card border border-brand-border p-6 rounded-3xl flex flex-col gap-5">
            <h3 className="text-base font-bold text-white tracking-wider flex items-center gap-1.5">
              <Calendar className="w-5 h-5 text-brand-cyan" />
              Đặt lịch họp nhanh (15 phút)
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Chọn thời gian rảnh của bạn dưới đây để nhận lịch Google Meet tự động họp tư vấn chiến lược tiếp thị đa kênh cùng Diệu.
            </p>

            {bookingSubmitted ? (
              <div className="text-center py-6 flex flex-col items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl">
                <CheckCircle className="w-6 h-6 text-emerald-400" />
                <h4 className="text-xs font-bold text-white">Đã đặt lịch thành công!</h4>
                <p className="text-[10px] text-gray-400">Link họp Google Meet đã được gửi qua email của bạn.</p>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="flex flex-col gap-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] text-gray-500 font-semibold uppercase">Chọn ngày</label>
                    <input
                      type="date"
                      required
                      value={bookingDate}
                      onChange={e => setBookingDate(e.target.value)}
                      className="bg-brand-bg border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-cyan/50 cursor-pointer animate-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] text-gray-500 font-semibold uppercase">Chọn giờ</label>
                    <select
                      required
                      value={bookingTime}
                      onChange={e => setBookingTime(e.target.value)}
                      className="bg-brand-bg border border-white/10 rounded-xl px-3 py-2 text-xs text-gray-300 focus:outline-none focus:border-brand-cyan/50 cursor-pointer"
                    >
                      <option value="">Chọn khung giờ</option>
                      <option value="09:00 - 09:15" className="bg-brand-card text-white">09:00 - 09:15</option>
                      <option value="10:30 - 10:45" className="bg-brand-card text-white">10:30 - 10:45</option>
                      <option value="14:00 - 14:15" className="bg-brand-card text-white">14:00 - 14:15</option>
                      <option value="16:00 - 16:15" className="bg-brand-card text-white">16:00 - 16:15</option>
                    </select>
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-brand-cyan text-brand-bg font-bold text-xs hover:shadow-lg hover:shadow-brand-cyan/20 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Clock className="w-3.5 h-3.5" />
                  Xác nhận đặt lịch họp
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Right col: Contact Form */}
        <div className="lg:col-span-7 bg-brand-card border border-brand-border p-6 md:p-8 rounded-3xl shadow-xl flex flex-col justify-center">
          <h3 className="text-lg font-bold text-white tracking-wider mb-6">
            Gửi yêu cầu chi tiết
          </h3>

          {formSubmitted ? (
            <div className="text-center py-16 flex flex-col items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-white">Đã tiếp nhận yêu cầu!</h3>
              <p className="text-xs text-gray-400 max-w-sm">
                Thông tin của bạn đã được ghi nhận trong danh sách liên hệ khách hàng của Diệu. Diệu sẽ kiểm tra và phản hồi lại bạn sau ít giờ làm việc.
              </p>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Name */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] text-gray-400 font-semibold uppercase">Họ và tên <span className="text-brand-fuchsia">*</span></label>
                <input
                  type="text"
                  required
                  placeholder="Nguyễn Văn A"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-brand-violet/50 transition-all"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] text-gray-400 font-semibold uppercase">Email liên hệ <span className="text-brand-fuchsia">*</span></label>
                <input
                  type="email"
                  required
                  placeholder="nguyenvana@gmail.com"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-brand-violet/50 transition-all"
                />
              </div>

              {/* Company */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] text-gray-400 font-semibold uppercase">Công ty / Thương hiệu</label>
                <input
                  type="text"
                  placeholder="Ví dụ: GlowUp Cosmetics"
                  value={formData.company}
                  onChange={e => setFormData({ ...formData, company: e.target.value })}
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-brand-violet/50 transition-all"
                />
              </div>

              {/* Service */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] text-gray-400 font-semibold uppercase">Dịch vụ quan tâm</label>
                <select
                  value={formData.serviceInterested}
                  onChange={e => setFormData({ ...formData, serviceInterested: e.target.value as any })}
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-gray-300 focus:outline-none focus:border-brand-violet/50 transition-all cursor-pointer"
                >
                  {servicesList.map(s => (
                    <option key={s.id} value={s.id} className="bg-brand-card text-white">
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Budget */}
              <div className="sm:col-span-2 flex flex-col gap-2">
                <label className="text-[10px] text-gray-400 font-semibold uppercase">Ngân sách dự tính</label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mt-1">
                  {budgetRanges.map((range, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setFormData({ ...formData, budget: range })}
                      className={`py-2 px-1 rounded-lg border text-[9px] font-semibold text-center transition-all cursor-pointer ${
                        formData.budget === range
                          ? 'bg-brand-violet border-brand-violet text-white glow-violet'
                          : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/20'
                      }`}
                    >
                      {range.replace(' VND', '')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div className="sm:col-span-2 flex flex-col gap-2">
                <label className="text-[10px] text-gray-400 font-semibold uppercase">Mô tả chi tiết dự án <span className="text-brand-fuchsia">*</span></label>
                <textarea
                  required
                  rows={4}
                  placeholder="Mô tả tóm tắt nhu cầu chiến dịch, mục tiêu và thời hạn của bạn..."
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-brand-violet/50 transition-all resize-none"
                />
              </div>

              {/* Submit */}
              <div className="sm:col-span-2 flex justify-end mt-2">
                <button
                  type="submit"
                  className="px-8 py-3 bg-gradient-to-r from-brand-violet to-brand-fuchsia text-white font-bold text-xs rounded-xl hover:shadow-lg transition-all cursor-pointer flex items-center gap-1.5"
                >
                  Gửi yêu cầu đi
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
export default Contact;

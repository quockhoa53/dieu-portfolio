import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Video, FileText, UserCheck, ArrowRight, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { servicesData } from '../../data/contactData';

export const Services: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Compass': return <Compass className="w-6 h-6 text-brand-cyan" />;
      case 'Video': return <Video className="w-6 h-6 text-brand-fuchsia" />;
      case 'FileText': return <FileText className="w-6 h-6 text-brand-violet" />;
      case 'UserCheck': return <UserCheck className="w-6 h-6 text-brand-pink" />;
      default: return <Compass className="w-6 h-6 text-brand-cyan" />;
    }
  };

  const processSteps = [
    {
      step: "01",
      title: "Nhận brief & Phân tích",
      desc: "Lắng nghe nhu cầu sản phẩm, phân tích đối thủ cạnh tranh và phác họa chân dung tệp khách hàng Gen Z."
    },
    {
      step: "02",
      title: "Lập chiến lược & Đề xuất",
      desc: "Xây dựng Content Pillar, ý tưởng kịch bản TikTok/LinkedIn và đề xuất KPI số liệu cam kết cụ thể."
    },
    {
      step: "03",
      title: "Sản xuất nội dung",
      desc: "Trực tiếp viết kịch bản, quay dựng video ngắn chất lượng cao hoặc biên tập các bài copywriting chuẩn SEO."
    },
    {
      step: "04",
      title: "Đo lường & Tối ưu",
      desc: "Theo dõi số liệu view, tương tác, tỷ lệ chuyển đổi và điều chỉnh kế hoạch để đạt GMV doanh thu tối đa."
    }
  ];

  const faqs = [
    {
      q: "Phan Thị Diệu có trực tiếp sản xuất video ngắn hay chỉ viết kịch bản?",
      a: "Diệu cung cấp dịch vụ trọn gói. Với vai trò là Video Producer, Diệu sẽ trực tiếp tham gia lên ý tưởng kịch bản, biên tập kịch bản chi tiết, hướng dẫn diễn xuất/KOCs, và trực tiếp thực hiện công việc edit hậu kỳ (Cắt ghép, chèn hiệu ứng, lồng tiếng, phụ đề...) để đảm bảo video đạt chất lượng tối ưu nhất."
    },
    {
      q: "Ngân sách tối thiểu để triển khai một chiến dịch là bao nhiêu?",
      a: "Tùy thuộc vào quy mô dự án. Với gói lẻ viết bài SEO hoặc cố vấn định vị thương hiệu, ngân sách có thể từ 1.5 - 10 triệu VND. Đối với gói sản xuất chuỗi video ngắn TikTok/Reels hoặc quản lý social media trọn gói hàng tháng, ngân sách đề xuất tối thiểu từ 15 - 30 triệu VND để đạt hiệu quả chuyển đổi tốt nhất."
    },
    {
      q: "Tôi có được tích hợp các công cụ AI vào quy trình làm việc không?",
      a: "Hoàn toàn có. Diệu ứng dụng các công cụ AI (ChatGPT, Claude, Midjourney) để hỗ trợ quy trình nghiên cứu từ khóa, tạo outline nhanh và thiết kế mockup hình ảnh nhằm tiết kiệm thời gian lên đến 40%. Diệu cũng có thể bàn giao bộ prompt mẫu được thiết kế riêng cho thương hiệu của bạn."
    },
    {
      q: "Quy trình thanh toán và cam kết KPI diễn ra như thế nào?",
      a: "Hợp đồng sẽ được chia làm 2 đợt thanh toán (Tạm ứng 50% trước khi triển khai và 50% sau khi hoàn thành nghiệm thu báo cáo). Mọi chiến dịch đều đi kèm các điều khoản cam kết KPI rõ ràng về số lượng bài viết, lượt hiển thị tự nhiên hoặc tỷ lệ chuyển đổi lead đăng ký."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20 w-full flex flex-col gap-20">
      {/* Title Header */}
      <div className="flex flex-col gap-3">
        <div className="inline-flex items-center gap-1.5 self-start bg-brand-cyan/10 border border-brand-cyan/30 px-3 py-1 rounded-full text-xs font-semibold text-brand-cyan">
          Báo giá dịch vụ
        </div>
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white tracking-tight text-glow">
          Dịch Vụ & <span className="gradient-text-primary">Quy Trình Hợp Tác</span>
        </h2>
        <p className="text-gray-400 text-xs md:text-sm max-w-xl leading-relaxed">
          Bảng báo giá các gói dịch vụ tiếp thị đa dạng và quy trình làm việc chuẩn chỉnh cam kết mang lại hiệu quả chuyển đổi vượt bậc cho doanh nghiệp.
        </p>
      </div>

      {/* Services Grid (Pricing list) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {servicesData.map((service, idx) => (
          <div
            key={idx}
            className="bg-brand-card border border-brand-border rounded-3xl p-6 md:p-8 flex flex-col justify-between hover:border-brand-violet/40 hover:shadow-xl hover:shadow-brand-violet/5 transition-all gap-8"
          >
            <div className="flex flex-col gap-6">
              {/* Header card info */}
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  {getServiceIcon(service.icon)}
                </div>
                <span className="text-xs font-bold text-brand-cyan bg-brand-cyan/10 border border-brand-cyan/20 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                  {service.price}
                </span>
              </div>

              {/* Text info */}
              <div className="flex flex-col gap-3">
                <h3 className="text-lg md:text-xl font-display font-bold text-white leading-tight">
                  {service.title}
                </h3>
                <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
                  {service.desc}
                </p>
              </div>

              {/* Features list */}
              <div className="flex flex-col gap-2.5 pt-4 border-t border-brand-border/60">
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Hạng mục bao gồm:</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                  {service.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2 text-xs text-gray-300">
                      <Check className="w-3.5 h-3.5 text-brand-fuchsia shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Link button to contact */}
            <Link
              to="/contact"
              className="w-full py-3.5 bg-gradient-to-r from-brand-violet to-brand-fuchsia text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 hover:shadow-lg transition-all cursor-pointer"
            >
              Liên hệ đăng ký gói
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ))}
      </div>

      {/* Collaboration workflow process */}
      <section className="flex flex-col gap-10 bg-brand-card/20 border border-brand-border p-8 rounded-3xl">
        <div className="text-center max-w-xl mx-auto flex flex-col gap-2">
          <h3 className="text-xs font-bold text-brand-fuchsia uppercase tracking-wider">Quy trình làm việc</h3>
          <h2 className="text-2xl font-display font-bold text-white">4 Bước Hợp Tác Chuyên Nghiệp</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mt-4 relative">
          {/* Connector line (desktop) */}
          <div className="hidden sm:block absolute top-[52px] left-[15%] right-[15%] h-0.5 bg-brand-border z-0" />

          {processSteps.map((step, idx) => (
            <div key={idx} className="flex flex-col items-center text-center gap-4 relative z-10">
              <div className="w-14 h-14 rounded-full bg-brand-bg border-2 border-brand-violet text-white font-display font-extrabold text-lg flex items-center justify-center shadow-lg">
                {step.step}
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-xs md:text-sm font-bold text-white leading-tight">{step.title}</h3>
                <p className="text-[11px] md:text-xs text-gray-400 leading-relaxed max-w-[200px] mx-auto">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs Section */}
      <section className="max-w-3xl mx-auto w-full flex flex-col gap-8">
        <div className="text-center">
          <h3 className="text-xs font-bold text-brand-violet uppercase tracking-wider mb-2">Thắc mắc thường gặp</h3>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white">Giải Đáp Thắc Mắc</h2>
        </div>

        <div className="flex flex-col gap-4 mt-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-brand-card border border-brand-border rounded-2xl overflow-hidden transition-all"
              >
                {/* FAQ trigger button */}
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between text-xs md:text-sm font-bold text-white hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-brand-cyan" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                </button>

                {/* FAQ answer text */}
                {isOpen && (
                  <div className="p-5 border-t border-brand-border/60 text-xs md:text-sm text-gray-400 leading-relaxed bg-brand-bg/40 animate-fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
export default Services;

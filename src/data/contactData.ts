export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  company?: string;
  serviceInterested: 'Content Strategy' | 'Video Marketing' | 'Copywriting' | 'Branding' | 'Full Package';
  budget: string;
  message: string;
  status: 'New' | 'Contacted' | 'In Discussion' | 'Closed' | 'Spam';
  createdDate: string; // YYYY-MM-DD
  notes?: string;
}

export const contactData: ContactMessage[] = [
  {
    id: "msg-1",
    name: "Nguyễn Văn Hùng",
    email: "hung.nguyen@glowupcosmetics.vn",
    company: "GlowUp Cosmetics Vietnam",
    serviceInterested: "Video Marketing",
    budget: "30M - 50M VND",
    message: "Chào Diệu, anh xem kênh TikTok của em thấy nội dung rất sáng tạo và giữ chân người xem tốt. Bên anh sắp ra mắt dòng son dưỡng mới và muốn hợp tác cùng em làm chuỗi 10 video review + booking KOCs. Mong nhận được phản hồi sớm từ em.",
    status: "In Discussion",
    createdDate: "2026-07-02",
    notes: "Đã họp lần 1 bàn về outline kịch bản và định hướng phong cách trẻ trung. Anh Hùng khá thích định hướng này."
  },
  {
    id: "msg-2",
    name: "Trần Thị Mai",
    email: "mai.tran@ecoeat.vn",
    company: "EcoEat Startup",
    serviceInterested: "Content Strategy",
    budget: "20M - 30M VND",
    message: "EcoEat muốn thuê em xây dựng bộ cẩm nang nội dung Social Media (Facebook & Instagram) cho quý 3. Em gửi cho chị báo giá chi tiết và các case study tương tự em từng làm nhé.",
    status: "Contacted",
    createdDate: "2026-07-01",
    notes: "Đã gửi mail đính kèm profile + báo giá sơ bộ. Đang chờ chị Mai phản hồi lịch hẹn gọi trao đổi thêm."
  },
  {
    id: "msg-3",
    name: "Phạm Minh Tuấn",
    email: "tuan.pham@vietdecor.com",
    company: "Nội thất Việt Decor",
    serviceInterested: "Branding",
    budget: "50M+ VND",
    message: "Bên anh làm nội thất văn phòng, đang muốn tái định vị thương hiệu để hướng tới khách hàng là các công ty công nghệ trẻ trung. Anh muốn đặt dịch vụ tư vấn thương hiệu toàn diện của em.",
    status: "New",
    createdDate: "2026-07-03",
    notes: "Thông tin liên hệ mới nhận. Cần check lịch trống và liên hệ ngay trong hôm nay."
  },
  {
    id: "msg-4",
    name: "Lê Hoàng Long",
    email: "long.le89@gmail.com",
    company: "Cá nhân",
    serviceInterested: "Copywriting",
    budget: "Dưới 10M VND",
    message: "Tôi muốn nhờ viết 5 bài PR đăng báo tuổi trẻ để quảng bá thương hiệu cá nhân của mình. Chi phí thế nào?",
    status: "Closed",
    createdDate: "2026-06-25",
    notes: "Không đạt thỏa thuận về ngân sách và thời gian hoàn thành gấp gáp. Đã lịch sự từ chối."
  },
  {
    id: "msg-5",
    name: "CryptoBot Winner",
    email: "bot@wincrypto.xyz",
    company: "Spam Company",
    serviceInterested: "Full Package",
    budget: "50M+ VND",
    message: "FREE BTC EARN MONEY NOW AT WWW.WINCRYPTO.XYZ FAST CASH 100% WORKING!!!",
    status: "Spam",
    createdDate: "2026-06-28",
    notes: "Hệ thống tự động gắn nhãn Spam."
  }
];
export const servicesList = [
  { id: 'Content Strategy', name: 'Content Strategy (Chiến lược nội dung)' },
  { id: 'Video Marketing', name: 'Video Marketing (Video ngắn TikTok/Reels)' },
  { id: 'Copywriting', name: 'Copywriting (Viết bài PR, SEO, Sales Page)' },
  { id: 'Branding', name: 'Branding (Định vị & Thương hiệu cá nhân)' },
  { id: 'Full Package', name: 'Full Package (Hợp tác toàn diện)' }
];
export const budgetRanges = [
  'Dưới 10 triệu VND',
  '10 - 20 triệu VND',
  '20 - 30 triệu VND',
  '30 - 50 triệu VND',
  'Trên 50 triệu VND'
];
export const servicesData = [
  {
    title: "Content Strategy",
    desc: "Xây dựng chiến lược nội dung tổng thể đa kênh, nghiên cứu từ khóa và insight khách hàng, lập Content Calendar chi tiết giúp thương hiệu đi đúng hướng.",
    features: ["Nghiên cứu đối thủ cạnh tranh", "Phác họa chân dung khách hàng", "Lên kế hoạch Content Calendar 30 ngày", "Bộ từ khóa SEO cốt lõi"],
    price: "Từ 15.000.000đ / tháng",
    icon: "Compass"
  },
  {
    title: "Video Marketing (Short-form)",
    desc: "Sản xuất trọn gói video ngắn cho TikTok, Facebook Reels, Instagram Reels. Từ kịch bản chuẩn AIDA, tuyển diễn viên/KOCs đến hậu kỳ CapCut/Premiere chuyên nghiệp.",
    features: ["Kịch bản chuẩn AIDA kích thích chuyển đổi", "Quay dựng video chất lượng cao", "Lồng nhạc & phụ đề thông minh", "Tối ưu hóa hashtag & SEO TikTok"],
    price: "Từ 25.000.000đ / gói 12 video",
    icon: "Video"
  },
  {
    title: "Copywriting & SEO Articles",
    desc: "Viết bài PR, bài viết blog chuyên sâu chuẩn SEO, nội dung trang Landing Page thúc đẩy mua hàng. Ứng dụng AI giúp tối ưu thời gian nhưng vẫn mang bản sắc riêng thương hiệu.",
    features: ["Nghiên cứu từ khóa Ahrefs", "Bài viết chất lượng cao > 1500 từ", "Thiết kế ảnh minh họa cơ bản", "Đo lường & báo cáo traffic hàng tháng"],
    price: "Từ 1.500.000đ / bài viết",
    icon: "FileText"
  },
  {
    title: "Personal Branding Consultation",
    desc: "Tư vấn và trực tiếp xây dựng thương hiệu cá nhân trên các mạng xã hội (đặc biệt là LinkedIn & TikTok) dành cho CEOs, Founders và Experts.",
    features: ["Định vị phong cách cá nhân (Thought Leadership)", "Tối ưu hồ sơ cá nhân chuẩn chỉnh", "Ghostwriting bài viết chuyên sâu hàng tuần", "Hỗ trợ kết nối truyền thông báo chí"],
    price: "Liên hệ báo giá chi tiết",
    icon: "UserCheck"
  }
];

export interface ChecklistItem {
  id: string;
  text: string;
  isCompleted: boolean;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  campaign: string;
  priority: 'Low' | 'Medium' | 'High';
  deadline: string; // YYYY-MM-DD
  status: 'Todo' | 'Doing' | 'Review' | 'Done';
  checklist: ChecklistItem[];
  notes?: string;
  aiSuggestions?: string;
}

export const campaignsData: string[] = [
  "Mỹ phẩm GlowUp - TikTok Viral",
  "Tái định vị App EcoEat",
  "Thương hiệu cá nhân CEO EdTech Hub",
  "SEO Blog NextGen Academy",
  "Branding Cá nhân - Phan Thị Diệu"
];

export const plannerData: Task[] = [
  {
    id: "task-1",
    title: "Nghiên cứu xu hướng âm nhạc & Filter TikTok tháng 7",
    description: "Tìm kiếm các bản nhạc đang hot trên TikTok Việt Nam và các filter được nhiều người dùng để lên kịch bản bắt trend cho mỹ phẩm GlowUp.",
    campaign: "Mỹ phẩm GlowUp - TikTok Viral",
    priority: "High",
    deadline: "2026-07-05",
    status: "Doing",
    checklist: [
      { id: "c1", text: "Xem 50 video xu hướng ngành mỹ phẩm", isCompleted: true },
      { id: "c2", text: "Lọc 3 bản nhạc và 2 filter phù hợp", isCompleted: false },
      { id: "c3", text: "Viết 3 kịch bản ngắn áp dụng nhạc vừa chọn", isCompleted: false }
    ],
    notes: "Nên ưu tiên các đoạn nhạc vui tươi, tiết tấu nhanh phù hợp với nhóm tuổi 18-22.",
    aiSuggestions: "Gợi ý từ AI: Bản nhạc 'Sunset Glow' đang tăng trưởng 40% lượng video đăng mỗi ngày tại VN. Thử kết hợp hiệu ứng transition 'Before/After' mụn đầu đen."
  },
  {
    id: "task-2",
    title: "Phỏng vấn CEO EdTech Hub để viết bài LinkedIn số 12",
    description: "Chuẩn bị câu hỏi và hẹn lịch phỏng vấn nhanh CEO về chủ đề 'Làm sao để nhân sự Gen Z gắn kết với văn hóa làm việc hybrid'.",
    campaign: "Thương hiệu cá nhân CEO EdTech Hub",
    priority: "Medium",
    deadline: "2026-07-06",
    status: "Todo",
    checklist: [
      { id: "c4", text: "Lên danh sách 5 câu hỏi cốt lõi", isCompleted: true },
      { id: "c5", text: "Gửi lịch hẹn qua Outlook", isCompleted: false },
      { id: "c6", text: "Thực hiện phỏng vấn (ghi âm)", isCompleted: false },
      { id: "c7", text: "Chuyển giọng nói thành văn bản (Transcribe)", isCompleted: false }
    ],
    notes: "Tập trung vào khía cạnh quản trị nhân sự thực tế, không lý thuyết suông.",
    aiSuggestions: "Gợi ý từ AI: Có thể hỏi CEO về vụ xung đột ý kiến giữa nhân sự cũ và Gen Z, cách CEO dung hòa bằng công cụ đo lường KPI trực quan."
  },
  {
    id: "task-3",
    title: "Hoàn thiện Landing Page Copywriting cho chiến dịch EcoEat",
    description: "Viết nội dung chi tiết cho trang đăng ký nhận mã ưu đãi trải nghiệm xanh, tối ưu các tiêu đề kích thích hành động (CTA).",
    campaign: "Tái định vị App EcoEat",
    priority: "High",
    deadline: "2026-07-04",
    status: "Review",
    checklist: [
      { id: "c8", text: "Viết Hero section (Slogan chính)", isCompleted: true },
      { id: "c9", text: "Trình bày 3 lợi ích xanh của EcoEat", isCompleted: true },
      { id: "c10", text: "Thiết kế các nút CTA nổi bật", isCompleted: true },
      { id: "c11", text: "Kiểm tra lỗi chính tả và độ mượt của câu", isCompleted: false }
    ],
    notes: "Gửi cho nhóm thiết kế để họ ráp mockup Figma.",
    aiSuggestions: "Gợi ý từ AI: Thay vì dùng nút bấm 'Đăng ký ngay', thử dùng 'Nhận bữa ăn xanh - giảm 30%' để tăng tỷ lệ click lên 15%."
  },
  {
    id: "task-4",
    title: "Phân tích thứ hạng từ khóa SEO Blog tháng 6",
    description: "Sử dụng Ahrefs và Google Search Console xuất báo cáo thứ hạng các từ khóa Pillar và Cluster của NextGen Academy.",
    campaign: "SEO Blog NextGen Academy",
    priority: "Low",
    deadline: "2026-07-10",
    status: "Todo",
    checklist: [
      { id: "c12", text: "Xuất file excel từ khóa Ahrefs", isCompleted: false },
      { id: "c13", text: "Xác định 5 bài viết bị rớt top để tối ưu lại", isCompleted: false },
      { id: "c14", text: "Báo cáo cho quản lý học viện", isCompleted: false }
    ],
    notes: "Từ khóa 'hướng nghiệp Gen Z' đang bị tụt từ top 2 xuống top 5, cần viết thêm cluster hỗ trợ.",
    aiSuggestions: "Gợi ý từ AI: Bài viết 'hướng nghiệp Gen Z' đang thiếu hình ảnh minh họa thực tế, bổ sung sơ đồ mindmap có thể tăng Time-on-site thêm 40s."
  },
  {
    id: "task-5",
    title: "Chụp bộ ảnh chân thực phong cách làm việc cho Portfolio cá nhân",
    description: "Hợp tác với photographer chụp một bộ ảnh mới hiện đại tại không gian cafe xanh và co-working space để thay thế ảnh cũ trên website.",
    campaign: "Branding Cá nhân - Phan Thị Diệu",
    priority: "Medium",
    deadline: "2026-07-08",
    status: "Done",
    checklist: [
      { id: "c15", text: "Tìm địa điểm và liên hệ nháy ảnh", isCompleted: true },
      { id: "c16", text: "Chuẩn bị 3 bộ trang phục phù hợp", isCompleted: true },
      { id: "c17", text: "Tiến hành chụp ảnh", isCompleted: true },
      { id: "c18", text: "Lựa chọn 10 ảnh xuất sắc nhất để chỉnh sửa", isCompleted: true }
    ],
    notes: "Chụp cận cảnh tương tác với laptop, ipad, sổ tay lên kế hoạch.",
    aiSuggestions: "Gợi ý từ AI: Các bức ảnh có tông màu ấm áp, nhiều ánh sáng tự nhiên sẽ tăng độ tin cậy và thân thiện với đối tác khi xem Portfolio."
  }
];

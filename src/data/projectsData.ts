export interface ProjectMetric {
  label: string;
  value: string;
  change: string; // positive or neutral
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: 'Campaign' | 'Social Media' | 'Video Content' | 'Branding' | 'SEO Article';
  shortDesc: string;
  description: string;
  client: string;
  timeline: string;
  role: string;
  objective: string;
  challenge: string;
  strategy: string;
  execution: string;
  resultDesc: string;
  isFeatured: boolean;
  thumbnail: string;
  gallery: string[];
  metrics: ProjectMetric[];
  tags: string[];
}

export const projectsData: Project[] = [
  {
    id: "1",
    title: "Chiến dịch Viral TikTok 'Chạm Gu Gen Z' - Mỹ phẩm GlowUp",
    slug: "viral-tiktok-cham-gu-gen-z",
    category: "Video Content",
    shortDesc: "Xây dựng chuỗi 15 video ngắn kết hợp thử thách hashtag tăng độ phủ thương hiệu mỹ phẩm thuần chay GlowUp trên TikTok.",
    description: "Chiến dịch 'Chạm Gu Gen Z' là một thử nghiệm táo bạo kết hợp giữa xu hướng nội dung chữa lành (healing) và thử thách biến hình trên TikTok. Mục tiêu là định hình GlowUp như một người bạn đồng hành thấu hiểu làn da và cảm xúc của thế hệ Gen Z, thay vì chỉ quảng cáo bán hàng thông thường.",
    client: "GlowUp Cosmetics Vietnam",
    timeline: "3 tháng (01/2026 - 03/2026)",
    role: "TikTok Lead & Content Producer",
    objective: "Tăng mức độ nhận diện thương hiệu GlowUp trong nhóm khách hàng từ 18-24 tuổi tại Việt Nam, thu hút 10,000 lượt tham gia hashtag challenge và nâng doanh số bán hàng trên TikTok Shop lên 40%.",
    challenge: "Thị trường mỹ phẩm thuần chay đang cạnh tranh rất khốc liệt với các ông lớn nước ngoài. Ngân sách chiến dịch tầm trung không cho phép booking hàng loạt KOL lớn.",
    strategy: "Tập trung vào 'Micro-influencers' và nội dung mang tính giáo dục hài hước, kết hợp kịch bản giải quyết nỗi đau của Gen Z (mụn học đường, áp lực đồng trang lứa). Tối ưu hóa SEO từ khóa tìm kiếm trên TikTok để tiếp cận tự nhiên.",
    execution: "Sử dụng ChatGPT viết 30 kịch bản nháp, lọc ra 15 kịch bản xuất sắc nhất. Booking 20 KOCs nhỏ có tương tác cao tự quay video theo khung kịch bản thống nhất. Tạo bản nhạc độc quyền bắt tai phối hợp cùng hiệu ứng filter biến hình đặc trưng.",
    resultDesc: "Chiến dịch thành công vượt mong đợi, đạt top thịnh hành hashtag trong 2 tuần liên tiếp, đẩy doanh thu TikTok Shop của thương hiệu đạt kỷ lục mới.",
    isFeatured: true,
    thumbnail: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=800&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&auto=format&fit=crop&q=80"
    ],
    metrics: [
      { label: "Tổng lượt xem chiến dịch", value: "15M+", change: "+150% so với mục tiêu" },
      { label: "Doanh thu TikTok Shop", value: "+55%", change: "Trong 30 ngày chiến dịch" },
      { label: "Video tham gia thử thách", value: "12,400+", change: "UGC (User Generated Content)" },
      { label: "Chi phí trên mỗi lượt xem (CPV)", value: "45đ", change: "Thấp hơn 60% mức trung bình ngành" }
    ],
    tags: ["TikTok Marketing", "Short Video", "Gen Z Branding", "KOC Campaign", "AI Scripting"]
  },
  {
    id: "2",
    title: "Tái định vị Thương hiệu & Digital Launching App EcoEat",
    slug: "tai-dinh-vi-thuong-hieu-ecoeat",
    category: "Campaign",
    shortDesc: "Chiến dịch Marketing đa kênh giới thiệu ứng dụng giao đồ ăn thuần chay và bảo vệ môi trường EcoEat tại TP.HCM.",
    description: "EcoEat cần một bước đi đột phá để thoát khỏi cái mác 'chỉ dành cho người ăn chay'. Chúng tôi định vị lại ứng dụng thành một 'phong cách sống xanh hiện đại và tiện lợi' cho dân văn phòng bận rộn muốn thanh lọc cơ thể.",
    client: "EcoEat Corporation",
    timeline: "4 tháng (08/2025 - 12/2025)",
    role: "Brand Campaign Planner & Copywriter",
    objective: "Thu hút 50,000 lượt tải app mới và 15,000 đơn hàng đầu tiên trong vòng 90 ngày sau launching tại thị trường TP.HCM.",
    challenge: "Các app giao đồ ăn khổng lồ đang khuyến mãi cực khủng. Người tiêu dùng chưa có thói quen trả giá cao hơn cho bao bì thân thiện môi trường.",
    strategy: "Đánh vào tâm lý 'Green Guilt' (tội lỗi môi trường) một cách nhẹ nhàng và tích cực. Xây dựng thông điệp: 'Một bữa ăn xanh - Bớt một túi nilon'. Thiết kế chuỗi bài viết PR chuyên sâu và Minigame tính lượng carbon cắt giảm được khi dùng app.",
    execution: "Sản xuất bộ tài liệu Launching Kit sáng tạo, tổ chức sự kiện workshop xanh tại 10 tòa nhà văn phòng lớn. Kết hợp tối ưu hóa SEO bài đăng blog và Landing Page chuyển đổi với ưu đãi tặng mã giảm giá độc quyền.",
    resultDesc: "Lượng tải app vượt chỉ tiêu nhờ sự ủng hộ mạnh mẽ của cộng đồng yêu lối sống xanh và dân văn phòng.",
    isFeatured: true,
    thumbnail: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&auto=format&fit=crop&q=80"
    ],
    metrics: [
      { label: "Tổng số lượt tải App", value: "62,000+", change: "Đạt 124% KPI đề ra" },
      { label: "Tỷ lệ đơn hàng lặp lại", value: "28%", change: "Trong tháng đầu tiên" },
      { label: "Tương tác mạng xã hội", value: "+300,000", change: "Lượt thảo luận tự nhiên" }
    ],
    tags: ["Green Marketing", "App Launching", "Brand Strategy", "PR Copywriting", "Figma Design"]
  },
  {
    id: "3",
    title: "Xây dựng Kênh LinkedIn chuyên nghiệp cho CEO EdTech Hub",
    slug: "build-linkedin-ceo-edtech-hub",
    category: "Social Media",
    shortDesc: "Xây dựng thương hiệu cá nhân (Thought Leadership) cho CEO của một trong những startup EdTech tiềm năng nhất Việt Nam.",
    description: "Thương hiệu cá nhân của người lãnh đạo đóng vai trò then chốt trong việc thu hút nhân tài và gọi vốn đầu tư. Dự án tập trung chia sẻ kiến thức chuyên sâu, góc nhìn quản trị độc đáo để đưa CEO thành một nhân vật có tầm ảnh hưởng trong ngành giáo dục công nghệ.",
    client: "EdTech Hub Vietnam",
    timeline: "6 tháng (05/2025 - 11/2025)",
    role: "Ghostwriter & Branding Consultant",
    objective: "Tăng lượng người theo dõi trên LinkedIn của CEO thêm 10,000 lượt, tăng tỷ lệ tiếp cận bài đăng tự nhiên lên 300% và tạo ra ít nhất 15 cơ hội hợp tác kinh doanh trực tiếp.",
    challenge: "CEO vô cùng bận rộn và không có thời gian viết bài hàng tuần. Nội dung công nghệ giáo dục dễ bị khô khan, hàn lâm và khó tạo tính kết nối.",
    strategy: "Thiết lập quy trình phỏng vấn nhanh CEO 30 phút mỗi tuần để khai thác chất liệu thực tế. Sau đó biên tập lại thành các bài viết mang đậm văn phong cá nhân, chia sẻ theo công thức: 50% Bài học xương máu + 30% Xu hướng công nghệ + 20% Câu chuyện cuộc sống đời thường.",
    execution: "Sử dụng Notion để lập Content Calendar. Lồng ghép hình ảnh hậu trường chân thực và biểu đồ tự thiết kế bằng Figma. Tương tác tích cực với bài đăng của các chuyên gia đầu ngành khác để kéo traffic.",
    resultDesc: "CEO nhận được nhiều lời mời làm diễn giả và sự chú ý lớn từ các quỹ đầu tư lớn tại Việt Nam và Singapore.",
    isFeatured: true,
    thumbnail: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&auto=format&fit=crop&q=80"
    ],
    metrics: [
      { label: "Tăng trưởng Followers", value: "+12,500", change: "Từ 1,200 lên gần 14,000" },
      { label: "Tổng lượt hiển thị bài viết", value: "2.4M", change: "Trong 6 tháng triển khai" },
      { label: "Inbound Leads hợp tác", value: "21", change: "Liên hệ trực tiếp qua LinkedIn inbox" }
    ],
    tags: ["Personal Branding", "LinkedIn Organic", "Executive Communications", "Ghostwriting"]
  },
  {
    id: "4",
    title: "Tối ưu hóa Phễu Nội dung & SEO Blog cho Học viện Kỹ năng NextGen",
    slug: "seo-blog-funnel-nextgen-academy",
    category: "SEO Article",
    shortDesc: "Xây dựng chiến lược Pillar-Cluster nội dung chuẩn SEO kết hợp phễu chuyển đổi giúp thu hút học viên đăng ký khóa học tự nhiên.",
    description: "Học viện NextGen muốn giảm phụ thuộc vào chi phí chạy quảng cáo Facebook đang ngày càng đắt đỏ bằng cách xây dựng hệ thống bài viết giá trị cao, giải đáp trực tiếp các câu hỏi của phụ huynh và học sinh về định hướng nghề nghiệp thời đại số.",
    client: "NextGen Academy",
    timeline: "5 tháng (02/2025 - 07/2025)",
    role: "SEO Content Strategist & Specialist Writer",
    objective: "Đưa ít nhất 15 từ khóa cốt lõi lên Top 3 Google Search và đạt 30,000 lượt truy cập tự nhiên (organic traffic) hàng tháng cho website học viện.",
    challenge: "Các trung tâm kỹ năng mọc lên như nấm, tài liệu SEO trên mạng rất trùng lặp và nhàm chán. Tỷ lệ chuyển đổi từ đọc blog sang đăng ký tư vấn thường rất thấp.",
    strategy: "Triển khai cấu trúc Pillar Page (Trang trụ cột) về định hướng nghề nghiệp, liên kết tới các Cluster (bài bổ trợ) chuyên sâu. Lồng ghép tài liệu Ebook miễn phí (Lead Magnet) ở cuối bài để thu thập email học viên tiềm năng.",
    execution: "Nghiên cứu từ khóa bằng Ahrefs, ứng dụng AI hỗ trợ viết dàn bài và tối ưu mật độ từ khóa. Thiết kế và viết nội dung cho 3 trang trụ cột và 25 bài viết cluster chất lượng cao, có độ dài trung bình 2,000 chữ/bài.",
    resultDesc: "Chiến dịch giúp học viện duy trì lượng đăng ký tư vấn đều đặn mà không cần tăng ngân sách quảng cáo.",
    isFeatured: false,
    thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop&q=80"
    ],
    metrics: [
      { label: "Lượt truy cập tự nhiên", value: "34,500/tháng", change: "+15% so với cam kết ban đầu" },
      { label: "Từ khóa lọt Top 3 Google", value: "19 từ khóa", change: "Bao gồm cả từ khóa cạnh tranh cao" },
      { label: "Số lượng Emails đăng ký nhận quà", value: "3,800+", change: "Tỷ lệ chuyển đổi phễu đạt 11%" }
    ],
    tags: ["SEO Strategy", "Copywriting", "Inbound Marketing", "Lead Generation", "Ahrefs"]
  }
];

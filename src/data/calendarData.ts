export interface ContentCalendarItem {
  id: string;
  title: string;
  platform: 'TikTok' | 'LinkedIn' | 'Facebook' | 'Instagram' | 'Blog';
  contentType: 'Post' | 'Reel' | 'Story' | 'Article' | 'Email';
  publishDate: string; // YYYY-MM-DD
  status: 'Draft' | 'Scheduled' | 'Published';
  caption: string;
  visualBrief: string;
  hashtags: string[];
  cta?: string;
  assetLink?: string;
}

export const calendarData: ContentCalendarItem[] = [
  {
    id: "cal-1",
    title: "Video: Thử thách ăn lẩu 2 tiếng test độ lì của son GlowUp",
    platform: "TikTok",
    contentType: "Reel",
    publishDate: "2026-07-03",
    status: "Published",
    caption: "Liệu son GlowUp có vượt qua nổi thử thách 'ăn lẩu 2 tiếng không trôi'? Xem hết video để coi kết quả keo lỳ này nha! 😱🍲 #GlowUpCosmetics #TestSon #GenZBeauty",
    visualBrief: "Cảnh mở đầu cận mặt háo hức chuẩn bị ăn lẩu. Cảnh ăn lẩu nhồm nhoàm. Cảnh lau miệng bằng giấy ăn - giấy sạch tinh. Cảnh cận đôi môi sau ăn 2 tiếng vẫn tươi tắn.",
    hashtags: ["GlowUpCosmetics", "TestSon", "GenZBeauty", "ReviewMyPham"],
    cta: "Nhấn vào giỏ hàng góc trái săn deal son thuần chay giảm 30%!",
    assetLink: "https://tiktok.com/dieu-marketing/video/7281923"
  },
  {
    id: "cal-2",
    title: "Bài viết: Cách thế hệ Gen Z định hình lại thị trường thương mại điện tử",
    platform: "LinkedIn",
    contentType: "Article",
    publishDate: "2026-07-06",
    status: "Scheduled",
    caption: "Thời của mua hàng vì quảng cáo truyền hình đã qua. Gen Z mua hàng bằng niềm tin từ KOCs và công nghệ tương tác thực tế ảo. Các thương hiệu cần thay đổi gì? Cùng Diệu phân tích trong bài viết dưới đây nhé. 📊🛒 #MarketingTips #GenZCommerce #EcomTrends",
    visualBrief: "Ảnh thiết kế infographic so sánh hành vi mua sắm của Millennials vs Gen Z. Tông màu tím neon chủ đạo.",
    hashtags: ["MarketingTips", "GenZCommerce", "EcomTrends", "BrandingStrategy"],
    cta: "Đọc chi tiết tại bài viết LinkedIn của tôi.",
    assetLink: "#"
  },
  {
    id: "cal-3",
    title: "Post: 3 công cụ AI đỉnh cao giúp tối ưu hóa công việc marketing hàng ngày",
    platform: "Facebook",
    contentType: "Post",
    publishDate: "2026-07-05",
    status: "Scheduled",
    caption: "Làm marketing thời nay không dùng AI là tự đi lùi! 🤖 Dưới đây là 3 trợ thủ đắc lực giúp Diệu nhân 3 hiệu suất viết kịch bản, edit video và làm content plan mỗi tuần. Các bạn lưu lại dùng ngay nha!",
    visualBrief: "Carousel ảnh gồm 4 slide. Slide 1: Cover chính giới thiệu 3 AI. Slide 2: ChatGPT viết prompt. Slide 3: CapCut AI Auto Cut. Slide 4: Midjourney vẽ mockup banner.",
    hashtags: ["AIMarketing", "DigitalMarketing", "GenZCreator", "AIWorkfow"],
    cta: "Comment 'AI' Diệu gửi trọn bộ tài liệu prompt mẫu miễn phí!",
    assetLink: "#"
  },
  {
    id: "cal-4",
    title: "Blog: Hướng dẫn viết bài PR chuẩn SEO thu hút tệp khách hàng cao cấp",
    platform: "Blog",
    contentType: "Article",
    publishDate: "2026-07-01",
    status: "Published",
    caption: "Chia sẻ chiều sâu về các kỹ năng viết copywriting chuẩn SEO nhằm tiếp cận các phân khúc khách hàng cao cấp có tỷ lệ chuyển đổi cao.",
    visualBrief: "Ảnh chụp màn hình trang xếp hạng Google top 1 các từ khóa SEO thực tế.",
    hashtags: ["SEOBlog", "Copywriting", "PremiumClients", "InboundMarketing"],
    cta: "Đọc bài viết trên trang Blog cá nhân của tôi.",
    assetLink: "/blog/seo-blog-funnel-nextgen-academy"
  },
  {
    id: "cal-5",
    title: "Reel: Một ngày làm freelancer sáng tạo nội dung của Diệu có gì vui?",
    platform: "Instagram",
    contentType: "Reel",
    publishDate: "2026-07-08",
    status: "Draft",
    caption: "Mọi người nghĩ làm content creator tự do là sướng lắm? 🤫 Thực tế là 8h sáng họp agency, 10h quay video, 2h viết kịch bản, 7h tối edit video đến mỏi cả mắt... Nhưng mà vui cực kỳ! Cùng trải nghiệm một ngày bận rộn với Diệu nhé!",
    visualBrief: "Vlog phong cách lofi, góc quay POV di chuyển từ nhà ra quán cafe, các phân cảnh làm việc mệt mỏi nhưng cười tươi, kết thúc bằng một ly trà sữa tự thưởng.",
    hashtags: ["DayInTheLife", "FreelancerLife", "ContentCreator", "GenZVibe"],
    cta: "Bấm follow để cùng đồng hành với hành trình làm creator của Diệu nha!",
    assetLink: "#"
  }
];

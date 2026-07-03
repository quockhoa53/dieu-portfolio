export interface Skill {
  name: string;
  category: 'Strategic' | 'Creative' | 'Technical';
  level: number; // percentage
}

export interface Tool {
  name: string;
  category: 'Design' | 'Video' | 'AI' | 'Analytics';
  icon: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string[];
}

export interface Certificate {
  name: string;
  issuer: string;
  year: string;
}

export interface Profile {
  name: string;
  birthYear: number;
  title: string;
  bio: string;
  detailedBio: string;
  avatar: string;
  coverImage: string;
  email: string;
  phone: string;
  location: string;
  socials: {
    tiktok: string;
    linkedin: string;
    behance: string;
    facebook: string;
    instagram: string;
  };
  skills: Skill[];
  tools: Tool[];
  experiences: Experience[];
  certificates: Certificate[];
  cvUrl: string;
}

export const profileData: Profile = {
  name: "Phan Thị Diệu",
  birthYear: 2003,
  title: "Creative Marketing Specialist & Content Creator",
  bio: "Chuyên gia tiếp thị thế hệ Gen Z, giúp các thương hiệu kể câu chuyện truyền cảm hứng, xây dựng cộng đồng gắn kết và tạo ra các chiến dịch chuyển đổi cao thông qua nội dung ngắn, video ngắn và ứng dụng AI.",
  detailedBio: "Là một Content Creator kiêm Marketing Specialist sinh năm 2003, tôi sinh ra và lớn lên trong kỷ nguyên số. Tôi hiểu cách thế hệ trẻ suy nghĩ, tương tác và ra quyết định mua sắm. Với hơn 3 năm thực chiến xây dựng kênh TikTok, lên kế hoạch chiến dịch truyền thông xã hội và ứng dụng các công cụ trí tuệ nhân tạo (AI) như ChatGPT, Midjourney vào quy trình sản xuất nội dung, tôi tự tin mang đến những giải pháp tiếp thị đột phá, trẻ trung, sáng tạo nhưng vẫn đảm bảo tính chuyển đổi và giá trị thương hiệu vững bền.",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80", // Beautiful professional portrait
  coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80",
  email: "dieuthi.phan2003@gmail.com",
  phone: "0987.654.321",
  location: "Thành phố Hồ Chí Minh, Việt Nam",
  socials: {
    tiktok: "https://tiktok.com/@dieudieumarketing",
    linkedin: "https://linkedin.com/in/dieu-phan-marketing",
    behance: "https://behance.net/dieuphancreative",
    facebook: "https://facebook.com/dieuphan.marketing",
    instagram: "https://instagram.com/dieudieu.creator"
  },
  skills: [
    { name: "Content Strategy & Planning", category: "Strategic", level: 95 },
    { name: "Short-form Video Production", category: "Creative", level: 90 },
    { name: "TikTok & Reels SEO", category: "Technical", level: 85 },
    { name: "Personal Branding", category: "Strategic", level: 88 },
    { name: "AI-Powered Copywriting", category: "Creative", level: 92 },
    { name: "Data & Performance Tracking", category: "Technical", level: 80 },
    { name: "Community Building", category: "Strategic", level: 85 },
    { name: "Graphic Design Basic", category: "Creative", level: 75 }
  ],
  tools: [
    { name: "Premiere Pro & CapCut", category: "Video", icon: "Video" },
    { name: "Figma & Canva", category: "Design", icon: "Layout" },
    { name: "ChatGPT & Claude", category: "AI", icon: "Bot" },
    { name: "Midjourney & Stable Diffusion", category: "AI", icon: "Sparkles" },
    { name: "Notion & Trello", category: "Design", icon: "ClipboardList" },
    { name: "Google Analytics & TikTok Pixel", category: "Analytics", icon: "BarChart3" }
  ],
  experiences: [
    {
      role: "Senior Content Creator & TikTok Strategist",
      company: "Viral Media Agency",
      period: "10/2024 - Hiện tại",
      description: [
        "Xây dựng và tối ưu chiến lược nội dung video ngắn cho 5+ thương hiệu thời trang & mỹ phẩm lớn tại Việt Nam.",
        "Trực tiếp quản lý và phát triển kênh TikTok đạt hơn 250,000 followers và 5 triệu lượt thích trong 6 tháng.",
        "Ứng dụng AI giúp tối ưu thời gian viết kịch bản và làm brief thiết kế lên đến 40%.",
        "Đo lường hiệu quả chuyển đổi từ video sang doanh số (GMV) tăng trưởng trung bình 35% mỗi tháng."
      ]
    },
    {
      role: "Digital Marketing Specialist",
      company: "GenZ Creative Studio",
      period: "03/2023 - 09/2024",
      description: [
        "Lập kế hoạch và triển khai các chiến dịch social media campaign định kỳ cho thương hiệu F&B và dịch vụ giáo dục.",
        "Chịu trách nhiệm viết copywriting cho Fanpage, Landing Page và bản tin Email Marketing.",
        "Kết hợp với KOLs/KOCs để tối ưu chiến dịch Influencer Marketing, tăng CTR lên 18%.",
        "Hỗ trợ phân tích dữ liệu quảng cáo và báo cáo tiến độ chiến dịch trực tiếp cho Creative Director."
      ]
    },
    {
      role: "Freelance Content Writer & Creator",
      company: "Tự do",
      period: "06/2021 - 02/2023",
      description: [
        "Viết bài chuẩn SEO cho các website công nghệ, phong cách sống và khởi nghiệp.",
        "Thiết kế hình ảnh truyền thông cơ bản bằng Figma và Canva cho các shop bán lẻ trực tuyến.",
        "Tự xây dựng thương hiệu cá nhân trên TikTok chia sẻ về đời sống Gen Z và hành trình tự học Marketing thu hút hơn 50,000 views mỗi video."
      ]
    }
  ],
  certificates: [
    { name: "Google Digital Marketing & E-commerce Professional Certificate", issuer: "Google", year: "2024" },
    { name: "Inbound Marketing Certified", issuer: "HubSpot Academy", year: "2023" },
    { name: "TikTok Academy - Creative & Ads Specialist", issuer: "TikTok", year: "2024" },
    { name: "Prompt Engineering Certification", issuer: "Vanderbilt University (Coursera)", year: "2023" }
  ],
  cvUrl: "#"
};

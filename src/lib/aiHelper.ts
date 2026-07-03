// Simulates an AI service on the client side

export interface AIResponse {
  success: boolean;
  content: string;
  tokensUsed?: number;
}

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const generateTikTokScript = async (topic: string, product: string, tone: string): Promise<AIResponse> => {
  await sleep(1500); // Simulate API latency
  return {
    success: true,
    content: `🎬 KỊCH BẢN TIKTOK: ${topic.toUpperCase()}
📦 Sản phẩm: ${product} | Tone giọng: ${tone}
──────────────────────────────────────────────────
[0:00 - 0:03] (Hook - Giữ chân người xem)
- Góc quay: Cận cảnh biểu cảm bất ngờ, tay cầm sản phẩm ${product}.
- Âm thanh: Tiếng 'Ding!' lớn.
- Diễn viên nói lớn: "Ê, đừng mua ${product} nếu bạn chưa biết sự thật động trời này nha!"

[0:03 - 0:15] (Nỗi đau - Pain Point)
- Góc quay: Trung cảnh, diễn viên làm biểu cảm chán nản, chỉ vào làn da/mái tóc (hoặc vấn đề chính).
- Diễn viên nói: "Trước giờ cứ tưởng làm marketing là sướng, tối ngày thức khuya chạy deadline làm da sạm đi trông thấy. Dùng đủ thứ kem dưỡng đắt tiền mà không ăn thua..."

[0:15 - 0:35] (Giải pháp - USP sản phẩm)
- Góc quay: Cận cảnh sản phẩm, test thử chất kem/chất son mượt mà lên da.
- Diễn viên nói: "Nhưng từ lúc chuyển qua dùng ${product} này, đúng kiểu chân ái luôn á. Thành phần thuần chay lành tính, thoa lên mướt rượt mà không lo bị kích ứng. Nhìn cái da căng bóng tự nhiên chưa nè!"

[0:35 - 0:45] (CTA - Kêu gọi hành động)
- Góc quay: Diễn viên cười tươi chỉ tay vào góc trái màn hình.
- Diễn viên nói: "Đang có deal hời giảm 30% độc quyền trong giỏ hàng TikTok Shop của Diệu đó. Click mua liền kẻo hết nha!"
──────────────────────────────────────────────────
🏷️ Hashtags gợi ý: #${product.replace(/\s+/g, '')} #GlowUpGenZ #GocLamDep #ContentCreatorLife`,
    tokensUsed: 420
  };
};

export const generateBlogOutline = async (title: string): Promise<AIResponse> => {
  await sleep(1800);
  return {
    success: true,
    content: `📝 DÀN BÀI BLOG CHI TIẾT
Tiêu đề: ${title}
──────────────────────────────────────────────────
1. Giới thiệu (Introduction)
   - Hook: Mở đầu bằng một số liệu thống kê giật mình hoặc một câu chuyện thực tế.
   - Thách thức: Nêu rõ khó khăn mà độc giả đang gặp phải.
   - Lời hứa: Bài viết này sẽ giải quyết triệt để vấn đề đó như thế nào.

2. Nội dung chính 1: Nguyên nhân cốt lõi của vấn đề
   - Phân tích sâu nguyên nhân chủ quan (thói quen, thiếu công cụ).
   - Phân tích nguyên nhân khách quan (thuật toán thay đổi, cạnh tranh).

3. Nội dung chính 2: Quy trình 3 bước xử lý (Thực chiến)
   - Bước 1: Thu thập số liệu và nghiên cứu insight.
   - Bước 2: Lập Content Plan và ứng dụng các trợ lý AI.
   - Bước 3: Đo lường hiệu quả chuyển đổi thực tế.

4. Nội dung chính 3: Các case study thành công điển hình
   - Phân tích chiến dịch GlowUp (+55% doanh thu).
   - Bài học rút ra từ chiến lược LinkedIn CEO EdTech Hub.

5. Kết luận & Kêu gọi hành động (CTA)
   - Tóm tắt 3 thông điệp quan trọng nhất của bài viết.
   - Kêu gọi đăng ký newsletter hoặc tải tài liệu Ebook miễn phí.
──────────────────────────────────────────────────
🔍 Meta Title đề xuất: ${title} - Hướng Dẫn Mới Nhất 2026
🔍 Meta Description đề xuất: Khám phá cẩm nang chi tiết về ${title} giúp bạn tối ưu hóa công việc sáng tạo nội dung hiệu quả gấp 3 lần.`,
    tokensUsed: 512
  };
};

export const generateContentIdeas = async (platform: string, brief: string): Promise<AIResponse> => {
  await sleep(1600);
  return {
    success: true,
    content: `💡 3 Ý TƯỞNG NỘI DUNG SÁNG TẠO CHO ${platform.toUpperCase()}
Chủ đề: ${brief}
──────────────────────────────────────────────────
Ý tưởng 1: Góc khuất hậu trường (Behind the scenes)
- Định dạng: Video ngắn 45 giây / Post Carousel ảnh.
- Tiêu đề (Hook): "Đằng sau một chiến dịch Marketing chục triệu views là gì?"
- Nội dung: Quay lại cảnh teamwork, cãi lộn kịch tính nhưng đáng yêu khi lên ý tưởng, đập hộp sản phẩm test lỗi. Tạo cảm giác chân thực và đáng tin cậy.

Ý tưởng 2: Hướng dẫn chi tiết (Step-by-step tutorial)
- Định dạng: Infographic / Bài viết chuyên sâu.
- Tiêu đề (Hook): "Cách thiết kế bộ Brand Guideline bằng Figma trong 15 phút (Cho người không biết vẽ)"
- Nội dung: Từng bước chụp màn hình thao tác kéo thả, chọn màu, chỉnh font. Tặng kèm template Figma miễn phí ở phần bio.

Ý tưởng 3: Giải đáp tin đồn (Myth vs Fact)
- Định dạng: Video ngắn dạng liệt kê so sánh.
- Tiêu đề (Hook): "Làm Content Creator là nhàn hạ và nhiều tiền? Lầm to rồi bạn ơi!"
- Nội dung: Liệt kê các lầm tưởng (Thức dậy muộn, đi chơi suốt ngày) đối lập với thực tế phũ phàng (chạy deadline lúc 2h sáng, edit video hỏng mắt). Tạo sự đồng cảm lớn từ cộng đồng.`,
    tokensUsed: 480
  };
};

export const runGeneralAIChat = async (_history: { role: string, content: string }[], userMessage: string): Promise<AIResponse> => {
  await sleep(1200);

  const msg = userMessage.toLowerCase();
  
  let reply = "";
  if (msg.includes("kịch bản") || msg.includes("video") || msg.includes("tiktok")) {
    reply = "Chào Diệu! Diệu muốn lên kịch bản TikTok cho sản phẩm nào? Diệu chỉ cần cung cấp tên sản phẩm, công dụng chính và đối tượng khách hàng (ví dụ: học sinh, nhân viên văn phòng). Diệu có muốn sử dụng công thức AIDA thần thánh để giữ chân người xem 3 giây đầu không?";
  } else if (msg.includes("lên lịch") || msg.includes("content calendar") || msg.includes("kế hoạch")) {
    reply = "Để lập kế hoạch nội dung 7 ngày hoặc 30 ngày cho các kênh TikTok/LinkedIn, Diệu hãy cho mình biết chủ đề chính của tháng này là gì nhé (ví dụ: ra mắt thương hiệu mới, chia sẻ tip marketing). Mình sẽ tự động đề xuất tiêu đề, định dạng bài đăng và hashtag phù hợp cho từng kênh!";
  } else if (msg.includes("seo") || msg.includes("blog") || msg.includes("viết bài")) {
    reply = "Mình có thể hỗ trợ Diệu viết dàn bài chi tiết, tối ưu mật độ từ khóa SEO hoặc viết hộ phần mở đầu (Introduction) giật gân thu hút người đọc. Diệu đang viết bài về chủ đề gì thế?";
  } else {
    reply = `Chào Diệu! Mình là trợ lý AI chuyên biệt về Marketing của Diệu. Mình có thể giúp Diệu lên kịch bản video TikTok viral, viết nội dung bài đăng LinkedIn thu hút đối tác, lập Content Calendar đa kênh, viết blog chuẩn SEO hoặc brainstorm ý tưởng chiến dịch tiếp thị xanh. Diệu muốn bắt đầu với công việc nào hôm nay?`;
  }
  
  return {
    success: true,
    content: reply,
    tokensUsed: 220
  };
};

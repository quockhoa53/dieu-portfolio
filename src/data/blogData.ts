export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: 'TikTok Content' | 'AI Marketing' | 'Branding Tips' | 'Copywriting';
  excerpt: string;
  content: string;
  coverImage: string;
  author: {
    name: string;
    avatar: string;
  };
  date: string;
  readTime: string;
  seoTitle?: string;
  metaDesc?: string;
  keywords?: string[];
}

export const blogData: BlogPost[] = [
  {
    id: "1",
    title: "Bật mí quy trình ứng dụng AI viết kịch bản TikTok triệu view chỉ trong 30 phút",
    slug: "quy-trinh-dung-ai-viet-kich-ban-tiktok-trieu-view",
    category: "AI Marketing",
    excerpt: "Làm thế nào để sử dụng ChatGPT hoặc Claude viết ra kịch bản video ngắn giữ chân người xem trong 3 giây đầu tiên? Đây là công thức chi tiết tôi đã áp dụng thành công.",
    content: `
## Trí tuệ nhân tạo (AI) có thể thay thế Creator viết kịch bản không?

Câu trả lời ngắn gọn là: **Không hoàn toàn, nhưng nó là người trợ lý đắc lực nhất giúp bạn nhân bản năng suất lên gấp 10 lần.**

Nếu trước đây, bạn phải mất cả buổi chiều để nghiên cứu, lên ý tưởng và viết ra một kịch bản TikTok 60 giây hoàn chỉnh, thì giờ đây với sự kết hợp thông minh giữa kinh nghiệm thực chiến của bạn và sức mạnh xử lý ngôn ngữ của AI, bạn chỉ mất vỏn vẹn **30 phút**.

Dưới đây là quy trình 4 bước tôi đã đúc kết và áp dụng trực tiếp cho các dự án viral video của mình:

---

### Bước 1: Khai thác chất liệu thực tế (The Input)
AI chỉ phản hồi xuất sắc khi bạn cung cấp dữ liệu đầu vào (Prompt) chất lượng. Đừng chỉ gõ chung chung: *"Hãy viết kịch bản TikTok về bán son môi"*. AI sẽ cho bạn một kịch bản sáo rỗng và đại trà.

Thay vào đó, hãy chuẩn bị:
1. **Nỗi đau khách hàng (Pain Point):** Ví dụ, son môi dễ trôi khi đi ăn lẩu, môi thâm kén màu son.
2. **Tính năng độc đáo sản phẩm (USP):** Son lì kháng nước, dưỡng ẩm nhẹ không gây khô môi.
3. **Độ tuổi người xem:** Nữ, từ 18-22 tuổi, yêu thích phong cách trẻ trung năng động.

---

### Bước 2: Công thức Prompt tối ưu (The Engineering)
Dưới đây là một prompt mẫu (mọi người có thể copy và tùy biến) mà tôi thường dùng:

> *"Bạn là một chuyên gia sáng tạo nội dung TikTok xuất sắc. Hãy viết cho tôi kịch bản chi tiết cho video TikTok dài 45-60 giây giới thiệu về sản phẩm [Tên sản phẩm]. kịch bản phải tuân theo công thức giữ chân người xem AIDA (Attention, Interest, Desire, Action).
> - 3 giây đầu tiên (Hook): Phải thật ấn tượng, đánh thẳng vào vấn đề [Vấn đề của khách hàng] bằng một câu hỏi hoặc phát ngôn gây bất ngờ.
> - Thân bài (Interest & Desire): Đưa ra giải pháp bằng sản phẩm, chứng minh độ lì của son thông qua hành động thực tế (ví dụ: test ăn uống).
> - Kết bài (Action): Lời kêu gọi hành động mua hàng hoặc follow kênh tự nhiên, không gượng ép.
> - Tone giọng viết: Hài hước, tự nhiên như hai người bạn Gen Z đang tâm sự, tuyệt đối không dùng ngôn ngữ quảng cáo sáo rỗng."*

---

### Bước 3: Tạo điểm chạm cảm xúc & Tối ưu hóa ngôn từ (Human Touch)
Sau khi AI trả về kết quả, kịch bản thường sẽ đạt khoảng 70% yêu cầu. 30% còn lại là công việc cực kỳ quan trọng của bạn (Human Touch):
- **Bản địa hóa tiếng lóng (Slang):** Thay thế những từ ngữ trang trọng bằng ngôn từ Gen Z đang thịnh hành như *'chê', 'keo lỳ', 'ấn tượng sương sương'...*
- **Thêm mô tả hình ảnh (Visual Cue):** Điền rõ biểu cảm của diễn viên, góc máy cận hay trung, âm thanh nền (SFX) tại từng giây để người quay dễ thực hiện.

---

### Bước 4: Review thời lượng và nhịp điệu (The Auditing)
Đọc to kịch bản và bấm giờ. Với video ngắn, độ dài lý tưởng là từ 120 đến 180 từ (tương ứng khoảng 45-60 giây nói). Nếu dài hơn, hãy cắt bỏ những câu rườm rà. Tập trung tối đa vào tốc độ nhịp điệu (Pacing) để người xem không bị nhàm chán.

Hy vọng quy trình này sẽ giúp các bạn giải phóng sức lao động sáng tạo và sản xuất được nhiều video triệu view hơn nữa!
    `,
    coverImage: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&auto=format&fit=crop&q=80",
    author: {
      name: "Phan Thị Diệu",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
    },
    date: "12/05/2026",
    readTime: "4 phút",
    seoTitle: "Ứng Dụng AI Viết Kịch Bản TikTok Triệu View Trong 30 Phút",
    metaDesc: "Hướng dẫn chi tiết quy trình 4 bước ứng dụng ChatGPT/Claude để viết kịch bản video ngắn TikTok cuốn hút, giữ chân người xem trong 3 giây đầu.",
    keywords: ["AI viết kịch bản", "TikTok Marketing", "Viết kịch bản TikTok", "Content Creator"]
  },
  {
    id: "2",
    title: "Thuật toán TikTok 2026: 3 chỉ số vàng quyết định video của bạn lên xu hướng",
    slug: "thuat-toan-tiktok-2026-ba-chi-so-vang-quyet-dinh-xu-huong",
    category: "TikTok Content",
    excerpt: "Cập nhật những thay đổi mới nhất về thuật toán TikTok năm nay và cách xây dựng nội dung để chiều lòng công cụ phân phối.",
    content: `
## Thuật toán TikTok 2026 có gì mới?

Cơ chế phân phối nội dung của TikTok ngày càng thông minh hơn. Không còn thời kỳ 'ăn may' đăng video ngẫu hứng rồi lên xu hướng nhờ may mắn. Năm 2026, TikTok ưu tiên cao tính liên quan, chất lượng tương tác thực tế và hành vi tìm kiếm (Search Intent) của người dùng.

Để một video được thuật toán phân phối đến tệp người xem rộng hơn (từ vài nghìn view lên vài trăm nghìn view), bạn cần tối ưu hóa tối đa **3 chỉ số vàng** sau đây:

---

### 1. Tỷ lệ giữ chân người xem ở 3 giây đầu (Hook Retention Rate)
Người dùng lướt TikTok cực kỳ nhanh. Nếu trong 3 giây đầu tiên video của bạn không có yếu tố kích thích sự tò mò (âm thanh lớn, hình ảnh chuyển động nhanh, câu hỏi gây sốc), họ sẽ vuốt qua ngay lập tức.
- **Mục tiêu tối thiểu:** Đạt trên 55% người xem ở lại sau 3 giây đầu tiên.
- **Mẹo tối ưu:** Tránh mở đầu bằng lời chào rườm rà như *"Xin chào mọi người lại là mình đây..."*. Hãy đi thẳng vào vấn đề bằng câu nói giật gân hoặc một tình huống hài hước đang xảy ra nửa chừng.

---

### 2. Tỷ lệ xem hết video (Watch Completion Rate)
Sau khi giữ chân thành công ở những giây đầu tiên, bạn phải duy trì sự hứng thú đến cuối video. Tỷ lệ xem hết là tín hiệu mạnh mẽ nhất báo cho TikTok biết: *"Đây là nội dung hữu ích, hãy phân phối nó nhiều hơn"*.
- **Mục tiêu lý tưởng:** Đạt trên 20% đối với video dài dưới 60 giây.
- **Mẹo tối ưu:** Sử dụng nhịp dựng nhanh (fast cut), cứ 2-3 giây đổi góc máy hoặc thêm chữ chạy trên màn hình để giữ mắt người dùng bận rộn. Bố cục nội dung theo mô hình xoắn ốc, luôn gợi ý có một điều bất ngờ ở cuối video.

---

### 3. Tỷ lệ tìm kiếm tự nhiên (Search SEO Optimization)
TikTok đang dần trở thành công cụ tìm kiếm phổ biến của Gen Z thay thế cho Google. Người dùng chủ động gõ tìm kiếm *"công thức nấu ăn", "review son", "địa điểm đi chơi"...* Video của bạn lọt top tìm kiếm sẽ có lượt xem bền vững qua nhiều tháng chứ không chỉ nổi lên rồi tắt sau 2 ngày.
- **Mẹo tối ưu:** Lồng ghép từ khóa chính trong tiêu đề hiển thị trên video, trong phần mô tả (caption) và đặc biệt là phát âm từ khóa đó bằng giọng nói trong video (vì AI của TikTok quét được giọng nói để phân loại chủ đề).

Hãy chú ý cải thiện 3 chỉ số này trong chuỗi dự án tiếp theo của bạn nhé!
    `,
    coverImage: "https://images.unsplash.com/photo-1562577309-4932fdd64cd1?w=800&auto=format&fit=crop&q=80",
    author: {
      name: "Phan Thị Diệu",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
    },
    date: "28/04/2026",
    readTime: "5 phút",
    seoTitle: "Thuật Toán TikTok 2026 - Cách Tăng View Xu Hướng Mới Nhất",
    metaDesc: "Chi tiết 3 chỉ số quyết định sự viral của video ngắn trên TikTok 2026 và cách tối ưu hóa SEO kênh để thu hút view tự nhiên.",
    keywords: ["Thuật toán TikTok", "TikTok SEO", "Tăng view TikTok", "Social Media"]
  },
  {
    id: "3",
    title: "Nghệ thuật viết tiêu đề cuốn hút (Hooking Headline) cho người làm Content",
    slug: "nghe-thuat-viet-tieu-de-cuon-hut-headline",
    category: "Copywriting",
    excerpt: "Tiêu đề chiếm 80% sự thành bại của một bài viết hoặc video. Dưới đây là 5 công thức đặt tiêu đề đánh trúng tâm lý, kích thích click chuột ngay lập tức.",
    content: `
## Tại sao tiêu đề của bạn không ai bấm vào?

Huyền thoại quảng cáo David Ogilvy từng nói: *"Sau khi viết xong tiêu đề, bạn đã tiêu hết 80 xu trong một đô la ngân sách quảng cáo của mình."* Điều đó đúng cho mọi định dạng nội dung: bài đăng Facebook, bài viết blog, video YouTube hay kịch bản ngắn.

Một tiêu đề nhàm chán sẽ giết chết một nội dung dù bên trong có xuất sắc đến đâu. Để tránh điều đó, hãy áp dụng ngay **5 công thức đặt tiêu đề thần thánh** dưới đây:

---

### Công thức 1: Sự Tò Mò và Hé Lộ Bí Mật
Đánh vào bản năng tò mò muốn khám phá những điều chưa biết của con người.
- **Công thức:** [Một sự thật bất ngờ] + [Bí mật đằng sau đó]
- **Ví dụ:** *"Tại sao tôi bỏ việc lương 20 triệu để làm Freelance và đây là sự thật..."* hoặc *"Bí mật đằng sau những video TikTok triệu view mà các Agency giấu bạn"*.

---

### Công thức 2: Nêu rõ Lợi ích số liệu (Số lẻ luôn thu hút hơn)
Con người thích những gì rõ ràng, có tổ chức và định lượng được.
- **Công thức:** [Số lẻ] + [Cách thức/Công cụ] + [Đạt được kết quả mong muốn]
- **Ví dụ:** *"7 công cụ AI miễn phí giúp bạn thiết kế hình ảnh chuyên nghiệp trong 5 phút"* hoặc *"5 bước tối ưu hóa trang cá nhân LinkedIn thu hút 10 nhà tuyển dụng mỗi tuần"*.

---

### Công thức 3: Giải quyết nỗi sợ hãi hoặc Sai lầm thường gặp
Sức mạnh của việc né tránh nỗi đau luôn lớn hơn mong muốn đạt được niềm vui.
- **Công thức:** [Số lượng] + [Sai lầm phổ biến] + [Đối tượng mục tiêu] + [Đang mắc phải]
- **Ví dụ:** *"3 sai lầm ngớ ngẩn khi chạy quảng cáo TikTok làm bạn mất tiền oan"* hoặc *"Dưới 25 tuổi, đừng bao giờ phạm phải 5 sai lầm tài chính này"*.

---

### Công thức 4: Nhắm mục tiêu trực tiếp và cá nhân hóa
Khiến người xem cảm thấy bài viết sinh ra dành riêng cho họ.
- **Công thức:** [Từ khóa chỉ đối tượng] + [Nếu bạn muốn đạt kết quả X, hãy làm Y]
- **Ví dụ:** *"Gửi các bạn Marketer Gen Z: Hãy trang bị ngay 3 kỹ năng này nếu không muốn bị AI thay thế"*.

---

### Hãy luyện tập viết ít nhất 10 tiêu đề khác nhau cho mỗi bài viết
Và nhờ sự trợ giúp của AI để chỉnh sửa, chấm điểm theo thang điểm thu hút trước khi đưa ra quyết định cuối cùng! Chúc các bạn thành công!
    `,
    coverImage: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&auto=format&fit=crop&q=80",
    author: {
      name: "Phan Thị Diệu",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
    },
    date: "10/04/2026",
    readTime: "3 phút",
    seoTitle: "Cách Viết Tiêu Đề Bài Viết Thu Hút Đọc Giả Nhất",
    metaDesc: "Khám phá 5 công thức đặt tiêu đề (headlines) kích thích tỷ lệ nhấp chuột (CTR), tăng lượt xem cho bài đăng mạng xã hội và blog cá nhân.",
    keywords: ["Copywriting tips", "Đặt tiêu đề", "Content Marketing", "Cách đặt tiêu đề"]
  }
];
export const categoriesData = ['Tất cả', 'TikTok Content', 'AI Marketing', 'Branding Tips', 'Copywriting'];

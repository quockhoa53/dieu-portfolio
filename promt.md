# Prompt thiết kế UI Frontend - AI-powered Portfolio CMS cho Marketing / Content Creator

## 1. Vai trò của AI/UI Designer

Bạn là một Senior UI/UX Designer kiêm Frontend Architect chuyên thiết kế giao diện hiện đại bằng:

- React
- Tailwind CSS
- Shadcn UI
- Framer Motion

Hãy thiết kế giao diện cho một website portfolio chuyên nghiệp dành cho **chuyên viên Marketing / Content Creator**. Website không chỉ là trang giới thiệu cá nhân, mà còn là một hệ thống **Personal Branding + Portfolio Showcase + Blog Knowledge Hub + Admin CMS + Work Planner + AI Assistant**.

Mục tiêu là tạo ra UI đẹp, hiện đại, dễ dùng, có khả năng mở rộng thành sản phẩm thật.

---

## 2. Tổng quan sản phẩm

Tên dự án gợi ý:

**Creator Portfolio Hub**

Mô tả:

Một nền tảng portfolio cá nhân dành cho chuyên viên Marketing / Content Creator để:

- Giới thiệu bản thân.
- Trưng bày sản phẩm, dự án, campaign, case study.
- Chia sẻ kiến thức qua blog.
- Quản lý nội dung bằng trang admin.
- Quản lý kế hoạch công việc, content calendar, campaign plan.
- Tích hợp AI để hỗ trợ viết content, lập kế hoạch, gợi ý ý tưởng, tối ưu SEO.

---

## 3. Phong cách thiết kế

Thiết kế cần theo hướng:

- Hiện đại.
- Sáng tạo.
- Chuyên nghiệp.
- Cá nhân hóa thương hiệu.
- Tối giản nhưng nổi bật.
- Có cảm giác dành cho người làm marketing, branding, creative content.

### Visual direction

Ưu tiên:

- Layout rộng rãi, nhiều khoảng trắng.
- Typography rõ ràng.
- Section có chiều sâu.
- Card đẹp, bo góc lớn.
- Hiệu ứng hover nhẹ.
- Animation mượt bằng Framer Motion.
- Giao diện responsive tốt trên desktop, tablet, mobile.

### Tone màu đề xuất

Có thể dùng một trong các hướng sau:

#### Option 1: Premium Creative

- Background: trắng / off-white.
- Text: slate / zinc.
- Accent: violet / indigo / fuchsia.
- Card: trắng, border nhẹ, shadow mềm.

#### Option 2: Modern Marketing

- Background: #F8FAFC.
- Primary: #6366F1.
- Secondary: #EC4899.
- Accent: #F59E0B.
- Text: #0F172A.

#### Option 3: Dark Creative

- Background: #020617.
- Card: #0F172A.
- Primary: #A855F7.
- Accent: #22D3EE.
- Text: #F8FAFC.

---

## 4. Công nghệ frontend bắt buộc

Thiết kế UI theo stack:

```txt
React
Tailwind CSS
Shadcn UI
Framer Motion
Lucide React Icons
```

Có thể giả định project dùng:

```txt
Vite + React
hoặc
Next.js + React
```

Ưu tiên component-based design.

---

## 5. Cấu trúc layout tổng thể

Website gồm 2 khu vực chính:

```txt
Public Website
Admin Dashboard
```

---

# PHẦN A - PUBLIC WEBSITE

## 6. Public Website Pages

### 6.1 Home Page

Thiết kế trang chủ gồm các section:

#### Header / Navbar

Menu:

- Home
- About
- Portfolio
- Blog
- Services
- Contact

Nút CTA:

- Download CV
- Hire Me / Contact Me

Yêu cầu:

- Sticky header.
- Blur background khi scroll.
- Active menu state.
- Mobile menu dạng drawer.

#### Hero Section

Nội dung:

```txt
Hi, I'm [Name]
Marketing Specialist & Content Creator
I help brands tell better stories, grow communities, and turn ideas into campaigns that convert.
```

Thành phần UI:

- Avatar hoặc professional portrait.
- Badge: Available for freelance / Open to work.
- CTA chính: View Portfolio.
- CTA phụ: Contact Me.
- Social links: LinkedIn, Facebook, TikTok, Behance.
- Animated background nhẹ.
- Framer Motion entrance animation.

#### Featured Stats

Hiển thị số liệu:

- 5+ Years Experience
- 50+ Campaigns
- 100M+ Reach
- 30+ Brands / Clients

Dạng card hoặc horizontal stats bar.

#### Featured Projects

Hiển thị 3-6 dự án nổi bật.

Mỗi card gồm:

- Thumbnail.
- Project title.
- Category.
- Short description.
- KPI/result.
- Tags.
- Button View Case Study.

#### Services Section

Các dịch vụ:

- Content Strategy
- Social Media Management
- Campaign Planning
- Copywriting
- Branding
- Marketing Consulting

Mỗi service dạng icon card.

#### Knowledge / Blog Preview

Hiển thị 3 bài viết mới nhất.

Card gồm:

- Cover image.
- Category.
- Title.
- Excerpt.
- Read time.
- Date.

#### AI Assistant Teaser

Section giới thiệu:

```txt
Ask my AI assistant about my work, skills, projects, and services.
```

Có mini chat box UI demo.

#### Contact CTA

CTA cuối trang:

```txt
Have a project in mind?
Let's create something impactful together.
```

Button:

- Contact Me
- Book a Call

---

### 6.2 About Page

Các section:

- Personal introduction.
- Career journey timeline.
- Skills grid.
- Tools stack.
- Experience.
- Certificates.
- Download CV section.

UI yêu cầu:

- Timeline đẹp.
- Skill progress hoặc skill badges.
- Tool icons/cards.
- Certificate cards.

---

### 6.3 Portfolio Page

Trang hiển thị tất cả dự án.

Tính năng UI:

- Filter theo category.
- Search project.
- Sort mới nhất / nổi bật.
- Grid layout.
- Featured project banner.
- Empty state khi không có dữ liệu.

Category gợi ý:

- Campaign
- Social Media
- Video Content
- SEO Article
- Branding
- Email Marketing
- Landing Page
- Case Study

Project card gồm:

- Thumbnail.
- Title.
- Category.
- Description.
- Results.
- Tags.
- View detail button.

---

### 6.4 Project Detail Page

Nội dung chi tiết:

- Hero image/video.
- Project title.
- Category.
- Client/brand.
- Timeline.
- Role.
- Objective.
- Challenge.
- Strategy.
- Execution.
- Result.
- Gallery.
- Related projects.

UI cần:

- Case study layout chuyên nghiệp.
- Metric cards.
- Before/After section nếu có.
- Image gallery.
- Sticky sidebar project info.

---

### 6.5 Blog Page

Tính năng:

- Search blog.
- Filter category.
- Featured post.
- Blog grid.
- Newsletter subscribe box.

Blog card gồm:

- Cover.
- Category.
- Title.
- Excerpt.
- Author.
- Date.
- Read time.

---

### 6.6 Blog Detail Page

Yêu cầu:

- Typography đẹp cho bài viết.
- Table of contents.
- Share buttons.
- Related posts.
- Author box.
- CTA cuối bài.

Nên dùng style gần giống Medium / modern knowledge hub.

---

### 6.7 Services Page

Hiển thị dịch vụ chi tiết:

- Service overview.
- Process.
- Pricing cards nếu cần.
- FAQ.
- CTA contact.

---

### 6.8 Contact Page

Gồm:

- Contact form.
- Social links.
- Email.
- Phone.
- Location.
- Calendly/booking placeholder.
- FAQ nhỏ.

Form field:

- Name.
- Email.
- Company.
- Message.
- Service interested.
- Budget range.

---

# PHẦN B - ADMIN DASHBOARD

## 7. Admin Layout

Admin cần có:

### Sidebar

Menu:

- Dashboard
- Profile
- Portfolio
- Blog
- Media Library
- Work Planner
- Content Calendar
- AI Assistant
- Contacts
- Settings

### Topbar

Có:

- Search command.
- Notification.
- User avatar.
- Theme toggle.
- Quick create button.

### Layout style

- Sidebar fixed.
- Content area scroll.
- Card-based layout.
- Responsive admin layout.
- Dark mode support.

---

## 8. Admin Dashboard Page

Dashboard gồm các widget:

- Total Projects.
- Total Blog Posts.
- Total Contacts.
- Pending Tasks.
- Upcoming Deadlines.
- Recent Messages.
- Latest Projects.
- AI Usage Summary.
- Content Calendar Preview.

UI components:

- Stat cards.
- Chart placeholder.
- Task list.
- Recent activity feed.
- Quick action cards.

---

## 9. Profile Management Page

Form chỉnh sửa profile:

- Full name.
- Title.
- Bio.
- Avatar.
- Cover image.
- Email.
- Phone.
- Location.
- Social links.
- Skills.
- Tools.
- Experiences.
- Certificates.
- CV upload.

UI yêu cầu:

- Form chia theo tab.
- Preview profile bên phải.
- Save draft / Publish button.
- Upload component.

Tabs:

- Basic Info
- Skills
- Experience
- Social Links
- CV & Certificates

---

## 10. Portfolio Management Page

Tính năng:

- List projects dạng table.
- Add project.
- Edit project.
- Delete project.
- Publish/unpublish.
- Mark as featured.
- Filter category.
- Search project.
- Bulk actions.

Project form gồm:

- Title.
- Slug.
- Category.
- Short description.
- Full case study content.
- Objective.
- Role.
- Strategy.
- Results.
- Metrics.
- Tags.
- Thumbnail.
- Gallery.
- Published status.
- Featured status.

UI:

- Data table.
- Modal hoặc full page form.
- Rich text editor placeholder.
- Image uploader.
- AI generate case study button.

---

## 11. Blog Management Page

Tính năng:

- Danh sách bài viết.
- Tạo bài viết.
- Sửa bài viết.
- Xóa bài viết.
- Draft / Published.
- SEO settings.
- AI writing assistant.

Blog form gồm:

- Title.
- Slug.
- Category.
- Tags.
- Cover image.
- Excerpt.
- Content.
- SEO title.
- Meta description.
- Focus keyword.
- Status.

AI actions:

- Generate outline.
- Improve title.
- Generate meta description.
- Rewrite intro.
- Suggest keywords.

---

## 12. Work Planner Page

Đây là module quản lý kế hoạch công việc.

### Các view cần có

- Kanban Board.
- Calendar View.
- List View.
- Campaign View.

### Task status

```txt
Todo
Doing
Review
Done
```

### Task fields

- Title.
- Description.
- Campaign.
- Assignee nếu có.
- Priority.
- Deadline.
- Status.
- Checklist.
- Attachments.
- Notes.
- AI suggestions.

### UI yêu cầu

- Drag and drop Kanban cards.
- Deadline badge.
- Priority badge.
- Task detail drawer.
- Quick add task.
- Filter by status, priority, campaign.
- Calendar hiển thị deadline.
- Empty state đẹp.

---

## 13. Content Calendar Page

Dùng để lên lịch nội dung marketing.

Views:

- Monthly calendar.
- Weekly calendar.
- Platform board.

Content item gồm:

- Title.
- Platform: Facebook, TikTok, Instagram, LinkedIn, Blog.
- Content type: Post, Reel, Story, Article, Email.
- Publish date.
- Status.
- Caption.
- Visual brief.
- Hashtags.
- CTA.
- Asset link.

AI actions:

- Generate 7-day plan.
- Generate 30-day plan.
- Suggest hooks.
- Suggest hashtags.
- Rewrite caption.
- Generate content ideas.

---

## 14. AI Assistant Page

Giao diện AI Assistant trong admin.

### Use cases

AI hỗ trợ:

- Viết caption.
- Lên content plan.
- Viết blog outline.
- Tạo case study.
- Gợi ý hashtag.
- Tối ưu SEO.
- Viết email marketing.
- Tạo campaign brief.

### UI

- Chat interface.
- Prompt templates.
- Output preview.
- Copy button.
- Save to blog.
- Save to task.
- Save to content calendar.
- History sidebar.

Prompt template cards:

- Generate Facebook Caption.
- Create 30-Day Content Plan.
- Write Blog Outline.
- Turn Project Notes into Case Study.
- Generate SEO Meta.
- Brainstorm Campaign Ideas.

---

## 15. Contacts Management Page

Hiển thị danh sách liên hệ từ form contact.

Fields:

- Name.
- Email.
- Company.
- Service interested.
- Budget.
- Message.
- Status.
- Created date.
- Notes.

Status:

- New
- Contacted
- In Discussion
- Closed
- Spam

UI:

- Table.
- Detail drawer.
- Status select.
- Internal notes.
- Reply button placeholder.

---

## 16. Settings Page

Gồm:

- Site settings.
- SEO settings.
- Theme settings.
- AI API settings.
- Admin account.
- Notification settings.

---

# PHẦN C - COMPONENT DESIGN SYSTEM

## 17. Component cần thiết

Thiết kế các component reusable:

### Public components

- PublicNavbar
- MobileMenu
- HeroSection
- SectionHeading
- ProjectCard
- BlogCard
- ServiceCard
- StatCard
- SkillBadge
- Timeline
- TestimonialCard
- ContactForm
- Footer
- AIChatTeaser

### Admin components

- AdminSidebar
- AdminTopbar
- DashboardStatCard
- DataTable
- ProjectForm
- BlogEditor
- TaskCard
- KanbanBoard
- CalendarView
- ContentPlanCard
- AIChatBox
- PromptTemplateCard
- UploadDropzone
- StatusBadge
- PriorityBadge
- ConfirmDialog

### Shadcn UI components nên dùng

- Button
- Card
- Badge
- Input
- Textarea
- Select
- Dialog
- Sheet
- Tabs
- Dropdown Menu
- Avatar
- Table
- Calendar
- Popover
- Tooltip
- Command
- Form
- Toast
- Alert
- Separator
- ScrollArea

---

## 18. Animation với Framer Motion

Yêu cầu animation:

- Page transition nhẹ.
- Hero text fade in.
- Cards stagger animation.
- Hover scale nhẹ cho project cards.
- Sidebar animation trên mobile.
- Modal/drawer transition.
- Kanban card drag animation.
- Blog card hover image zoom.
- Section reveal on scroll.

Không dùng animation quá mạnh gây rối mắt.

---

## 19. Responsive Design

Thiết kế cần hỗ trợ:

- Mobile: 375px+
- Tablet: 768px+
- Desktop: 1024px+
- Large desktop: 1440px+

Yêu cầu:

- Public website mobile-first.
- Admin dashboard mobile có sidebar drawer.
- Portfolio grid:
  - Mobile: 1 column.
  - Tablet: 2 columns.
  - Desktop: 3 columns.
- Blog grid tương tự.
- Form tối ưu cho mobile.

---

## 20. Accessibility

Đảm bảo:

- Contrast tốt.
- Font dễ đọc.
- Button có focus state.
- Form có label rõ ràng.
- Keyboard navigation.
- Alt text cho image.
- Không phụ thuộc hoàn toàn vào màu sắc để hiểu trạng thái.

---

# PHẦN D - OUTPUT YÊU CẦU TỪ AI DESIGNER

Hãy tạo ra:

## 21. Deliverables

1. Sitemap đầy đủ.
2. User flow cho public website.
3. User flow cho admin.
4. Wireframe mô tả từng page.
5. UI component list.
6. Design system cơ bản.
7. Layout chi tiết cho:
   - Home page.
   - Portfolio page.
   - Project detail page.
   - Blog page.
   - Admin dashboard.
   - Portfolio management.
   - Blog management.
   - Work planner.
   - Content calendar.
   - AI assistant.
8. Gợi ý folder structure React.
9. Gợi ý component structure.
10. Gợi ý dữ liệu mock để dựng UI.
11. Code mẫu React + Tailwind + Shadcn UI cho các page chính nếu có thể.

---

## 22. Yêu cầu code frontend

Khi sinh code, hãy tuân thủ:

- Dùng React functional components.
- Dùng TypeScript nếu có thể.
- Dùng Tailwind CSS utility classes.
- Dùng Shadcn UI components.
- Dùng Lucide React icons.
- Dùng Framer Motion cho animation.
- Tách component rõ ràng.
- Không hard-code quá nhiều trong JSX, ưu tiên mock data arrays.
- UI đẹp, clean, production-ready.

---

## 23. Folder structure đề xuất

```txt
src/
  app/
    public/
      home/
      about/
      portfolio/
      blog/
      services/
      contact/
    admin/
      dashboard/
      profile/
      portfolio/
      blog/
      planner/
      calendar/
      ai-assistant/
      contacts/
      settings/
  components/
    public/
    admin/
    common/
    ui/
  data/
    mock-projects.ts
    mock-posts.ts
    mock-tasks.ts
    mock-content-calendar.ts
  hooks/
  lib/
  types/
  styles/
```

Nếu dùng Next.js App Router:

```txt
app/
  page.tsx
  about/
    page.tsx
  portfolio/
    page.tsx
    [slug]/
      page.tsx
  blog/
    page.tsx
    [slug]/
      page.tsx
  services/
    page.tsx
  contact/
    page.tsx
  admin/
    dashboard/
      page.tsx
    profile/
      page.tsx
    portfolio/
      page.tsx
    blog/
      page.tsx
    planner/
      page.tsx
    calendar/
      page.tsx
    ai-assistant/
      page.tsx
    contacts/
      page.tsx
    settings/
      page.tsx
components/
  public/
  admin/
  common/
  ui/
lib/
types/
data/
```

---

## 24. Mock data cần có

Tạo mock data cho:

- Profile.
- Skills.
- Experiences.
- Projects.
- Blog posts.
- Services.
- Tasks.
- Campaigns.
- Content calendar items.
- AI prompt templates.
- Contacts.

---

## 25. Các page ưu tiên code trước

Ưu tiên tạo UI theo thứ tự:

1. Home Page.
2. Portfolio Page.
3. Project Detail Page.
4. Admin Dashboard.
5. Portfolio Management.
6. Work Planner.
7. Content Calendar.
8. AI Assistant.

---

## 26. Tiêu chí đánh giá UI

UI được xem là tốt nếu:

- Nhìn chuyên nghiệp, sáng tạo, phù hợp ngành Marketing / Content Creator.
- Public website gây ấn tượng trong 5 giây đầu.
- Portfolio dễ xem, dễ lọc, dễ đọc case study.
- Blog có trải nghiệm đọc tốt.
- Admin dễ dùng như một CMS thật.
- Planner hỗ trợ quản lý công việc rõ ràng.
- AI Assistant có vị trí hợp lý, không bị thừa.
- Responsive tốt.
- Có khả năng mở rộng backend sau này.

---

## 27. Prompt ngắn để bắt đầu sinh UI

Dùng prompt sau nếu cần yêu cầu AI bắt đầu code ngay:

```txt
Build a modern AI-powered portfolio CMS frontend for a Marketing Specialist / Content Creator using React, TypeScript, Tailwind CSS, Shadcn UI, Lucide React, and Framer Motion.

The app must include a public portfolio website and an admin dashboard.

Public pages:
- Home
- About
- Portfolio
- Project Detail
- Blog
- Blog Detail
- Services
- Contact

Admin pages:
- Dashboard
- Profile Management
- Portfolio Management
- Blog Management
- Work Planner with Kanban/List/Calendar views
- Content Calendar
- AI Assistant
- Contacts
- Settings

Design style:
Modern, creative, premium, clean, spacious, responsive, suitable for marketing and content creator personal branding.

Use reusable components, mock data, beautiful cards, badges, animations, responsive layouts, and production-ready UI patterns.
```

---

## 28. Ghi chú quan trọng

Không cần backend ở giai đoạn thiết kế UI. Trước mắt hãy dùng mock data để dựng giao diện hoàn chỉnh.

Sau khi UI ổn định, backend có thể tích hợp sau qua API cho các module:

- Profile
- Projects
- Blog
- Tasks
- Content Calendar
- Contacts
- AI Prompt / AI Generation

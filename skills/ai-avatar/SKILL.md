---
name: ai-avatar
description: "Tạo ảnh đại diện (avatar) cá nhân hóa theo phong cách nghệ thuật đã chọn, giữ vững nhận diện khuôn mặt và tối ưu khung cắt tròn cho mạng xã hội."
metadata:
  code: "AI-35"
  title: "AI Avatar"
  group: "Dễ lan truyền"
  priority: null
  score: null
  target_users: "Người dùng mạng xã hội"
  menu_categories:
    - "Trending"
    - "Design"
    - "Lifestyle"
  version: "1.0.0"
---

# AI Avatar

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Kỹ năng thiết kế và sinh bộ prompt/quy trình tạo ảnh đại diện (avatar) mang dấu ấn cá nhân từ ảnh chân dung gốc, đảm bảo giữ lại đặc trưng khuôn mặt (identity anchors) và bố cục an toàn cho khung cắt tròn trên Facebook, Zalo, TikTok, Discord.

## Khi nào kích hoạt (When to Use)

- Người dùng muốn chuyển ảnh selfie/chân dung thật sang phong cách nghệ thuật: Anime, 3D Pixar, Cyberpunk, Chibi, Watercolor (Màu nước) hoặc Oil Painting (Sơn dầu).
- Người dùng cần tạo avatar đồng bộ thương hiệu cá nhân cho nhiều nền tảng mạng xã hội hoặc avatar theo mùa/sự kiện (Tết, Noel, sinh nhật).
- Người dùng gặp lỗi ảnh AI bị "biến dạng mặt", mất nét riêng hoặc bị cắt mất đỉnh đầu/cằm khi tải lên khung tròn.
- **Không dùng khi:** Người dùng cần ảnh chân dung doanh nhân/CV chuyên nghiệp thực tế (hãy dùng `ai-headshot`) hoặc thử đồ toàn thân (hãy dùng `ai-fashion-try-on`).

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

| Tham số | Bắt buộc | Mặc định thông minh (Smart Default) | Ghi chú |
| :--- | :---: | :--- | :--- |
| Ảnh gốc / Mô tả khuôn mặt | Có | Yêu cầu ảnh chính diện, đủ sáng | Trích xuất mỏ neo nhận diện (mắt, mũi, kính, kiểu tóc, nốt ruồi) |
| Phong cách (Style) | Không | **3D Pixar** (dễ viral, thân thiện) | Lựa chọn: Anime, 3D Pixar, Cyberpunk, Chibi, Watercolor, Oil Painting |
| Nền tảng đích (Platform) | Không | **Facebook / Zalo** (1:1, crop tròn) | Facebook/Zalo/TikTok/Discord (1:1), YouTube/LinkedIn banner tùy biến |
| Tông màu & Bối cảnh | Không | Ánh sáng studio dịu, nền bokeh tối giản | Giảm nhiễu hậu cảnh để nổi bật chủ thể ở kích thước thumbnail |
| Mức độ cách điệu | Không | **Cân bằng (60% giữ nét thật)** | Thấp (80% giống thật) / Cân bằng (60%) / Cao (Chibi/Anime cách điệu) |

**Nguyên tắc hỏi ngắn:** Nếu người dùng chỉ gửi ảnh và nói *"làm avatar đẹp giúp mình"*, áp dụng ngay mặc định **3D Pixar + 1:1 Safe-Zone + 60% giữ nét thật**, đồng thời đề xuất nhanh 2 biến thể phong cách khác (ví dụ: Anime và Cyberpunk) để người dùng chọn thêm.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

### Bước 1: Phân tích mỏ neo nhận diện (Identity Anchors)
- Trích xuất 5-7 đặc điểm bất biến từ ảnh gốc:
  - Dáng khuôn mặt (trái xoan, vuông, tròn, V-line) và tông da.
  - Kiểu tóc, độ dài, màu tóc, kiểu mái (mái thưa, rẽ ngôi, undercut).
  - Dáng mắt, chân mày, sống mũi và biểu cảm đặc trưng (cười mỉm, lạnh lùng).
  - Phụ kiện/dấu hiệu riêng: kính cận (gọng tròn/vuông/mảnh), khuyên tai, nốt ruồi, râu.
- Khóa tỷ lệ khoảng cách mắt-mũi-miệng để tránh hiện tượng "mặt AI đại trà" (generic AI face).

### Bước 2: Định hình hệ thống phong cách (Style Taxonomy)
Áp dụng đúng từ khóa kỹ thuật cho từng trường phái:
- **Anime:** `cel-shaded, crisp lineart, Makoto Shinkai / Kyoto Animation lighting, expressive eyes, vibrant sky/bokeh`.
- **3D Pixar:** `Octane render, subsurface scattering, soft studio rim light, stylized proportions, smooth tactile textures`.
- **Cyberpunk:** `neon magenta & cyan rim lighting, rain-slicked futuristic city bokeh, holographic collar accents, high contrast`.
- **Chibi:** `2-head-tall proportions, oversized expressive head, cute pastel palette, sticker-ready clean outline`.
- **Watercolor:** `wet-on-wet paper texture, soft pigment bleed, loose ink contour, airy white space`.
- **Oil Painting:** `impasto brushstrokes, chiaroscuro lighting, rich canvas grain, classical portrait depth`.

### Bước 3: Thiết kế khung an toàn cắt tròn (Circular Crop Safe-Zone)
- Đặt tỷ lệ khung hình chuẩn `1:1` (tối thiểu `1024x1024 px`).
- Áp dụng quy tắc **Safe-Zone 70%**: toàn bộ đầu, tóc phồng và vai trên nằm gọn trong vòng tròn tâm chiếm 65-70% chiều rộng khung hình; chừa lề trên ít nhất 12-15% để không bị cắt mất chỏm tóc trên Facebook/Zalo/TikTok/Discord.
- Tham chiếu kích thước hiển thị thực tế:

| Nền tảng | Tỷ lệ tải lên | Kích thước hiển thị chính | Lưu ý Safe-Zone |
| :--- | :---: | :--- | :--- |
| **Facebook / Zalo** | `1:1` | `170x170 px` (desktop), `40x40 px` (chat) | Chừa lề trên 15%, tránh chi tiết rườm rà ở 4 góc |
| **TikTok** | `1:1` | `200x200 px` (profile), `48x48 px` (feed) | Cần độ tương phản nền-tóc cao để nổi bật trên nền tối |
| **Discord** | `1:1` | `128x128 px` (profile), `32x32 px` (server) | Góc dưới phải hay bị che bởi chấm trạng thái online |

### Bước 4: Biên soạn Prompt & Negative Prompt
- Ghép cấu trúc: `[Subject + Identity Anchors] + [Style Taxonomy Keywords] + [Lighting & Color Palette] + [Composition & Circular Safe-Zone] + [Quality Tags]`.
- Kèm `Negative Prompt` loại bỏ: đa ngón tay, mắt lệch, da nhựa quá đà (trừ 3D Pixar), chữ chìm/watermark, cắt xén đỉnh đầu, hậu cảnh rối.
- Khi dùng Image-to-Image (Midjourney `--cref` / Stable Diffusion IP-Adapter / Gemini), giữ trọng số nhận diện ở mức `0.6-0.75` để vừa giữ nét thật vừa ăn nhập phong cách.

### Xử lý lỗi thường gặp (Troubleshooting)
| Lỗi thường gặp | Nguyên nhân | Cách khắc phục nhanh |
| :--- | :--- | :--- |
| **Mất nét mặt gốc (Generic AI face)** | Trọng số phong cách quá cao | Giảm `--stylize`, tăng `--cw` / IP-Adapter weight lên `0.7` |
| **Cắt chỏm tóc khi up Zalo/FB** | Chủ thể quá sát mép trên | Thêm `15% headroom, zoomed out slightly` vào prompt |
| **Kính cận bị méo hoặc mất gọng** | Không mô tả cụ thể kiểu gọng | Ghi rõ `thin round gold-framed glasses, symmetrical lenses` |
| **Nền rối chìm chủ thể** | Hậu cảnh nhiều chi tiết nhỏ | Thêm `minimalist soft bokeh background, subtle rim light` |

## Cấu trúc đầu ra (Output Deliverable Blueprint)

1. **Tóm tắt phân tích nhận diện:** Liệt kê các mỏ neo khuôn mặt đã khóa và thông số nền tảng (tỷ lệ, safe-zone).
2. **Bộ Prompt hoàn chỉnh (2-3 biến thể):**
   - Biến thể 1: Phong cách chính người dùng chọn (hoặc mặc định 3D Pixar).
   - Biến thể 2: Phong cách tương phản gợi ý (ví dụ: Anime hoặc Cyberpunk).
   - Kèm thông số khuyến nghị (`--ar 1:1`, Stylize/CFG, Image Weight).
3. **Negative Prompt chuẩn:** Đoạn text copy-paste ngay để chặn lỗi giải phẫu và bố cục.
4. **Hướng dẫn hậu kỳ & Tải lên:** Mẹo kiểm tra khung tròn (preview `120x120 px`) và chỉnh tương phản viền trước khi đặt làm ảnh đại diện.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

- [ ] **Giữ nét nhận diện:** Ít nhất 4 đặc điểm cá nhân (tóc, mắt, kính, dáng mặt) được mô tả tường minh trong prompt.
- [ ] **An toàn khung tròn:** Chủ thể nằm ở chính giữa, chừa đủ headroom 12-15%, không bị cắt trán/cằm khi áp mặt nạ tròn `1:1`.
- [ ] **Độ rõ ở kích thước nhỏ:** Khi thu nhỏ về `64x64 px` (icon bình luận/chat), khuôn mặt và tương phản nền vẫn tách bạch.
- [ ] **Sẵn sàng sử dụng:** Có đủ Prompt chính, Negative Prompt và thông số tỷ lệ; tuân thủ mẫu tại [references/templates.md](./references/templates.md).

### Tham số công cụ gợi ý (Tooling Parameters)
- **Midjourney:** Dùng `--ar 1:1`, `--stylize 150-250`, kết hợp `--cref [URL ảnh gốc] --cw 70`.
- **Stable Diffusion / Flux:** Dùng IP-Adapter FaceID (`weight 0.65-0.75`), `CFG 5.5-7.0`, độ phân giải `1024x1024`.
- **Gemini / ChatGPT Image:** Đính kèm ảnh gốc và yêu cầu giữ nguyên ngũ quan, chỉ chuyển đổi phong cách nghệ thuật.

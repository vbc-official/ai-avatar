# AI Avatar

> **Tạo ảnh đại diện theo phong cách đã chọn.** - Dành cho **Người dùng mạng xã hội** | Phân nhóm: **Dễ lan truyền** | Danh mục: `Trending, Design, Lifestyle`

Tạo ảnh đại diện theo phong cách đã chọn.

---

## Khi nào sử dụng (When to Use)

- Người dùng muốn chuyển ảnh selfie/chân dung thật sang phong cách nghệ thuật: Anime, 3D Pixar, Cyberpunk, Chibi, Watercolor (Màu nước) hoặc Oil Painting (Sơn dầu).
- Người dùng cần tạo avatar đồng bộ thương hiệu cá nhân cho nhiều nền tảng mạng xã hội hoặc avatar theo mùa/sự kiện (Tết, Noel, sinh nhật).
- Người dùng gặp lỗi ảnh AI bị "biến dạng mặt", mất nét riêng hoặc bị cắt mất đỉnh đầu/cằm khi tải lên khung tròn.
- **Không dùng khi:** Người dùng cần ảnh chân dung doanh nhân/CV chuyên nghiệp thực tế (hãy dùng `ai-headshot`) hoặc thử đồ toàn thân (hãy dùng `ai-fashion-try-on`).

## Quy trình thực hiện (Workflow)

1. Phân tích mỏ neo nhận diện (Identity Anchors)
2. Định hình hệ thống phong cách (Style Taxonomy)
3. Thiết kế khung an toàn cắt tròn (Circular Crop Safe-Zone)
4. Biên soạn Prompt & Negative Prompt
5. Xử lý lỗi thường gặp (Troubleshooting)

## Tài liệu bên trong

- [skills/ai-avatar/SKILL.md](./skills/ai-avatar/SKILL.md) - Hướng dẫn vận hành, Smart Defaults, cấu trúc đầu ra và Checklist kiểm chứng.
- [skills/ai-avatar/references/templates.md](./skills/ai-avatar/references/templates.md) - Biểu mẫu copy-ready & ví dụ thực tế tiếng Việt.

---

## Cài đặt (Installation)

```bash
git clone https://github.com/vbc-official/ai-avatar.git
```

### Antigravity (dạng Plugin)
Chép thư mục `ai-avatar/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-avatar\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-avatar/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (dạng Skill độc lập)
Chép thư mục `skills/ai-avatar/` vào thư mục skills tương ứng (`~/.gemini/config/skills/`, `~/.claude/skills/`, hoặc `.agents/skills/` trong dự án).

---

## Giấy phép

Phát hành theo giấy phép **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (Cộng đồng Doanh nghiệp Việt Nam).
Thuộc bộ sưu tập [vbc-official/ai-skills](https://github.com/vbc-official/ai-skills).

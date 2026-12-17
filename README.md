# AI Avatar

> **EN:** Generate custom profile avatars in chosen styles | **VI:** Tạo ảnh đại diện theo phong cách đã chọn
> **Target Users / Đối tượng:** Social Users / Người dùng mạng xã hội | **Group:** Dễ lan truyền | **Categories:** `Trending, Design, Lifestyle`

Generate custom profile avatars in chosen styles. Tạo ảnh đại diện theo phong cách đã chọn.

---

## When to Use / Khi nào sử dụng

- Người dùng muốn chuyển ảnh selfie/chân dung thật sang phong cách nghệ thuật: Anime, 3D Pixar, Cyberpunk, Chibi, Watercolor (Màu nước) hoặc Oil Painting (Sơn dầu).
- Người dùng cần tạo avatar đồng bộ thương hiệu cá nhân cho nhiều nền tảng mạng xã hội hoặc avatar theo mùa/sự kiện (Tết, Noel, sinh nhật).
- Người dùng gặp lỗi ảnh AI bị "biến dạng mặt", mất nét riêng hoặc bị cắt mất đỉnh đầu/cằm khi tải lên khung tròn.
- **Không dùng khi:** Người dùng cần ảnh chân dung doanh nhân/CV chuyên nghiệp thực tế (hãy dùng `ai-headshot`) hoặc thử đồ toàn thân (hãy dùng `ai-fashion-try-on`).

## Workflow / Quy trình thực hiện

1. Phân tích mỏ neo nhận diện (Identity Anchors)
2. Định hình hệ thống phong cách (Style Taxonomy)
3. Thiết kế khung an toàn cắt tròn (Circular Crop Safe-Zone)
4. Biên soạn Prompt & Negative Prompt
5. Xử lý lỗi thường gặp (Troubleshooting)

## Inside This Skill / Tài liệu bên trong

- [skills/ai-avatar/SKILL.md](./skills/ai-avatar/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-avatar/references/templates.md](./skills/ai-avatar/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-avatar.git
```

### Antigravity (Plugin)
Copy `ai-avatar/` into your plugins directory / Chép thư mục `ai-avatar/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-avatar\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-avatar/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-avatar/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-avatar/SKILL.md` and bilingual templates in `skills/ai-avatar/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Người dùng muốn chuyển ảnh selfie/chân dung thật sang phong cách nghệ thuật: Anime, 3D Pixar, Cyberpunk, Chibi, Watercolor (Màu nước) hoặc Oil Painting (Sơn dầu)"*
- *"Người dùng cần tạo avatar đồng bộ thương hiệu cá nhân cho nhiều nền tảng mạng xã hội hoặc avatar theo mùa/sự kiện (Tết, Noel, sinh nhật)"*
- *"Người dùng gặp lỗi ảnh AI bị "biến dạng mặt", mất nét riêng hoặc bị cắt mất đỉnh đầu/cằm khi tải lên khung tròn"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).

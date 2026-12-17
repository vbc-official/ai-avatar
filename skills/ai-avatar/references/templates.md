# AI Avatar - Templates & Worked Example

Tài liệu cung cấp các mẫu prompt sẵn dùng (copy-ready) và ví dụ minh họa hoàn chỉnh cho kỹ năng **AI Avatar**.

---

## Template 1: 3D Pixar / Stylized Avatar (An toàn khung tròn Facebook & Zalo)

```text
[Positive Prompt]
3D Pixar-style animated portrait of [ĐẶC ĐIỂM NHẬN DIỆN: e.g., a young Vietnamese woman with shoulder-length wavy black hair, round thin gold glasses, warm friendly smile, subtle mole on left cheek], wearing [TRANG PHỤC: e.g., a cozy cream knit sweater], centered head-and-shoulders composition leaving 15% headroom for circular crop, soft studio key light with subtle warm rim light, smooth subsurface scattering skin, expressive glossy eyes, clean pastel [MÀU NỀN: e.g., sage green] bokeh background, Octane render, 8k, ultra-detailed --ar 1:1

[Negative Prompt]
cropped head, off-center, distorted face, asymmetrical eyes, extra fingers, plastic doll joints, harsh shadows, cluttered background, text, watermark, signature, lowres, blurry
```

---

## Template 2: Cyberpunk / Neon Gaming Avatar (Discord & TikTok)

```text
[Positive Prompt]
Cyberpunk digital illustration portrait of [ĐẶC ĐIỂM NHẬN DIỆN: e.g., a Vietnamese young man with sharp jawline, messy undercut dark hair, confident smirk], wearing [TRANG PHỤC: e.g., a matte black techwear jacket with glowing cyan collar], centered bust portrait framed inside circular safe-zone, dramatic neon magenta and electric blue rim lighting, subtle holographic HUD reflections, rain-slicked futuristic night city bokeh in deep background, crisp concept art style, ArtStation trending --ar 1:1

[Negative Prompt]
cut-off top of head, generic face, deformed ears, overexposed neon washout, messy facial artifacts, watermark, text overlay, frame border, bad anatomy
```

---

## Template 3: Watercolor / Oil Painting Avatar (Nghệ thuật tối giản)

```text
[Positive Prompt]
Delicate watercolor and ink portrait of [ĐẶC ĐIỂM NHẬN DIỆN], centered head-and-shoulders framing with generous circular crop margin, soft wet-on-wet pigment bleed, expressive warm eyes, textured cold-press cotton paper background, airy minimalist negative space, gentle sunlit highlights --ar 1:1

[Negative Prompt]
muddy colors, harsh digital airbrush, cropped chin, cut-off forehead, text, signature, frame
```

---

## Ví dụ hoàn chỉnh (Worked Vietnamese Example)

**Yêu cầu người dùng:** *"Mình là nữ, tóc bob ngang vai, đeo kính gọng tròn mảnh, hay mặc áo hoodie pastel. Muốn làm avatar Zalo/Facebook phong cách Anime nhẹ nhàng, dễ thương."*

### 1. Phân tích mỏ neo nhận diện (Identity Anchors)
- **Khuôn mặt:** Nữ Việt Nam trẻ, nét hài hòa, nụ cười mỉm thân thiện.
- **Đặc điểm khóa:** Tóc bob đen ngang vai ôm nhẹ cằm, mái thưa; kính cận gọng tròn kim loại mảnh; áo hoodie màu xanh bơ pastel.
- **Bố cục:** Tỷ lệ `1:1`, căn giữa, chừa 15% khoảng trống trên đỉnh đầu để không bị cắt tóc khi Zalo/Facebook bo tròn.

### 2. Bộ Prompt đầu ra

```text
[Prompt Chính - Anime Makoto Shinkai Vibe]
High-quality anime portrait illustration of a young Vietnamese woman with a neat black bob haircut and wispy bangs, wearing thin round gold-framed glasses, gentle warm smile, dressed in a soft pastel sage-green hoodie, centered head-and-shoulders framing with generous headroom for circular avatar crop, Makoto Shinkai inspired lighting, warm golden hour sunlight highlights on hair, sparkling expressive eyes, soft blurred sky and cherry blossom bokeh background, clean crisp lineart, cel-shaded with delicate gradients --ar 1:1

[Negative Prompt]
cropped forehead, cut-off hair, asymmetrical glasses, extra limbs, distorted hands, harsh dark shadows, text, watermark, messy sketch lines, low quality, photorealistic uncanny valley
```

### 3. Lưu ý hậu kỳ & Tải lên
- Tải ảnh về, thử crop tròn xem trước ở kích thước nhỏ (`120x120 px`) để chắc chắn gọng kính và chỏm tóc không chạm sát viền.
- Nếu màu nền hơi sáng làm chìm tóc, tăng nhẹ độ tương phản vùng viền (rim light) trước khi đặt làm ảnh đại diện.
- Khi dùng Image-to-Image, đặt `Image Weight` từ `0.6` đến `0.7` để giữ đúng nét kính và khuôn mặt gốc.

#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-avatar",
  "title": "AI Avatar - Generate custom profile avatars in chosen styles | Tạo ảnh đại diện theo phong cách đã chọn",
  "description": "Generate custom profile avatars in chosen styles. Tạo ảnh đại diện theo phong cách đã chọn. Target: Social Users / Người dùng mạng xã hội.",
  "prompts": [
    "Người dùng muốn chuyển ảnh selfie/chân dung thật sang phong cách nghệ thuật: Anime, 3D Pixar, Cyberpunk, Chibi, Watercolor (Màu nước) hoặc Oil Painting (Sơn dầu)",
    "Người dùng cần tạo avatar đồng bộ thương hiệu cá nhân cho nhiều nền tảng mạng xã hội hoặc avatar theo mùa/sự kiện (Tết, Noel, sinh nhật)",
    "Người dùng gặp lỗi ảnh AI bị \"biến dạng mặt\", mất nét riêng hoặc bị cắt mất đỉnh đầu/cằm khi tải lên khung tròn"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };

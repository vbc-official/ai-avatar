#!/usr/bin/env bash
set -euo pipefail

SKILL_SLUG="ai-avatar"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

case "${1:---info}" in
  --info)
    printf 'Skill: %s\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Người dùng muốn chuyển ảnh selfie/chân dung thật sang phong cách nghệ thuật: Anime, 3D Pixar, Cyberpunk, Chibi, Watercolor (Màu nước) hoặc Oil Painting (Sơn dầu)"
  printf '%s\n' "2. Người dùng cần tạo avatar đồng bộ thương hiệu cá nhân cho nhiều nền tảng mạng xã hội hoặc avatar theo mùa/sự kiện (Tết, Noel, sinh nhật)"
  printf '%s\n' "3. Người dùng gặp lỗi ảnh AI bị 'biến dạng mặt', mất nét riêng hoặc bị cắt mất đỉnh đầu/cằm khi tải lên khung tròn"
    ;;
  --template)
    python "${SCRIPT_DIR}/run_skill.py" --template "${2:-input-template.json}"
    ;;
  --validate)
    python "${SCRIPT_DIR}/run_skill.py" --validate "${2:?Missing JSON file}"
    ;;
  *)
    echo "Usage: bash scripts/quickstart.sh [--info | --template FILE | --validate FILE]"
    exit 1
    ;;
esac

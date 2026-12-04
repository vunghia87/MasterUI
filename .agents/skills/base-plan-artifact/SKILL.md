---
name: base-plan-artifact
description: Dùng chung cho mọi dự án - dựng Cursor Canvas (.canvas.tsx) từ spec/plan/roadmap để người dùng review trực quan ngay trong app Cursor desktop, cạnh khung chat, thay vì đọc nhiều markdown. Dùng sau khi tạo hoặc sửa spec/plan, khi người dùng muốn xem plan dạng trực quan, dashboard tiến độ, sơ đồ kiến trúc, hoặc mockup layout.
---

# Artifact review trong Cursor desktop (Canvas)

Artifact là **Cursor Canvas**: một file `.canvas.tsx` mà Cursor desktop render thành app React cạnh khung chat. Markdown trong repo vẫn là nguồn chuẩn; canvas là bản hiển thị và phải cập nhật khi markdown thay đổi.

## Cấu hình theo dự án

Đọc mục **"Cấu hình skill base-\*"** trong `AGENTS.md`. Khoá dùng ở đây:

| Khoá | Mặc định |
|------|----------|
| `artifact-dir` | `docs/artifacts` |
| `spec-dirs` | `docs/` |

## Vị trí file

| Bản | Đường dẫn | Ghi chú |
|-----|-----------|---------|
| Bản gốc (commit) | `<artifact-dir>/<name>.canvas.tsx` | Review/diff trong PR |
| Bản Cursor hiển thị | `~/.cursor/projects/<workspace-slug>/canvases/<name>.canvas.tsx` | Cursor chỉ đọc canvas ở đây, không đọc trong repo |

Sau khi viết hoặc sửa bản gốc, chạy từ root repo (script nằm trong skill này):

```bash
node .agents/skills/base-plan-artifact/scripts/publish-canvas.mjs                 # tất cả canvas
node .agents/skills/base-plan-artifact/scripts/publish-canvas.mjs <name>          # một canvas
node .agents/skills/base-plan-artifact/scripts/publish-canvas.mjs --dir <artifact-dir>
```

Script tự tính slug từ root repo (`C:\Work\MyApp` -> `c-Work-MyApp`). Nếu Cursor dùng slug khác, đặt biến `CURSOR_CANVAS_DIR`.

## Cách viết

1. Đọc skill canvas của Cursor trước (quy tắc: một file, chỉ import `cursor/canvas`, dữ liệu inline, không fetch, không gradient/emoji/shadow, màu lấy từ `useHostTheme()`).
2. Tra API trong `~/.cursor/skills-cursor/canvas/sdk/*.d.ts` thay vì đoán tên component.
3. Viết vào `<artifact-dir>/<name>.canvas.tsx`, rồi chạy `publish-canvas.mjs`.
4. Trong câu trả lời, gửi link tuyệt đối tới bản trong thư mục `canvases/` để người dùng mở cạnh khung chat.

## Nội dung bắt buộc

1. **Tóm tắt** 2-3 câu: mục tiêu + trạng thái.
2. **Tiến độ**: `TodoList` theo bước/phase (dùng `useCanvasState` để nhớ tab đang chọn).
3. **Sơ đồ**: kiến trúc hoặc luồng bằng `computeDAGLayout` + SVG.
4. **Quyết định, rủi ro, câu hỏi mở** dùng `Callout`, tách rõ để người dùng trả lời.
5. Với tính năng có giao diện: **wireframe layout** các vùng chính bằng `Grid` + khối placeholder có nhãn.

## Ngoài Cursor (chỉ khi được yêu cầu)

Review ngoài Cursor (trình duyệt, PR): sinh HTML tự chứa ở `<artifact-dir>/<name>.html`, sơ đồ dùng skill `diagram-design`. Tóm tắt một PR thì dùng skill `base-summary-pr`.

## Checklist

```
- [ ] Nội dung khớp markdown nguồn (không thêm thông tin không có trong spec/plan)
- [ ] Có tóm tắt, tiến độ, sơ đồ, rủi ro/câu hỏi mở
- [ ] Đã chạy publish-canvas.mjs
- [ ] Ghi đường dẫn bản gốc vào dòng "Artifact:" của plan
```

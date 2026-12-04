---
name: masterui-pr-review
description: Review PR ảo theo checklist của MasterUI (đúng spec, TypeScript, Base UI, a11y, theming, mock, test, evidence, phạm vi thay đổi). Dùng trước khi mở PR, khi người dùng yêu cầu review code, review PR, hoặc kiểm tra thay đổi trên branch.
---

# Review PR ảo

## Cách chạy

1. Lấy diff: `git diff main...HEAD --stat` rồi `git diff main...HEAD`.
2. Đọc spec/plan liên quan trong `docs/`.
3. Chấm theo checklist bên dưới; chỉ báo vấn đề có thật, kèm file:line.
4. Nếu có thể, chạy thêm subagent review độc lập (Bugbot hoặc skill `requesting-code-review`) và gộp kết quả.

## Checklist

| Nhóm | Câu hỏi |
|------|---------|
| Spec | Thay đổi có khớp spec + tiêu chí chấp nhận? Có làm thừa ngoài phạm vi không? |
| TypeScript | Có dùng `any`/`as` không cần thiết? Props có export type? |
| Base UI | Có import `@radix-ui/*` không? Primitive dùng đúng chưa? |
| Kiến trúc | Có import ngược (block -> template), import chéo giữa template, hoặc gọi `fetch` trực tiếp không? |
| a11y | Dùng được bằng bàn phím? Có focus ring, aria-label? |
| Theming | Có màu hex hardcode? Dark mode có ổn không? |
| States | Có đủ loading / empty / error? |
| Test | Có unit test cho logic, e2e + screenshot cho UI? |
| Docs | Đã cập nhật catalog/spec? Tài liệu viết tiếng Việt? |
| Bundle | Có thêm dependency nặng không? Có lý do không? |

## Định dạng kết quả

```markdown
## Kết quả review

**Kết luận**: Sẵn sàng merge | Cần sửa

### Bắt buộc sửa
- `src/templates/kanban/kanban.tsx:42` - <vấn đề> -> <đề xuất>

### Nên sửa
- ...

### Ghi chú
- ...
```

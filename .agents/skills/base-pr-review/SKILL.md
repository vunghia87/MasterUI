---
name: base-pr-review
description: Review PR ảo dùng chung cho mọi dự án - chấm diff của branch theo checklist chung (phạm vi, đúng đắn, type, test, bảo mật, dependency, tài liệu) cộng checklist riêng của dự án, kết hợp Bugbot nếu có, trả về kết luận merge kèm file:line. Dùng trước khi mở PR, khi người dùng yêu cầu review code, review PR, hoặc kiểm tra thay đổi trên branch.
---

# Review PR ảo (dùng chung)

Skill này kiểm tra **branch có đạt chuẩn của dự án không**. Nó không thay Bugbot (săn bug logic sâu); hai bên bổ sung nhau, xem bước 5.

## Cấu hình theo dự án

Đọc mục **"Cấu hình skill base-\*"** trong `AGENTS.md`. Khoá dùng ở đây:

| Khoá | Mặc định |
|------|----------|
| `base-branch` | nhánh mặc định của remote, thường là `main` |
| `review-checklist` | không có (chỉ dùng checklist chung) |
| `spec-dirs` | `docs/` |
| `verify` | script `typecheck`, `lint`, `test` trong `package.json` |
| `pr-language` | ngôn ngữ tài liệu của dự án |

## Cách chạy

1. **Phạm vi**: `git log --oneline <base>..HEAD`, `git diff <base>...HEAD --stat`, `git diff <base>...HEAD --name-status`. Có thay đổi chưa commit thì báo riêng.
2. **Bối cảnh**: đọc spec/plan/issue mà commit hoặc tên branch nhắc tới (trong `spec-dirs`). Không tìm thấy thì ghi "không có spec" thay vì đoán ý đồ.
3. **Đọc diff đầy đủ**: `git diff <base>...HEAD`, mở cả file xung quanh khi cần hiểu ngữ cảnh. Bỏ qua lockfile và file sinh tự động, chỉ ghi nhận dependency thêm/bớt.
4. **Chấm checklist**: checklist chung bên dưới, rồi tới file `review-checklist` của dự án (nếu có). Chỉ báo vấn đề có thật, kèm `file:line` và đề xuất sửa.
5. **Review độc lập (nếu có)**: khi subagent `bugbot` khả dụng, chạy theo skill `review-bugbot` (`Diff: branch changes`). Gộp kết quả, bỏ trùng, ghi rõ nguồn `[bugbot]`. Không có thì có thể dùng skill `requesting-code-review`.
6. **Verify (tuỳ chọn)**: nếu người dùng muốn kết luận chắc chắn, chạy lệnh `verify` và đưa kết quả vào phần Ghi chú.
7. **Trả kết quả** theo định dạng bên dưới. Không tự sửa code trừ khi người dùng yêu cầu.

## Checklist chung

| Nhóm | Câu hỏi |
|------|---------|
| Phạm vi | Thay đổi khớp mục tiêu spec/plan? Có làm thừa, hoặc trộn việc không liên quan vào cùng PR? |
| Đúng đắn | Logic có lỗi biên (null, rỗng, lỗi mạng, race)? Lỗi có bị nuốt im lặng? |
| Type | Có `any`/ép kiểu không cần thiết? API công khai có type rõ ràng? |
| Test | Logic mới có unit test? Thay đổi UI/luồng có e2e hoặc evidence? Test có kiểm tra hành vi thật? |
| Bảo mật | Có secret, token, `.env` bị commit? Input ngoài có được kiểm tra? |
| Dependency | Có thêm package nặng hoặc trùng chức năng? Có lý do ghi lại không? |
| Tài liệu | README/docs/changelog có cần cập nhật? Ngôn ngữ đúng quy tắc dự án? |
| Commit | Commit message đúng quy ước? Có file rác, file build, debug log? |

## Định dạng kết quả

Viết bằng `pr-language`. Mẫu tiếng Việt:

```markdown
## Kết quả review

**Kết luận**: Sẵn sàng merge | Cần sửa
**Phạm vi**: <n commit, n file, +a/-b> so với <base>

### Bắt buộc sửa
- `src/feature/list.tsx:42` - <vấn đề> -> <đề xuất>

### Nên sửa
- ...

### Ghi chú
- Kết quả verify, giả định đã đưa ra, phần chưa kiểm tra được
```

Không có vấn đề nào thì ghi rõ "Không phát hiện vấn đề" và vẫn nêu phần chưa kiểm tra được.

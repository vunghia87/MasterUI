# Spec: Mailbox

- Loại: template
- Thư mục: `src/templates/mailbox/`
- Trạng thái: Draft
- Tham khảo: shadcn examples "Mail", shadcn.io blocks (inbox)

## 1. Mục tiêu

App hộp thư hoàn chỉnh để nhúng vào các hệ thống nội bộ: xem danh sách thư, đọc, soạn, gắn nhãn, tìm kiếm.

## 2. Phạm vi

- Trong phạm vi: layout 3 cột có thể thay đổi kích thước (folder, danh sách, nội dung), tìm kiếm, lọc theo nhãn, đánh dấu đã đọc/sao, soạn thư trong dialog, responsive (mobile chỉ hiện 1 cột).
- Ngoài phạm vi: gửi mail thật, rich text editor nâng cao, đính kèm file lớn.

## 3. Public API

```ts
export interface MailboxProps {
  apiBase?: string;              // mặc định dùng fetcher theo VITE_API_MODE
  defaultFolder?: MailFolderId;  // 'inbox' | 'sent' | 'drafts' | 'archive' | 'trash'
  onMailOpen?: (mail: Mail) => void;
  className?: string;
}
```

## 4. Hành vi và trạng thái

| Trạng thái | Mô tả |
|-----------|-------|
| default | Danh sách thư của folder hiện tại, thư đầu tiên được chọn |
| loading | Skeleton cho danh sách và vùng nội dung |
| empty | Thông báo "Không có thư" kèm minh hoạ |
| error | Thông báo lỗi + nút thử lại |

## 5. Mock API

| Endpoint | Method | Mock file |
|----------|--------|-----------|
| `/mail/folders` | GET | `mocks/mail/folders.json` |
| `/mail/messages?folder=inbox` | GET | `mocks/mail/messages.json` |
| `/mail/messages/:id` | GET | `mocks/mail/message-detail.json` |
| `/mail/messages` | POST | phản hồi giả lập |

## 6. Accessibility

- Danh sách thư điều hướng bằng phím mũi tên lên/xuống; Enter để mở thư.
- Phím tắt: `c` soạn thư, `/` focus ô tìm kiếm, `e` lưu trữ.

## 7. Tiêu chí chấp nhận

- [ ] Chuyển folder, tìm kiếm, lọc nhãn hoạt động với mock.
- [ ] Soạn thư validate người nhận + tiêu đề.
- [ ] Hiển thị đúng ở 375px, 768px, 1280px.
- [ ] E2E: mở thư, soạn thư, có screenshot light/dark.

## 8. Câu hỏi mở

- Có cần hỗ trợ thread (hội thoại) ngay từ bản đầu không?

# Spec: Kanban

- Loại: template
- Thư mục: `src/templates/kanban/`
- Trạng thái: Draft
- Tham khảo: shadcn.io blocks (kanban)

## 1. Mục tiêu

Bảng kanban quản lý công việc: cột trạng thái, thẻ công việc, kéo thả, lọc và xem chi tiết.

## 2. Phạm vi

- Trong phạm vi: kéo thả thẻ giữa các cột và trong cùng cột, thêm/sửa/xoá thẻ, dialog chi tiết thẻ, lọc theo người phụ trách/nhãn, đếm số thẻ, giới hạn WIP từng cột.
- Ngoài phạm vi: realtime nhiều người dùng, swimlane.

## 3. Public API

```ts
export interface KanbanProps {
  boardId: string;
  readOnly?: boolean;
  onCardMove?: (e: { cardId: string; fromColumn: string; toColumn: string; index: number }) => void;
  className?: string;
}
```

## 4. Hành vi và trạng thái

| Trạng thái | Mô tả |
|-----------|-------|
| default | Các cột với thẻ |
| loading | Skeleton cột |
| empty | Cột rỗng có vùng thả + nút thêm thẻ |
| error | Thông báo lỗi + thử lại |
| readOnly | Không kéo thả, ẩn nút sửa |

## 5. Mock API

| Endpoint | Method | Mock file |
|----------|--------|-----------|
| `/boards/:id` | GET | `mocks/kanban/board.json` |
| `/boards/:id/cards/:cardId/move` | POST | phản hồi giả lập |
| `/boards/:id/cards` | POST | phản hồi giả lập |

## 6. Accessibility

- Kéo thả bằng bàn phím: Space để nhấc thẻ, phím mũi tên để di chuyển, Space để thả, Esc để huỷ.
- Có thông báo `aria-live` khi di chuyển thẻ.

## 7. Tiêu chí chấp nhận

- [ ] Kéo thả bằng chuột, cảm ứng và bàn phím.
- [ ] Optimistic update, rollback khi API lỗi.
- [ ] E2E: kéo thẻ sang cột khác, có video evidence.

## 8. Câu hỏi mở

- Chọn thư viện kéo thả: `@dnd-kit/core` (đề xuất) hay tự viết bằng pointer events?

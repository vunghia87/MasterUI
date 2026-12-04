---
name: masterui-mock-api
description: Tạo hoặc cập nhật mock API backend cho MasterUI bằng file JSON trong mocks/ và lớp src/lib/fetcher.ts (chế độ mock/real, độ trễ, lỗi giả lập). Dùng khi cần dữ liệu giả cho component/block/template hoặc khi thêm endpoint mới.
---

# Mock API

## Quy ước

- Path REST -> file: `GET /mail/messages` -> `mocks/mail/messages.json`.
- Path có tham số: `GET /boards/:id` -> `mocks/kanban/board.json` (khai báo map trong `mocks/routes.ts` nếu không suy ra được).
- Ghi (POST/PUT/DELETE): trả về body echo + `id` mới, không lưu bền vững (có thể lưu tạm trong memory).
- Biến môi trường: `VITE_API_MODE=mock|real`, `VITE_API_BASE_URL`, `VITE_MOCK_DELAY=300`.
- Giả lập lỗi: query `__error=500` hoặc `__empty=1` để preview trạng thái error/empty.

## Khung fetcher (tạo ở Phase 2 nếu chưa có)

```ts
type Method = 'GET' | 'POST' | 'PUT' | 'DELETE';

export const fetcher = {
  get: <T>(path: string) => request<T>('GET', path),
  post: <T>(path: string, body?: unknown) => request<T>('POST', path, body),
  put: <T>(path: string, body?: unknown) => request<T>('PUT', path, body),
  delete: <T>(path: string) => request<T>('DELETE', path),
};
```

- Chế độ mock: `import.meta.glob('/mocks/**/*.json')` để nạp file lười; delay bằng `VITE_MOCK_DELAY`.
- Chế độ real: `fetch(baseUrl + path)`, ném `ApiError { status, message }` khi `!res.ok`.

## Checklist

```
- [ ] Dữ liệu thực tế (tên, email, ngày ISO 8601), id là string
- [ ] Shape khớp type trong types.ts
- [ ] Có đủ bản ghi để thấy cuộn/phân trang
- [ ] Cập nhật bảng Mock API trong spec
```

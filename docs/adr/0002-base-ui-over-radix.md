# ADR 0002: Dùng Base UI thay cho Radix

- Trạng thái: Đã chấp nhận
- Ngày: 2026-12-04

## Bối cảnh

shadcn/ui hỗ trợ cả Radix và Base UI làm lớp primitive. Người dùng yêu cầu dùng "react base ui".

## Quyết định

- Dùng `@base-ui-components/react` cho mọi primitive tương tác.
- Khởi tạo shadcn với lựa chọn Base UI; không thêm `@radix-ui/*`.
- Block lấy từ shadcn.io nếu dựa trên Radix thì phải chuyển sang Base UI trước khi đưa vào kho.

## Hệ quả

- API thống nhất, một bộ primitive duy nhất.
- Một số block cộng đồng cần port thủ công; ghi trạng thái port trong `docs/catalog.md`.

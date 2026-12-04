# ADR 0001: Dev bằng npx + TypeScript, đóng gói tĩnh chỉ khi có yêu cầu

- Trạng thái: Đã chấp nhận
- Ngày: 2026-12-04

## Bối cảnh

MasterUI cần nhúng được vào các dự án không dùng Node lúc chạy (Laravel Blade, HTML thuần). Tuy vậy, trong quá trình phát triển vẫn cần trải nghiệm dev tốt: type checking, HMR, review UI nhanh.

## Quyết định

- Flow mặc định: Vite + TypeScript, khởi tạo bằng `npx shadcn@latest`, review trên app preview (`npm run dev`).
- Đóng gói ra JS/CSS tĩnh + `demo/*.html` + API `MasterUI.mount` **chỉ khi người dùng yêu cầu trực tiếp**, thông qua skill `masterui-package-static`.

## Hệ quả

- Tích cực: dev nhanh, agent không tốn công duy trì build tĩnh cho mọi thay đổi.
- Tiêu cực: lúc đóng gói có thể phát sinh vấn đề (kích thước bundle, xung đột CSS với trang host). Cần chạy kiểm tra nhúng khi đóng gói.
- Ràng buộc: code phải tránh phụ thuộc vào tính năng chỉ có ở dev server (ví dụ alias tuỳ biến không có trong build).

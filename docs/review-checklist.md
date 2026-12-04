# Checklist review riêng của MasterUI

Skill `base-pr-review` đọc file này sau checklist chung. Chỉ ghi các luật riêng của dự án.

| Nhóm            | Câu hỏi                                                                                                                  |
| --------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Base UI         | Có import `@radix-ui/*` không? Phần tương tác có dùng primitive `@base-ui/react` hoặc component shadcn bản Base UI?      |
| `components/ui` | Có sửa `src/components/ui/*` khi spec không yêu cầu? Muốn mở rộng thì bọc trong `components/ext`.                        |
| Kiến trúc       | Có import ngược (block -> template), import chéo giữa template, hoặc gọi `fetch` trực tiếp thay vì `src/lib/fetcher.ts`? |
| a11y            | Dùng được bằng bàn phím? Có focus ring, label/aria?                                                                      |
| Theming         | Có màu hex hardcode hoặc `dark:` thủ công thay vì token CSS variable? Dark mode có ổn?                                   |
| States          | Route preview có đủ default / loading / empty / error / disabled?                                                        |
| Mock            | Dữ liệu lấy từ `mocks/*.json` qua fetcher, shape khớp type?                                                              |
| Evidence        | Thay đổi UI có e2e + screenshot (skill `base-evidence`)?                                                                 |
| Docs            | Đã cập nhật `docs/catalog.md` và spec? Tài liệu `.md` viết tiếng Việt?                                                   |
| Đóng gói        | Có tự đóng gói build tĩnh khi chưa được yêu cầu?                                                                         |

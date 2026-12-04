---
name: masterui-new-block
description: Tạo hoặc port một block (tổ hợp component cho một vùng màn hình như hero, pricing, login, stats) vào src/blocks của MasterUI, có thể lấy cảm hứng từ shadcn.io blocks. Dùng khi người dùng yêu cầu thêm block, section, hoặc port block từ shadcn.io.
---

# Tạo / port block

## Checklist

```
- [ ] 1. Spec docs/specs/blocks/<name>.md (ghi link nguồn tham khảo shadcn.io nếu có)
- [ ] 2. Tạo src/blocks/<name>/{index.ts,<name>.tsx,<name>.preview.tsx}
- [ ] 3. Port: thay import Radix bằng Base UI, thay màu hardcode bằng token
- [ ] 4. Nội dung truyền qua props, có default để demo
- [ ] 5. Đăng ký preview, kiểm tra 375 / 768 / 1280px + dark mode
- [ ] 6. typecheck, lint, test
- [ ] 7. Cập nhật docs/catalog.md (cột "Nguồn tham khảo")
```

## Port từ shadcn.io

1. Đọc code block gốc (dùng MCP shadcn hoặc WebFetch trang block).
2. Liệt kê dependency: component shadcn nào, thư viện ngoài nào.
3. Component shadcn: `npx shadcn@latest add <name>` (project đã cấu hình Base UI).
4. Thay `@radix-ui/react-*` bằng primitive Base UI tương đương (Dialog, Popover, Menu, Tabs, Accordion...).
5. Bỏ các phụ thuộc Next.js (`next/image`, `next/link`) và thay bằng `img`/`a` hoặc prop render tuỳ biến.

## Quy tắc phụ thuộc

Block chỉ import `components/ui`, `components/ext`, `lib`. Không import từ `templates`.

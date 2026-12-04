# Kiến trúc MasterUI

## Tổng quan

```mermaid
flowchart LR
  Spec["docs/specs"] --> Plan["docs/plans + artifact"]
  Plan --> Code["src: components, blocks, templates"]
  Mocks["mocks/*.json"] --> Fetcher["src/lib/fetcher.ts"]
  Fetcher --> Code
  Code --> Preview["npm run dev: app preview"]
  Preview --> E2E["Playwright: screenshot + video"]
  E2E --> PR["Pull Request + CI"]
  Code -.->|"chỉ khi có yêu cầu"| Static["dist js/css + demo html"]
```

## Ba tầng sản phẩm

| Tầng | Thư mục | Mô tả | Ví dụ |
|------|---------|-------|-------|
| Component | `src/components/ext/` | Đơn vị UI nhỏ, có thể tái dùng, bọc/mở rộng component shadcn | `DataTable`, `TagInput`, `DateRangePicker` |
| Block | `src/blocks/<name>/` | Tổ hợp component cho một vùng màn hình | `LoginForm`, `PricingSection`, `StatsGrid` |
| Template | `src/templates/<name>/` | App hoàn chỉnh có state, routing nội bộ, mock API | `mailbox`, `kanban`, `code-editor` |

Quy tắc phụ thuộc: `template -> block -> component -> ui`. Không import ngược chiều, không import chéo giữa các template.

## App preview

- `src/preview/` là app Vite dùng để review UI, có sidebar liệt kê toàn bộ item trong `src/preview/registry.ts`.
- Mỗi item có một route `/<type>/<name>` hiển thị các biến thể và trạng thái (default, loading, empty, error).
- Playwright test chạy trên chính các route này.

## Mock API

```mermaid
flowchart LR
  Comp["Template / Block"] --> Hook["useQuery-like hook"]
  Hook --> Fetcher["fetcher.get('/mail/inbox')"]
  Fetcher -->|"mode = mock"| Json["mocks/mail/inbox.json"]
  Fetcher -->|"mode = real"| Api["Backend thật (baseUrl)"]
```

- `fetcher` nhận path theo dạng REST. Ở chế độ mock, path được map sang `mocks/<path>.json`, có thể giả lập độ trễ và lỗi.
- Chế độ chọn qua biến `VITE_API_MODE=mock|real` và `VITE_API_BASE_URL`.
- Component không gọi `fetch` trực tiếp mà luôn đi qua `fetcher` để dễ thay backend.

## Đóng gói tĩnh (chỉ khi có yêu cầu)

Không nằm trong flow mặc định. Khi người dùng yêu cầu, skill `masterui-package-static` sẽ:

- Build Vite library mode ra `dist/masterui.js` (ESM + IIFE) và `dist/masterui.css`.
- Expose `MasterUI.mount(el, name, props)` / `MasterUI.unmount(el)` để nhúng vào Blade hoặc HTML thuần.
- Sinh `demo/*.html` chạy bằng `<script type="module">`/importmap, có thể kèm playground Babel standalone.

Lý do xem [adr/0001-dev-first-static-on-demand.md](adr/0001-dev-first-static-on-demand.md).

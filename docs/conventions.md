# Quy ước code

## Ngôn ngữ

- Tài liệu `.md`: tiếng Việt. Code, tên biến, tên file, branch, commit: tiếng Anh.

## Đặt tên

| Loại                   | Quy ước                          | Ví dụ                     |
| ---------------------- | -------------------------------- | ------------------------- |
| File component         | kebab-case `.tsx`                | `tag-input.tsx`           |
| Tên component          | PascalCase                       | `TagInput`                |
| Hook                   | camelCase, tiền tố `use`         | `useMailbox`              |
| Thư mục block/template | kebab-case                       | `blocks/pricing-section/` |
| Mock                   | `mocks/<domain>/<resource>.json` | `mocks/mail/inbox.json`   |
| Type props             | `<Component>Props`               | `TagInputProps`           |

## Cấu trúc một block / template

```
src/templates/kanban/
  index.ts              # public API: export component + types
  kanban.tsx            # component gốc
  components/           # component con chỉ dùng nội bộ
  hooks/                # state, data fetching
  types.ts
  kanban.preview.tsx    # các biến thể cho app preview
  kanban.test.tsx       # unit test
```

## TypeScript

- Bật `strict`. Không dùng `any` trừ khi có lý do và có comment giải thích ràng buộc.
- Props kế thừa thuộc tính native khi phù hợp: `React.ComponentProps<'button'>`.
- Export type từ `index.ts` cùng với component.

## Base UI + shadcn

- Phần tương tác (Dialog, Popover, Menu, Select, Tabs, Tooltip...) dùng primitive `@base-ui/react`.
- Không thêm dependency `@radix-ui/*`.
- Component shadcn sinh ra nằm ở `src/components/ui/`. Không sửa trực tiếp; muốn mở rộng thì bọc trong `src/components/ext/`.
- Dùng `cn()` từ `src/lib/utils.ts` để gộp class.
- Biến thể dùng `class-variance-authority` (`cva`).

```tsx
// Tốt: bọc lại, giữ API gốc
export function ConfirmDialog({ onConfirm, ...props }: ConfirmDialogProps) {
  return <Dialog {...props}>...</Dialog>
}
```

## Styling và theming

- Tailwind v4, chỉ dùng token CSS variable (`bg-background`, `text-muted-foreground`...), không hardcode màu hex.
- Dark mode qua class `.dark` trên root.
- Không dùng inline style, trừ giá trị động (ví dụ vị trí khi kéo thả).

## Accessibility

- Mọi phần tử tương tác dùng được bằng bàn phím (Tab, Enter, Space, Esc, phím mũi tên khi phù hợp).
- Có focus ring nhìn thấy được (`focus-visible:ring-*`).
- Icon button phải có `aria-label`.
- Kiểm tra độ tương phản ở cả light và dark.

## Data và mock

- Không gọi `fetch` trực tiếp trong component, luôn đi qua `src/lib/fetcher.ts`.
- Mỗi template có hook dữ liệu riêng (`useMailbox`, `useKanbanBoard`) và xử lý đủ loading / error / empty.

## Test

- Unit: Vitest + Testing Library, file `*.test.tsx` cạnh component.
- E2E: Playwright trong `tests/e2e/`, mỗi template có ít nhất 1 luồng chính + screenshot.

## Git

- Branch: `feat/<scope>-<desc>`, `fix/<scope>-<desc>`, `chore/<desc>`, `docs/<desc>`.
- Commit: Conventional Commits, ví dụ `feat(kanban): add drag and drop between columns`.
- PR nhỏ, một mục tiêu; mô tả PR viết bằng tiếng Việt theo template.

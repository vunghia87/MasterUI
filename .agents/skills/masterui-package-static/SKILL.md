---
name: masterui-package-static
description: Đóng gói component/block/template của MasterUI thành JS/CSS tĩnh (ESM + IIFE) kèm API MasterUI.mount và trang demo HTML thuần để nhúng vào Blade hoặc HTML không dùng Node. CHỈ dùng khi người dùng yêu cầu trực tiếp việc đóng gói, build tĩnh, nhúng vào Blade/HTML.
disable-model-invocation: true
---

# Đóng gói tĩnh (chỉ khi được yêu cầu)

Không chạy skill này như một phần của flow mặc định. Xác nhận phạm vi với người dùng trước: đóng gói item nào, có bundle React kèm theo hay để external.

## Checklist

```
- [ ] 1. Xác nhận item cần đóng gói + chế độ React (bundled | external qua importmap)
- [ ] 2. src/embed/mount.tsx: registry tên -> component (lazy import)
- [ ] 3. vite.embed.config.ts: library mode, entry src/embed/index.ts
- [ ] 4. npm run build:embed -> dist/embed/masterui.{js,iife.js,css}
- [ ] 5. demo/<name>.html dùng file trong dist/embed
- [ ] 6. Kiểm tra nhúng: mở demo qua server tĩnh (npx serve .), không có lỗi console
- [ ] 7. Ghi kích thước bundle vào PR
```

## API mount

```ts
export interface MasterUIGlobal {
  mount(el: Element | string, name: string, props?: Record<string, unknown>): void;
  unmount(el: Element | string): void;
}
```

- Render vào Shadow DOM tuỳ chọn (`{ shadow: true }`) để tránh xung đột CSS với trang host.
- CSS chỉ tác động trong root `.masterui` (Tailwind `important: '.masterui'` hoặc prefix).

## Vite library mode

```ts
build: {
  outDir: 'dist/embed',
  lib: { entry: 'src/embed/index.ts', name: 'MasterUI', formats: ['es', 'iife'], fileName: (f) => `masterui.${f}.js` },
  cssCodeSplit: false,
}
```

## Demo HTML / Blade

```html
<link rel="stylesheet" href="/vendor/masterui/masterui.css" />
<div id="kanban"></div>
<script src="/vendor/masterui/masterui.iife.js"></script>
<script>
  MasterUI.mount('#kanban', 'Kanban', { boardId: 'demo' });
</script>
```

Playground JSX (chỉ cho demo, không dùng production): `@babel/standalone` + `<script type="text/babel" data-type="module">`.

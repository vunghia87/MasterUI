---
name: masterui-new-component
description: Tạo component mở rộng mới cho MasterUI (src/components/ext) trên nền shadcn + Base UI, kèm preview, test và cập nhật catalog. Dùng khi người dùng yêu cầu thêm, tạo hoặc mở rộng một component UI.
---

# Tạo component mở rộng

## Checklist

```
- [ ] 1. Có spec docs/specs/components/<name>.md (nếu chưa có: tạo từ _template.md và chờ duyệt)
- [ ] 2. Thêm primitive shadcn cần dùng: npx shadcn@latest add <deps>
- [ ] 3. Viết test trước: src/components/ext/<name>.test.tsx
- [ ] 4. Implement src/components/ext/<name>.tsx
- [ ] 5. Preview: src/components/ext/<name>.preview.tsx + đăng ký trong src/preview/registry.ts
- [ ] 6. npm run typecheck && npm run lint && npm run test
- [ ] 7. Cập nhật docs/catalog.md
```

## Khung code

```tsx
import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const tagInputVariants = cva('flex flex-wrap items-center gap-1 rounded-md border bg-background', {
  variants: { size: { sm: 'min-h-8 px-2 text-sm', md: 'min-h-9 px-3' } },
  defaultVariants: { size: 'md' },
});

export interface TagInputProps
  extends Omit<React.ComponentProps<'div'>, 'onChange'>,
    VariantProps<typeof tagInputVariants> {
  value: string[];
  onValueChange: (value: string[]) => void;
}

export function TagInput({ className, size, value, onValueChange, ...props }: TagInputProps) {
  return <div className={cn(tagInputVariants({ size }), className)} {...props} />;
}
```

## Quy tắc

- Phần tương tác dùng primitive `@base-ui-components/react` (hoặc component shadcn bản Base UI trong `components/ui`).
- Không sửa `src/components/ui/*`; cần thay đổi thì bọc lại.
- Hỗ trợ controlled (`value` + `onValueChange`), thêm `defaultValue` nếu hợp lý.
- Preview tối thiểu: default, disabled, error/invalid, dark mode.

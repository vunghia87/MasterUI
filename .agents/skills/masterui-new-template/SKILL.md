---
name: masterui-new-template
description: Xây app-template đóng gói hoàn chỉnh (mailbox, kanban, code-editor, dashboard...) trong src/templates của MasterUI, có state, hook dữ liệu qua fetcher + mock JSON, preview và e2e. Dùng khi người dùng yêu cầu tạo app template hoặc một app nhỏ hoàn chỉnh.
---

# Xây app-template

## Checklist

```
- [ ] 1. Spec docs/specs/templates/<name>.md đã Approved
- [ ] 2. Plan docs/plans/<date>-<name>.md + artifact (skill masterui-plan-artifact), chờ duyệt
- [ ] 3. Mock: mocks/<name>/*.json (skill masterui-mock-api)
- [ ] 4. types.ts -> hooks/ (data) -> components/ -> <name>.tsx -> index.ts
- [ ] 5. Preview: default, loading, empty, error, readOnly
- [ ] 6. Unit test cho hook/logic; e2e luồng chính (skill masterui-evidence)
- [ ] 7. typecheck, lint, test, test:e2e
- [ ] 8. Cập nhật catalog + trạng thái spec
```

## Cấu trúc

```
src/templates/<name>/
  index.ts            # export { <Name> } và type <Name>Props
  <name>.tsx
  types.ts
  hooks/use-<name>.ts # gọi fetcher, quản lý loading/error, optimistic update
  components/
  <name>.preview.tsx
  <name>.test.tsx
```

## Mẫu hook dữ liệu

```ts
export function useKanbanBoard(boardId: string) {
  const [state, setState] = React.useState<AsyncState<Board>>({ status: 'loading' });
  React.useEffect(() => {
    let cancelled = false;
    fetcher.get<Board>(`/boards/${boardId}`)
      .then((data) => !cancelled && setState({ status: 'success', data }))
      .catch((error) => !cancelled && setState({ status: 'error', error }));
    return () => { cancelled = true; };
  }, [boardId]);
  return state;
}
```

## Quy tắc

- Template tự chứa: chạy được chỉ với props + mock, không phụ thuộc router hay global store của app host.
- Không import chéo giữa template; phần dùng chung đưa xuống `blocks/` hoặc `components/ext/`.
- Ghi nhận thư viện nặng (editor, dnd) vào spec và đánh giá kích thước bundle.

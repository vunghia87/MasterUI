# Spec: Code Editor

- Loại: template
- Thư mục: `src/templates/code-editor/`
- Trạng thái: Draft

## 1. Mục tiêu

Trình soạn code nhẹ dùng trong các công cụ nội bộ: cây file, nhiều tab, editor có tô màu cú pháp, panel output/preview.

## 2. Phạm vi

- Trong phạm vi: cây file (mở/đóng thư mục), tab có trạng thái chưa lưu, editor có syntax highlight + số dòng, chia panel thay đổi kích thước, command palette (`Ctrl+K`), theme light/dark.
- Ngoài phạm vi: LSP, debug, terminal thật, git.

## 3. Public API

```ts
export interface CodeEditorProps {
  projectId: string;
  readOnly?: boolean;
  onSave?: (file: { path: string; content: string }) => void | Promise<void>;
  className?: string;
}
```

## 4. Hành vi và trạng thái

| Trạng thái | Mô tả |
|-----------|-------|
| default | Cây file + file đầu tiên được mở |
| loading | Skeleton cây file và editor |
| empty | Chưa mở file nào: màn hình welcome |
| error | Lỗi tải project/file |
| dirty | Tab có dấu chấm, `Ctrl+S` để lưu |

## 5. Mock API

| Endpoint | Method | Mock file |
|----------|--------|-----------|
| `/projects/:id/tree` | GET | `mocks/code-editor/tree.json` |
| `/projects/:id/files?path=` | GET | `mocks/code-editor/files/*.json` |
| `/projects/:id/files` | PUT | phản hồi giả lập |

## 6. Accessibility

- Cây file theo pattern `role="tree"`, điều hướng bằng phím mũi tên.
- Tab theo pattern `role="tablist"`.

## 7. Tiêu chí chấp nhận

- [ ] Mở nhiều file, chuyển tab, sửa và lưu với mock.
- [ ] Kích thước bundle của editor được ghi nhận trong PR.
- [ ] E2E: mở file, sửa, lưu, có screenshot.

## 8. Câu hỏi mở

- Chọn engine: CodeMirror 6 (đề xuất, nhẹ) hay Monaco (nặng hơn, giống VS Code)?

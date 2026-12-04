# Quy trình vibe coding

```mermaid
flowchart TD
  Idea["Ý tưởng / yêu cầu"] --> Brainstorm["brainstorming (superpowers)"]
  Brainstorm --> Spec["Spec: docs/specs"]
  Spec --> Plan["Plan: docs/plans + artifact canvas"]
  Plan --> Approve{"Người dùng duyệt?"}
  Approve -->|"Chưa"| Spec
  Approve -->|"Duyệt"| Branch["Tạo branch feat/*"]
  Branch --> Code["Code + preview + mock (TDD)"]
  Code --> Verify["typecheck, lint, test, evidence"]
  Verify --> SelfReview["base-pr-review + base-summary-pr"]
  SelfReview --> PR["Mở PR + CI"]
  PR --> Merge["Merge main khi CI xanh + review"]
```

## Bước chi tiết

1. **Brainstorm**: dùng skill `brainstorming` (superpowers) để làm rõ yêu cầu, hỏi tối đa 1-2 câu mỗi lượt.
2. **Spec**: copy `docs/specs/_template.md` sang `docs/specs/<components|blocks|templates>/<name>.md`.
3. **Plan**: dùng skill `writing-plans`, lưu ở `docs/plans/<yyyy-mm-dd>-<name>.md`. Chạy skill `base-plan-artifact` để sinh canvas review.
4. **Duyệt**: chỉ code khi người dùng đã duyệt plan.
5. **Code**: dùng skill `masterui-new-component`, `masterui-new-block` hoặc `masterui-new-template`, ưu tiên TDD (`test-driven-development`).
6. **Verify**: `npm run typecheck && npm run lint && npm run test`, sau đó `npm run test:e2e` và skill `base-evidence`.
7. **Review**: skill `base-pr-review` (checklist chung + `docs/review-checklist.md`, kết hợp Bugbot nếu có). Muốn xem PR ảo dạng trực quan: skill `base-summary-pr`.
8. **PR**: skill `base-pr-flow`. CI phải xanh trước khi merge.

## Khi nào dùng artifact (Cursor Canvas)

- Spec/plan dài hơn khoảng 1 màn hình, có sơ đồ, hoặc có layout UI: sinh Cursor Canvas để review ngay trong Cursor desktop.
- Bản gốc ở `docs/artifacts/<name>.canvas.tsx`; chạy `node .agents/skills/base-plan-artifact/scripts/publish-canvas.mjs` để Cursor hiển thị.
- HTML tự chứa chỉ làm khi được yêu cầu review ngoài Cursor.

## Khi nào đóng gói tĩnh

Chỉ khi người dùng yêu cầu rõ (ví dụ "đóng gói kanban để nhúng vào Blade"). Lúc đó dùng skill `masterui-package-static`.

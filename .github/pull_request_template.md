## Mục tiêu

<!-- 1-2 câu. Link spec/plan: docs/specs/..., docs/plans/... -->

## Thay đổi chính

-

## Evidence

- Verify: `npm run typecheck && npm run lint && npm run test` -> <kết quả>
- E2E: `npm run test:e2e` -> <kết quả>
- Screenshot / video / tóm tắt PR (`base-summary-pr`): <link hoặc ảnh>

## Nghiệm thu

| #   | Tiêu chí chấp nhận (spec mục 7) | Bằng chứng | Kết quả |
| --- | ------------------------------- | ---------- | ------- |
| 1   |                                 |            |         |

## Checklist (Definition of Done)

- [ ] Spec và plan đã được duyệt trong `docs/`
- [ ] TypeScript strict, không dùng `any` khi không có lý do
- [ ] Phần tương tác dùng Base UI, không import `@radix-ui/*`
- [ ] Route preview đủ trạng thái: default, loading, empty, error, disabled
- [ ] a11y: dùng được bằng bàn phím, có focus ring, label/aria
- [ ] Dark mode qua CSS variables, không màu hardcode
- [ ] Unit test cho logic, e2e + screenshot cho UI
- [ ] Đã tự review (`base-pr-review`)
- [ ] Đã cập nhật `docs/catalog.md` và trạng thái spec/plan

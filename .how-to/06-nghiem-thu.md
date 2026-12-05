# Đóng gói kết quả và nghiệm thu

Tài liệu này gom lại: mỗi bước để lại **sản phẩm gì, ở đâu**, và buổi nghiệm thu diễn ra thế nào trước khi merge.

## Gói bàn giao theo từng bước

| Bước                             | Sản phẩm                                        | Vị trí                                             | Commit vào repo? | Ai tạo                      |
| -------------------------------- | ----------------------------------------------- | -------------------------------------------------- | ---------------- | --------------------------- |
| 2. Spec                          | Đặc tả + tiêu chí chấp nhận                     | `docs/specs/<type>/<name>.md`                      | Có               | Agent viết, người duyệt     |
| 3. Plan                          | Kế hoạch task + checkbox                        | `docs/plans/<yyyy-mm-dd>-<name>.md`                | Có               | Agent viết, người duyệt     |
| 3. Canvas                        | Bản review trực quan                            | `docs/artifacts/<name>.canvas.tsx`                 | Có               | Agent                       |
| 4. Code                          | Component/block/template, mock, route preview   | `src/...`, `mocks/<domain>/`                       | Có               | Agent                       |
| 4. Lịch sử                       | Commit nhỏ theo Conventional Commits            | Branch `feat/...`                                  | Có               | Agent                       |
| 4. Sổ theo dõi (Subagent-driven) | Task đã xong, quyết định tự đưa ra              | `.superpowers/sdd/<plan>/progress.md`              | Không            | Agent                       |
| 5. Unit test                     | `*.test.tsx`                                    | Cạnh code                                          | Có               | Agent                       |
| 5. E2E                           | `*.spec.ts` + snapshot                          | `../tests`                                           | Có               | Agent                       |
| 5. Evidence                      | Ảnh, video, trace, báo cáo                      | `../test-results`, `playwright-report/`, artifact CI | Không            | Agent / CI                  |
| 6. Tự review                     | Kết luận + danh sách vấn đề kèm `file:line`     | Chat / comment PR                                  | Không            | Agent                       |
| 6. Tóm tắt PR                    | Trang HTML 2 phút                               | `.internal/pr-summary/<branch>.html`               | Không            | Agent                       |
| 6. PR                            | Mục tiêu, thay đổi, evidence, checklist         | GitHub                                             | -                | Agent                       |
| 8. Biên bản nghiệm thu           | Bảng AC -> bằng chứng -> kết quả                | Comment trên PR                                    | -                | Người (agent soạn nháp)     |
| Merge                            | Catalog `done`, spec `Implemented`, plan `Done` | `../docs`                                            | Có               | Agent cập nhật, người merge |

File không commit (`../.internal`, `test-results/`, `.superpowers/`) chỉ có trên máy chạy agent. Nếu người nghiệm thu dùng máy khác, nhờ agent đính kèm ảnh vào PR và gửi file HTML tóm tắt qua kênh nội bộ.

## Quy trình nghiệm thu

```mermaid
flowchart TD
  Ready["PR mở, CI xanh, tự review sạch"] --> Draft["Agent soạn nháp biên bản: AC -> bằng chứng"]
  Draft --> Check["Người kiểm tra từng AC trên preview + evidence"]
  Check --> Result{"Tất cả AC đạt?"}
  Result -->|"Có"| Approve["Người approve, ghi biên bản lên PR"]
  Approve --> Done["Agent: catalog done, push; người merge"]
  Result -->|"Lỗi code"| Fix["Agent sửa trên cùng branch"]
  Fix --> Ready
  Result -->|"Spec thiếu/sai"| Spec["Sửa spec + plan, duyệt lại phần đổi"]
  Spec --> Fix
```

### 1. Nhờ agent soạn nháp biên bản

```
Soạn biên bản nghiệm thu cho PR hiện tại: lấy từng tiêu chí ở mục 7 của
docs/specs/templates/kanban.md, ghép với test/screenshot chứng minh, đánh dấu
tiêu chí nào chưa có bằng chứng.
```

### 2. Người kiểm tra và điền kết quả

Mẫu biên bản (dán làm comment trên PR):

```markdown
## Nghiệm thu: kanban

| #   | Tiêu chí chấp nhận (spec mục 7)                   | Bằng chứng                              | Kết quả                      |
| --- | ------------------------------------------------- | --------------------------------------- | ---------------------------- |
| 1   | Kéo thẻ giữa các cột bằng chuột                   | e2e `drag card between columns` + video | Đạt                          |
| 2   | Kéo thẻ bằng bàn phím, có thông báo screen reader | unit `keyboard move announces`          | Đạt                          |
| 3   | Trạng thái empty hiển thị hướng dẫn tạo cột       | screenshot `kanban-empty.png`           | Không đạt: thiếu nút tạo cột |

### Definition of Done (AGENTS.md mục 7)

- [ ] Spec và plan được duyệt trong docs/
- [ ] TypeScript strict, không `any` vô lý do
- [ ] Phần tương tác dùng Base UI, không Radix
- [ ] Route preview đủ default / loading / empty / error / disabled
- [ ] a11y: bàn phím, focus ring, label/aria
- [ ] Dark mode qua CSS variables
- [ ] Unit test cho logic, e2e + screenshot cho UI
- [ ] Đã cập nhật docs/catalog.md

**Hiệu năng**: bundle +__ KB so với main (nguồn: `npm run build`), thao tác chính không giật.
**Kết luận**: Đạt | Cần sửa
```

### 3. Xử lý kết quả

| Kết quả                       | Việc tiếp theo                                                                                           |
| ----------------------------- | -------------------------------------------------------------------------------------------------------- |
| Tất cả đạt                    | Approve PR, nhắn agent cập nhật catalog `done`, rồi merge ([05-ci-merge.md](05-ci-merge.md))             |
| Có mục không đạt do code      | Nhắn agent: "Sửa các mục không đạt trong biên bản nghiệm thu trên PR." Lặp lại nghiệm thu cho các mục đó |
| Phát hiện spec thiếu hoặc sai | Sửa spec mục 7 (người), nhờ agent cập nhật plan và làm tiếp. Thay đổi lớn thì tách PR mới                |

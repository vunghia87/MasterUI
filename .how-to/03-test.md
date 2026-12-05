# Bước 5: Unit test và e2e test (Playwright)

|             |                                                                                                                |
| ----------- | -------------------------------------------------------------------------------------------------------------- |
| Ai chủ trì  | Agent viết và chạy test; người đọc kết quả                                                                     |
| Skill       | `test-driven-development`, `base-evidence`, `webapp-testing`, `verification-before-completion` (agent tự chọn) |
| Input người | Không                                                                                                          |
| Đầu ra      | Test xanh, screenshot/video/trace làm evidence                                                                 |

## Hai lớp test

| Lớp  | Công cụ                          | Vị trí                              | Kiểm tra gì                                                         | Lệnh                                                 |
| ---- | -------------------------------- | ----------------------------------- | ------------------------------------------------------------------- | ---------------------------------------------------- |
| Unit | Vitest + Testing Library (jsdom) | Cạnh code: `src/**/<name>.test.tsx` | Logic, hook, render theo props, tương tác bàn phím đơn giản         | `npm run test`, chế độ theo dõi `npm run test:watch` |
| E2E  | Playwright (Chromium)            | `../tests`                            | Luồng chính trên route preview, từng trạng thái, screenshot so sánh | `npm run test:e2e`                                   |

Playwright tự bật `npm run dev` ở cổng 5173 (cấu hình `webServer` trong `../playwright.config.ts`), không cần mở dev server trước.

## Unit test: TDD

Agent viết test **trước** code cho từng task: viết test, chạy thấy fail, code tối thiểu cho pass, chạy lại, commit. Mỗi tiêu chí chấp nhận có logic nên có ít nhất một test.

**Người kiểm tra** (ở bước review): đọc tên các test (`describe`/`it`) và đối chiếu với mục 7 của spec. Thiếu tiêu chí nào thì yêu cầu bổ sung.

## E2E và evidence

Agent dùng skill `base-evidence`:

- Mỗi trạng thái quan trọng một test + một snapshot `toHaveScreenshot()`.
- Locator ưu tiên theo vai trò (`getByRole`, `getByLabel`), giúp kiểm tra a11y luôn.
- Chỉ cập nhật snapshot (`npx playwright test --update-snapshots`) khi giao diện **thay đổi có chủ đích**, và phải ghi rõ trong PR.

Kết quả nằm ở:

| Thư mục                 | Nội dung                                                | Commit?                       |
| ----------------------- | ------------------------------------------------------- | ----------------------------- |
| `../test-results`         | Video `.webm`, ảnh `.png`, trace `.zip` (khi test fail) | Không (gitignore)             |
| `playwright-report/`    | Báo cáo HTML, mở bằng `npx playwright show-report`      | Không, CI upload làm artifact |
| Snapshot cạnh file test | Ảnh chuẩn để so sánh                                    | Có                            |

Muốn có ảnh/video cả khi test xanh để đính kèm PR, nhắn agent: "Chụp evidence cho các trạng thái của kanban và đính kèm vào câu trả lời."

## Cổng verify trước khi mở PR

Agent phải chạy và dán kết quả thật (skill `verification-before-completion` cấm báo "xong" khi chưa chạy):

```bash
npm run typecheck && npm run lint && npm run test
npm run test:e2e
```

Ngoài ra hook `check-on-stop` tự chạy `typecheck` + `lint` mỗi khi agent kết thúc một lượt có sửa file TS/JS; lỗi thì agent bị yêu cầu sửa tiếp (tối đa 2 vòng).

## Test fail thì sao

Agent tự xử lý bằng `systematic-debugging`: tái hiện, tìm nguyên nhân gốc, rồi mới sửa. Bạn chỉ cần can thiệp khi agent báo không xác định được nguyên nhân hoặc nghi test bị flaky.

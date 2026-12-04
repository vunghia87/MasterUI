# Đánh giá bộ skill hiện tại

Thời điểm đánh giá: 2026-12-04, theo nội dung `.agents/skills/`, `AGENTS.md`, `docs/` và cấu hình repo lúc đó.

## Kết luận

Bộ skill **đủ cho phần vibe coding trên máy local**: brainstorm, spec, plan, giao việc cho agent, TDD, e2e/evidence, tự review, tóm tắt PR và mở PR. **Chưa khép kín được vòng cuối**: CI, merge có bảo vệ và nghiệm thu có kiểm soát, vì phần hạ tầng chưa dựng và còn thiếu một vài mảnh nhỏ ở skill/template.

## Độ phủ theo từng chặng

| Chặng           | Skill đang có                                                                                                                  | Mức độ              | Thiếu gì                                                                                                                     |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Brainstorm      | `brainstorming`                                                                                                                | Đủ                  | Mặc định lưu `docs/superpowers/` bằng tiếng Anh; đã ghi đè trong `AGENTS.md` nhưng agent đôi khi vẫn cần nhắc                |
| Spec            | `brainstorming` + `docs/specs/_template.md`                                                                                    | Đủ                  | Template chưa có mục Hiệu năng (ngân sách bundle, số bản ghi phải mượt)                                                      |
| Plan + canvas   | `writing-plans`, `base-plan-artifact`                                                                                          | Đủ, có xung đột nhẹ | `writing-plans` dùng header riêng, khác `docs/plans/_template.md` (Spec / Branch / Artifact / Trạng thái)                    |
| Giao việc       | `subagent-driven-development`, `executing-plans`, `dispatching-parallel-agents`, `using-git-worktrees`                         | Đủ                  | Script của Subagent-driven cần Git Bash; trên máy hiện tại `bash` trỏ tới WSL                                                |
| Code UI         | `masterui-new-component/block/template`, `masterui-mock-api`, `shadcn`, `migrate-radix-to-base`, `frontend-design`, `vercel-*` | Đủ về hướng dẫn     | Nền chưa có: `src/preview/registry.ts`, `src/lib/fetcher.ts`, `mocks/` (Phase 2 bước 5-7)                                    |
| Unit test       | `test-driven-development` + Vitest                                                                                             | Đủ                  | -                                                                                                                            |
| E2E + evidence  | `base-evidence`, `webapp-testing` + Playwright                                                                                 | Đủ một phần         | `playwright.config.ts` mới có Chromium desktop, chưa có mobile 375 và dark mode như Phase 4                                  |
| Verify          | `verification-before-completion`, hook `check-on-stop`                                                                         | Đủ                  | Hook chỉ chạy typecheck + lint (không chạy test, cố ý cho nhanh)                                                             |
| Tự review       | `base-pr-review`, `requesting-code-review`, Bugbot                                                                             | Đủ                  | `docs/review-checklist.md` chưa có dòng Hiệu năng                                                                            |
| Tóm tắt PR      | `base-summary-pr`, `diagram-design`                                                                                            | Đủ                  | File HTML chỉ có trên máy chạy agent                                                                                         |
| Mở PR           | `base-pr-flow`, `finishing-a-development-branch`                                                                               | Thiếu công cụ       | Máy chưa cài `gh`; chưa có `.github/pull_request_template.md`                                                                |
| CI              | `base-pr-flow` (theo dõi check)                                                                                                | **Thiếu**           | Chưa có `.github/workflows/`, chưa có branch protection (Phase 3 Draft)                                                      |
| Sửa theo review | `receiving-code-review`                                                                                                        | Đủ                  | -                                                                                                                            |
| Nghiệm thu      | Không có skill riêng                                                                                                           | **Thiếu**           | Chưa có bước tự động ghép tiêu chí chấp nhận với bằng chứng; hiện làm bằng prompt (xem [06-nghiem-thu.md](06-nghiem-thu.md)) |
| Trạng thái      | Quy ước trong `docs/`                                                                                                          | Đủ, thủ công        | Spec / plan / catalog / canvas đồng bộ bằng tay, chưa có script kiểm tra lệch                                                |

## Việc cần làm, theo thứ tự ưu tiên

| #   | Việc                                                                                                                                                 | Mức        | Ai làm                                           | Gợi ý                                                      |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | ------------------------------------------------ | ---------------------------------------------------------- |
| 1   | Hoàn tất Phase 2 bước 5-7: app preview, fetcher, mock, item mẫu                                                                                      | Cao        | Agent (theo plan có sẵn)                         | "Thực thi các bước còn lại của docs/plans/phase-2-init.md" |
| 2   | Cài và đăng nhập `gh`                                                                                                                                | Cao        | Người                                            | `winget install GitHub.cli`, `gh auth login`               |
| 3   | Làm Phase 3: `ci.yml`, `e2e.yml`, PR template, branch protection                                                                                     | Cao        | Agent viết workflow; người bật branch protection | Duyệt `docs/plans/phase-3-ci.md` rồi giao việc             |
| 4   | Làm Phase 4: thêm project mobile 375 + dark mode cho Playwright, quy ước snapshot                                                                    | Trung bình | Agent                                            | Duyệt `docs/plans/phase-4-playwright.md`                   |
| 5   | Thêm mục **Hiệu năng** vào `docs/specs/_template.md` và một dòng Hiệu năng vào `docs/review-checklist.md` (tham chiếu `vercel-react-best-practices`) | Trung bình | Agent, người duyệt                               | Giúp người review có tiêu chí đo được thay vì cảm nhận     |
| 6   | Thống nhất định dạng plan: giữ 4 dòng metadata của `_template.md` ở đầu, thân plan theo `writing-plans`; ghi quy ước vào `AGENTS.md`                 | Trung bình | Agent, người duyệt                               | Tránh mỗi plan một kiểu                                    |
| 7   | Thêm skill nội bộ `masterui-acceptance` (hoặc mở rộng `base-pr-review`) để xuất bảng AC -> bằng chứng -> trạng thái                                  | Trung bình | Agent (skill `writing-skills`), người duyệt      | Biến bước nghiệm thu thành lệnh một dòng                   |
| 8   | Đưa Git Bash lên trước WSL trong PATH                                                                                                                | Thấp       | Người                                            | Chỉ cần nếu dùng Subagent-driven                           |
| 9   | Script kiểm tra lệch trạng thái spec / plan / catalog                                                                                                | Thấp       | Agent                                            | Có thể gộp vào `npm run test:agents`                       |

## Rủi ro cần biết khi dùng bộ skill

- `using-superpowers` có chỉ dẫn mang tính ép buộc, đôi khi làm agent cứng nhắc (bắt brainstorm cho việc rất nhỏ). Việc nhỏ thì nói thẳng "làm luôn, không cần brainstorm".
- Skill ngoài không được sửa tay (lệch hash `skills-lock.json`); muốn đổi hành vi thì ghi vào `AGENTS.md`.
- Một số skill có script chạy local (`shadcn`, `webapp-testing`, `skill-creator`, `diagram-design`); review diff `skills-lock.json` mỗi khi `npx skills update`.

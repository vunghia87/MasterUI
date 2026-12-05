# Bước 6 và 8: Tự review, tóm tắt PR, mở PR, người review

## Bước 6: Agent tự review và mở PR

|             |                                                                                       |
| ----------- | ------------------------------------------------------------------------------------- |
| Ai chủ trì  | Agent                                                                                 |
| Skill       | `base-pr-review`, `base-summary-pr`, `base-pr-flow`, `finishing-a-development-branch` |
| Input người | **Có**: chọn cách kết thúc branch                                                     |
| Đầu ra      | PR trên GitHub + file HTML tóm tắt                                                    |

**Agent làm, theo thứ tự:**

1. **Tự review** (`base-pr-review`): chấm diff so với `main` theo checklist chung + [docs/review-checklist.md](../docs/review-checklist.md) (Base UI, không sửa `components/ui`, a11y, theming, đủ trạng thái, mock, evidence, docs). Có Bugbot thì chạy kèm. Sửa hết mục "Bắt buộc sửa".
2. **Tóm tắt trực quan** (`base-summary-pr`): sinh `.internal/pr-summary/<branch>.html` gồm TL;DR, sơ đồ tổng quan, luồng dữ liệu, impact có số đo, file map, rủi ro. File này không commit.
3. **Cập nhật trạng thái**: spec `Implemented`, plan `Done`, catalog `review`.
4. **Menu kết thúc branch** (`finishing-a-development-branch`): agent hỏi bạn chọn 1 trong 3:
   - 1. Merge về `main` ở local — **không dùng** trong dự án này (`main` chỉ nhận qua PR).
   - 2. Push và tạo Pull Request — **chọn cái này**.
   - 3. Giữ nguyên branch, xử lý sau.
5. **Mở PR** (`base-pr-flow`): `git push -u origin HEAD`, `gh pr create --base main` với body tiếng Việt: Mục tiêu, Thay đổi chính, Evidence, Checklist. Gửi bạn link PR.

**Người làm:** trả lời "2" ở menu. Muốn xem tóm tắt mà agent chưa chạy thì nhắn: "Chạy `base-summary-pr` cho branch hiện tại."

## Bước 8: Người review PR

Mở theo thứ tự này để tốn ít thời gian nhất:

1. **File tóm tắt HTML** (`.internal/pr-summary/<branch>.html`, mở bằng trình duyệt): nắm PR làm gì, rủi ro gì trong 2 phút.
2. **Kết quả `base-pr-review`** trong chat hoặc PR: còn mục "Nên sửa" nào bạn muốn sửa luôn không.
3. **Preview thật**: `npm run dev` (hoặc checkout branch: `gh pr checkout <số PR>`), mở route của item.
4. **Diff trên GitHub**: chỉ đọc kỹ phần public API, hook dữ liệu và những chỗ tóm tắt đánh dấu rủi ro.

### Checklist người review

**Đạt tiêu chí chấp nhận (AC)**

- [ ] Từng mục trong spec mục 7 có bằng chứng: test tên tương ứng, screenshot, hoặc bạn tự thao tác thấy đúng. Ghi kết quả vào bảng nghiệm thu, xem [06-nghiem-thu.md](06-nghiem-thu.md).
- [ ] Không làm thừa ngoài phạm vi spec.

**Giao diện và a11y**

- [ ] Đủ trạng thái default / loading / empty / error / disabled trên route preview.
- [ ] Dùng được hoàn toàn bằng bàn phím (Tab, Enter, Space, Esc, mũi tên), có focus ring.
- [ ] Dark mode hiển thị đúng; không có màu hardcode.
- [ ] Responsive ở 375 / 768 / 1280px (với block, template).

**Hiệu năng**

- [ ] Kích thước bundle: nhờ agent chạy `npm run build` và so với `main` (con số nằm trong mục Impact của file tóm tắt). Thư viện nặng (editor, kéo thả) phải được ghi trong spec.
- [ ] Không có render thừa rõ rệt: mở React DevTools Profiler, thao tác chính (gõ, kéo thả, lọc) không làm render lại toàn bộ danh sách.
- [ ] Danh sách dài cuộn mượt với dữ liệu mock nhiều bản ghi.
- [ ] Muốn agent rà riêng phần này: "Review hiệu năng branch này theo skill `vercel-react-best-practices`." Rà UX/a11y: "Review UI theo skill `web-design-guidelines`."

**Code**

- [ ] Không import `@radix-ui/*`, không sửa `src/components/ui/*`.
- [ ] Dữ liệu đi qua `src/lib/fetcher.ts`, không gọi `fetch` trực tiếp.
- [ ] Không có `any` không lý do.

### Gửi góp ý cho agent

- Comment trực tiếp trên PR, rồi nhắn agent: "Đọc comment trên PR #<số>, sửa, push lại và trả lời từng comment." Agent dùng skill `receiving-code-review`: kiểm tra từng góp ý có đúng kỹ thuật không trước khi sửa, góp ý nào không hợp lý sẽ phản hồi lại kèm lý do.
- Hoặc nhắn thẳng trong chat, liệt kê từng điểm.

Sau mỗi lượt sửa, agent chạy lại verify, CI chạy lại, bạn xem lại phần đã sửa. Đạt thì chuyển sang [05-ci-merge.md](05-ci-merge.md).

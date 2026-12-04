---
name: base-summary-pr
description: Dùng chung cho mọi dự án - tóm tắt trực quan một PR/branch thành một trang HTML tự chứa - trọng tâm của PR, sơ đồ tổng quan ngắn gọn, data flow, impact/cải thiện có bằng chứng, file map và rủi ro - với sơ đồ vẽ theo skill diagram-design. Dùng khi người dùng muốn xem PR ảo, giải thích PR, tóm tắt branch, recap thay đổi, hoặc cần ảnh tóm tắt đính kèm PR.
---

# Tóm tắt PR trực quan

Biến diff của một branch thành **một trang HTML đọc trong 2 phút**: màn hình đầu cho thấy câu trả lời ("PR này làm gì, có đáng merge không") bằng một câu và một hình; phần dưới là bằng chứng. Ý tưởng lấy từ [visual-explainer](https://github.com/nicobailon/visual-explainer) (`/diff-review`, `/project-recap`), sơ đồ vẽ bằng skill `diagram-design`.

Skill này **giải thích**, không chấm điểm. Kết luận merge lấy từ `base-pr-review` nếu đã chạy; nếu chưa thì ghi "Chưa review".

## Cấu hình theo dự án

Đọc mục **"Cấu hình skill base-\*"** trong `AGENTS.md`. Khoá dùng ở đây:

| Khoá | Mặc định |
|------|----------|
| `base-branch` | nhánh mặc định của remote, thường là `main` |
| `pr-language` | ngôn ngữ tài liệu của dự án |
| `pr-summary-dir` | `.pr-summary/` (nên gitignore) |
| `spec-dirs` | `docs/` |
| `verify` | script `typecheck`, `lint`, `test` trong `package.json` |
| `diagram-skin` | theo `diagram-design` (cổng §0 của skill đó) |

## Quy trình

### 1. Thu thập (trước khi vẽ)

Phạm vi mặc định là `HEAD` so với `base-branch`. Người dùng đưa branch, range hoặc số PR thì dùng cái đó (`gh pr diff <n>`).

```bash
git log --oneline <base>..HEAD
git diff <base>...HEAD --stat
git diff <base>...HEAD --numstat
git diff <base>...HEAD --name-status
git diff <base>...HEAD -- . ':(exclude)*lock*'
```

Đọc thêm: spec/plan/issue liên quan (trong `spec-dirs`), file thay đổi đầy đủ và code xung quanh, thay đổi API/type công khai, test, dependency/config, commit message.

**Đo, đừng đoán.** Số liệu impact phải đến từ lệnh thật: chạy `verify`, đếm test, đọc output build (kích thước bundle), so `package.json` trước/sau (`git show <base>:package.json`). Không đo được thì ghi "chưa đo", không bịa số. Mọi nhận định phải trích `file:line`, lệnh hoặc commit.

### 2. Chọn trọng tâm

Trả lời 3 câu, mỗi câu tối đa 1 dòng:

- **Vì sao**: vấn đề hoặc mục tiêu (từ spec/plan/commit, không suy diễn).
- **Làm gì**: thay đổi cốt lõi, gộp theo ý chứ không liệt kê file.
- **Kết quả**: người dùng/dev nhận được gì, kèm số đo nếu có.

Rồi viết **một câu TL;DR** đặt đầu trang. Nếu không viết được một câu, PR đang làm quá nhiều việc: ghi điều đó vào mục Rủi ro.

### 3. Vẽ sơ đồ bằng `diagram-design`

Đọc `.agents/skills/diagram-design/SKILL.md` và type reference tương ứng **trước khi vẽ**. Tuân thủ cổng style guide §0, complexity budget §7, connector rules §6 và accessible SVG contract §12 của skill đó. Tối đa **2 sơ đồ bắt buộc + 1 tuỳ chọn**:

| Mục | Khi nào | Visual type gợi ý |
|-----|---------|-------------------|
| **Sơ đồ tổng quan** (bắt buộc) | Luôn có. Cho thấy PR chạm vào phần nào của hệ thống | Đổi topology: **Architecture delta** (trước/sau). Thêm cấu trúc mới: **Architecture** hoặc **Layer stack**. Accent 1-2 node mà PR thay đổi |
| **Data flow** (bắt buộc nếu có luồng) | PR đổi luồng dữ liệu/runtime/request | **Data flow** hoặc **Sequence**. PR tooling/CI: vẽ luồng dev (lệnh -> công cụ -> output). PR chỉ sửa docs: bỏ mục này và ghi lý do |
| **Impact** (tuỳ chọn) | Có số đo trước/sau đáng so sánh | **Bar** / **Dumbbell** (trước -> sau). Ít số thì dùng bảng |

Quy tắc riêng cho tóm tắt PR:

- Mỗi sơ đồ ≤ 9 node, ≤ 12 mũi tên. Vượt thì tách tổng quan + chi tiết, hoặc cắt bớt.
- Node đặt theo **khái niệm** (ví dụ "Preview app", "Fetcher", "Mock JSON"), sublabel mono ghi đường dẫn (`src/lib/fetcher.ts`).
- Không vẽ sơ đồ khi một bảng 3 cột nói được điều tương tự.

### 4. Dựng trang

Copy `assets/pr-summary.html` (trong thư mục skill này) sang `<pr-summary-dir>/<branch-slug>.html`, thay toàn bộ placeholder `[...]`. Viết bằng `pr-language`; tên file, lệnh, code giữ nguyên.

Thứ tự mục (gộp, bỏ hoặc thêm khi nội dung cần):

1. **Header**: tên PR, `branch -> base`, số commit, `+a / -b`, số file, chip trạng thái (Sẵn sàng merge / Cần sửa / Chưa review / Nháp).
2. **TL;DR**: một câu + 3 dòng Vì sao / Làm gì / Kết quả.
3. **Sơ đồ tổng quan**.
4. **Data flow**.
5. **Impact & cải thiện**: bảng `Khía cạnh | Trước | Sau | Bằng chứng` (DX, test, bundle, a11y, bảo mật, hiệu năng... chỉ ghi khía cạnh thật sự thay đổi), kèm sơ đồ impact nếu có.
6. **Thay đổi theo nhóm**: nhóm file theo ý (ví dụ "Scaffold", "Test tooling", "Docs"), mỗi file có chip `A/M/D/R` và `+/-`. Lockfile và file sinh tự động gộp một dòng.
7. **Rủi ro & việc tiếp theo**: bảng có chip mức độ (cao/trung bình/thấp), việc còn lại của plan, câu hỏi mở cho reviewer.

### 5. Kiểm tra

- Có Python: từ thư mục `diagram-design`, chạy `python3 scripts/self_check.py --offline <file>` và `python3 scripts/verify_geometry.py <file>`, sửa theo thông báo đến khi sạch.
- Không có Python: chụp trang bằng Playwright rồi tự xem ảnh, tìm chữ bị cắt/chồng, mũi tên xuyên qua node, nhãn rời mũi tên:

  ```bash
  npx playwright screenshot --full-page --viewport-size=1280,900 "file:///<đường-dẫn-tuyệt-đối>.html" <scratch>/pr-summary.png
  ```

  Không chụp được thì ghi "chưa kiểm tra trực quan" trong câu trả lời.
- Rà lại: mọi số liệu có nguồn; không có thông tin ngoài diff/spec; không request mạng (font hệ thống, không CDN, không ảnh ngoài).

### 6. Bàn giao

- Gửi đường dẫn tuyệt đối tới file HTML và nhúng ảnh chụp vào câu trả lời (`![Tóm tắt PR](<đường-dẫn-png>)`).
- Đính kèm vào PR (khi người dùng yêu cầu, theo `base-pr-flow`): dùng ảnh PNG hoặc upload HTML làm artifact; không commit file tóm tắt vào repo trừ khi dự án yêu cầu.
- Kết thúc bằng một dòng: TL;DR + trạng thái.

## Chống "AI slop"

- Không liệt kê lại từng file trong TL;DR; TL;DR nói *ý nghĩa*, file map nói *chi tiết*.
- Không dùng tính từ rỗng ("mạnh mẽ", "tối ưu", "toàn diện") khi không có số đo đi kèm.
- Không bịa lý do thay đổi; thiếu bối cảnh thì ghi "commit/spec không nêu lý do".
- Không tô accent cho mọi thứ: accent chỉ cho 1-2 điểm PR thực sự thay đổi.

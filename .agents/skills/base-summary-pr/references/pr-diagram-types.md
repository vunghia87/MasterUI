# Chọn visual type `diagram-design` theo loại PR

Đọc **một** type reference tương ứng trong `.agents/skills/diagram-design/references/` trước khi vẽ. Áp dụng cổng §0, semantic-patterns §3 (khi hành vi quan trọng hơn layout), complexity budget §7 và connector rules §6 của skill `diagram-design`.

## Bước chọn nhanh

1. Phân loại PR từ diff + commit (một nhãn chính; nếu lẫn, ưu tiên phần chiếm diff lớn nhất).
2. Tra bảng dưới → **Sơ đồ tổng quan** (bắt buộc) và **Luồng / impact** (nếu có).
3. Mở file `type-*.md` được gợi ý; không đoán layout từ tên type.

## Bảng ánh xạ PR → type

| Loại PR (dấu hiệu trong diff) | Sơ đồ tổng quan (bắt buộc) | Luồng thứ hai (khi có) | Impact (tuỳ chọn) |
| --- | --- | --- | --- |
| **Tính năng UI / component / block** (`src/components`, `src/blocks`, preview route) | **Architecture delta** — topology preview + mock trước/sau | **Data flow** — mock JSON → fetcher → UI | **Bar** / **Dumbbell** nếu đo bundle hoặc số test |
| **Template / app đóng gói** (`src/templates/`) | **Architecture** hoặc **Layer stack** — lớp state, data, UI | **Process** hoặc **Data flow** | Bar nếu có số đo build |
| **Sửa bug / hành vi** | **Architecture delta** (nhỏ) hoặc **Flowchart** — nhánh lỗi vs đúng | **Sequence** — request/handler/state khi có tương tác async | Bỏ; dùng bảng bằng chứng test |
| **Refactor / tái cấu trúc** (đổi import, tách module, không đổi hành vi) | **Architecture delta** hoặc **Tree** / **Dependency graph** | **Data flow** chỉ khi luồng dữ liệu đổi | Không vẽ impact trừ khi đo được |
| **CI / hooks / agent / MCP / toolchain** (`.github`, `.agents`, `.cursor`, script verify) | **Process** hoặc **Layer stack** — dev → hook → output | **Flowchart** — nhánh pass/fail pipeline | **Timeline** hoặc **Git graph** nếu nhiều commit có thứ tự |
| **Docs / spec / plan** (`docs/`, không đổi runtime) | **Timeline** hoặc **Steps** — giai đoạn spec → plan → code | Bỏ data flow; ghi lý do trong HTML | Bỏ |
| **Mock API / fetcher** (`mocks/`, `src/lib/fetcher.ts`) | **Data flow** hoặc **Architecture delta** | **Sequence** — mock vs real switch | Bảng endpoint/mock thay chart |
| **Dependency / bảo mật** (`package.json`, auth) | **Layer stack** hoặc **Architecture** — ranh giới tin cậy | **Flowchart** nếu đổi luồng auth | **Bar** / waterfall dependency count (nếu đo) |
| **Chỉ test / e2e** | **Process** — lệnh verify → công cụ → artifact | **Flowchart** — case pass/fail | Bảng số test, không chart nếu không so trước/sau |

## Semantic pattern (ưu tiên khi khớp)

Trước khi chốt type, đọc `diagram-design/references/semantic-patterns.md`:

| PR “cảm giác như…” | Pattern → type gần nhất |
| --- | --- |
| Tooling / hook chặn lệnh nguy hiểm | **Secure paved road** → **Architecture** |
| Fan-in mock → một fetcher → nhiều preview | **Fan-in queue** → **Data flow** |
| Spec → plan → artifact → code | **Lifecycle phase map** → **State machine** hoặc **Steps** |
| CI matrix / song song verify | **Stage framework** → **Process** |

## Quy tắc gắn với tóm tắt PR

- Mỗi sơ đồ nhúng **inline SVG** trong file HTML tóm tắt (hoặc iframe tới `docs/artifacts/diagrams/*.html` chỉ khi file đã tồn tại trong repo; ưu tiên inline một trang).
- Tối đa 2 sơ đồ bắt buộc + 1 tuỳ chọn; ≤ 9 node, ≤ 12 mũi tên mỗi sơ đồ.
- Accent coral: 1–2 node PR thực sự chạm tới.
- Không sinh file `.png` snapshot để review; bàn giao = `.html` duy nhất.
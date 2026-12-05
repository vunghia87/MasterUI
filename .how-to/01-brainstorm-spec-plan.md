# Bước 1-3: Brainstorm -> Spec -> Plan

Mục tiêu của chặng này: biến một ý tưởng thành **spec** (làm gì, tiêu chí chấp nhận) và **plan** (làm thế nào, từng task có test), được người duyệt trước khi agent viết dòng code nào.

```mermaid
sequenceDiagram
  participant N as Người
  participant A as Agent
  N->>A: Mô tả yêu cầu
  A->>A: Đọc code, spec cũ, catalog
  A->>N: Hỏi 1 câu mỗi lượt
  N->>A: Trả lời
  A->>N: Đưa 2-3 hướng tiếp cận, đề xuất 1
  N->>A: Chọn hướng
  A->>N: Spec ở docs/specs/...
  N->>N: Sửa file, đổi Trạng thái: Approved
  N->>A: Duyệt spec
  A->>N: Plan ở docs/plans/... + canvas
  N->>N: Sửa plan, xem canvas
  N->>A: Duyệt plan + chọn cách thực thi
```

## Bước 1: Brainstorm

|             |                                 |
| ----------- | ------------------------------- |
| Ai chủ trì  | Agent hỏi, người trả lời        |
| Skill       | `brainstorming` (agent tự chọn) |
| Input người | **Có**                          |
| Đầu ra      | Hướng tiếp cận đã chọn          |

**Người làm:**

1. Mở chat mới trong Cursor (mỗi item một chat cho gọn ngữ cảnh).
2. Mô tả yêu cầu càng rõ "để làm gì, cho ai" càng tốt. Ví dụ:

   ```
   Tôi muốn tạo template kanban trong MasterUI: cột, thẻ, kéo thả bằng bàn phím và chuột,
   lọc theo nhãn. Dùng để nhúng vào trang quản lý task nội bộ. Brainstorm với tôi để ra spec.
   ```

3. Trả lời từng câu agent hỏi. Không biết thì nói "bạn đề xuất đi", agent sẽ đưa lựa chọn cụ thể kèm lý do.
4. Khi agent đưa 2-3 hướng tiếp cận, chọn một (hoặc yêu cầu kết hợp).

**Agent làm:** đọc code hiện có, `../docs/catalog.md`, spec liên quan; hỏi một câu mỗi lượt; có thể đề nghị mở "visual companion" (tab trình duyệt có mockup) khi cần xem bố cục.

## Bước 2: Spec

|             |                                                        |
| ----------- | ------------------------------------------------------ |
| Ai chủ trì  | Agent viết, người sửa và duyệt                         |
| Skill       | `brainstorming` (phần viết design doc)                 |
| Input người | **Có**: Cổng 1                                         |
| Đầu ra      | `docs/specs/<components\|blocks\|templates>/<name>.md` |

**Agent làm:** viết spec theo `../docs/specs/_template.md` bằng tiếng Việt. Với item lớn, agent nhờ một subagent đọc thử spec ("builder check") và có thể quay lại hỏi bạn thêm **một lượt**.

**Người làm (Cổng 1):**

1. Mở file spec, sửa trực tiếp những chỗ chưa đúng. Tập trung vào:
   - **Mục 2 Phạm vi**: cái gì không làm.
   - **Mục 3 Public API**: props có hợp với dự án sẽ dùng không.
   - **Mục 4 Trạng thái**: đủ default / loading / empty / error / disabled.
   - **Mục 7 Tiêu chí chấp nhận**: đây là thứ dùng để nghiệm thu ở cuối, viết sao cho kiểm tra được (ví dụ "Kéo thẻ bằng phím Space + mũi tên, có thông báo cho screen reader").
   - **Mục 8 Câu hỏi mở**: trả lời hoặc xoá.
2. Đổi dòng `Trạng thái: Draft` thành `Trạng thái: Approved`.
3. Nhắn: "Spec ổn, tôi đã sửa mục 7 và đổi sang Approved. Viết plan."

> Sửa file xong luôn nói cho agent biết đã sửa gì. Agent không tự phát hiện thay đổi của bạn giữa các lượt nếu bạn không nhắc.

## Bước 3: Plan + canvas

|             |                                                                         |
| ----------- | ----------------------------------------------------------------------- |
| Ai chủ trì  | Agent viết, người sửa và duyệt                                          |
| Skill       | `writing-plans`, `base-plan-artifact` (agent tự chọn)                   |
| Input người | **Có**: Cổng 2                                                          |
| Đầu ra      | `docs/plans/<yyyy-mm-dd>-<name>.md`, `docs/artifacts/<name>.canvas.tsx` |

**Agent làm:**

- Viết plan chia thành task nhỏ, mỗi task có file sẽ tạo/sửa, test chứng minh, lệnh verify và commit.
- Dựng Cursor Canvas (tóm tắt, tiến độ, sơ đồ, wireframe, rủi ro/câu hỏi mở), chạy `publish-canvas.mjs`, gửi link để bạn mở cạnh khung chat.
- Hỏi bạn duyệt plan và chọn cách thực thi.

**Người làm (Cổng 2):**

1. Mở canvas để nắm nhanh, mở file plan để sửa chi tiết.
2. Kiểm tra: mỗi tiêu chí chấp nhận trong spec có task tương ứng; thứ tự task hợp lý; không có task "TBD".
3. Đổi `Trạng thái: Draft` thành `Approved`.
4. Chọn cách thực thi:

   | Cách                | Khi nào chọn                                                                                                                                                      |
   | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | **Subagent-driven** | Item lớn (template), nhiều task độc lập. Mỗi task một subagent mới + reviewer riêng. Kỹ hơn, tốn hơn. Trên Windows cần Git Bash (xem [00-setup.md](00-setup.md)). |
   | **Native**          | Item nhỏ (component, block). Agent tự làm tuần tự, review cả branch một lần ở cuối. Nhanh, rẻ.                                                                    |

5. Nhắn: "Plan ổn, đã Approved. Thực thi theo Native."

## Trạng thái và checklist: ai cập nhật gì

| Nơi                                  | Giá trị                               | Ai đổi                     | Khi nào                        |
| ------------------------------------ | ------------------------------------- | -------------------------- | ------------------------------ |
| Spec, dòng `Trạng thái`              | `Draft` -> `Approved`                 | Người                      | Cổng 1                         |
|                                      | `Approved` -> `Implemented`           | Agent                      | Khi mở PR                      |
| Plan, dòng `Trạng thái`              | `Draft` -> `Approved`                 | Người                      | Cổng 2                         |
|                                      | `Approved` -> `In progress` -> `Done` | Agent                      | Bắt đầu code / mở PR           |
| Plan, checkbox `- [ ]` từng bước     | `- [x]`                               | Agent                      | Sau khi task xong và test xanh |
| `../docs/catalog.md`                    | `planned` -> `spec`                   | Agent                      | Khi spec được tạo              |
|                                      | `spec` -> `wip` -> `review`           | Agent                      | Bắt đầu code / mở PR           |
|                                      | `review` -> `done`                    | Agent, sau khi người duyệt | Commit cuối trước khi merge    |
| Canvas `docs/artifacts/*.canvas.tsx` | Đồng bộ với plan                      | Agent                      | Mỗi khi plan đổi               |

Tiến độ thực tế luôn xem ở **checkbox trong plan** và `git log`. Với Subagent-driven có thêm sổ theo dõi tại `.superpowers/sdd/<plan>/progress.md` (không commit).

## Sửa spec/plan sau khi đã duyệt

1. Sửa file.
2. Nhắn agent: "Tôi đã đổi mục X trong spec, cập nhật plan, canvas và các task bị ảnh hưởng."
3. Nếu đang code dở, agent sẽ cập nhật plan rồi làm tiếp; các thay đổi lớn nên duyệt lại plan.

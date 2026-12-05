# Bước 0: Chuẩn bị máy (làm một lần)

**Ai làm**: người. Agent có thể chạy giúp các lệnh `npm`/`npx`, nhưng phần đăng nhập và bật cấu hình trong Cursor/GitHub phải do người làm.

## Checklist

- [ ] Clone repo, mở bằng Cursor desktop (Canvas chỉ hiển thị trong app desktop).
- [ ] `npm install`
- [ ] `npx skills install` (khôi phục skill ngoài theo `../skills-lock.json`)
- [ ] `npm run test:agents` xanh (kiểm tra hook, frontmatter skill, cấu hình MCP)
- [ ] `npx playwright install chromium` (lần đầu chạy e2e)
- [ ] Cài GitHub CLI: `winget install GitHub.cli`, mở terminal mới, chạy `gh auth login` và chọn GitHub.com + HTTPS
- [ ] Cursor Settings > MCP: bật `shadcn`, `context7`, `playwright` (không có lỗi đỏ). Sửa `../.cursor/mcp.json` xong thì chạy **Developer: Reload Window**
- [ ] (Tuỳ chọn) Bật Bugbot cho repo trong dashboard Cursor để có review tự động trên PR
- [ ] (Nếu dùng cách thực thi Subagent-driven trên Windows) đảm bảo lệnh `bash` trỏ tới Git Bash, xem mục dưới

## Kiểm tra nhanh

```bash
node --version          # Vite 8 cần Node 20.19+ hoặc 22+
gh auth status          # đã đăng nhập
npm run typecheck && npm run lint && npm run test
npm run dev             # mở http://localhost:5173
```

## Lưu ý Windows: `bash` cho skill subagent-driven

Skill `subagent-driven-development` chạy script bằng `bash`. Trên Windows, `bash` mặc định có thể là WSL (`C:\Windows\System32\bash.exe`), không thấy `git`/`node` của Windows. Hai cách xử lý:

- Đưa `C:\Program Files\Git\bin` lên trước `System32` trong biến PATH (để `bash` là Git Bash), hoặc
- Ở Cổng 2 chọn cách thực thi **Native** (agent tự làm tuần tự, không cần script bash).

## Việc người làm trên GitHub (một lần, sau khi có CI)

Sau khi `../.github/workflows` đã lên `main` và chạy ít nhất một lần (để GitHub biết tên check), vào **Settings > Branches** của repo, thêm rule cho `main`:

- Bắt buộc PR, ít nhất 1 approval, branch phải cập nhật với `main`.
- Bắt buộc các check `ci`, `commitlint`, `e2e` xanh.
- Cấm force push và xoá branch.

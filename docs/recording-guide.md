# Hướng dẫn quay video seminar

Mục tiêu: quay 1 video demo liền mạch 8–12 phút, giống bố cục bài seminar mẫu.

> 📜 **Lời thoại chi tiết từng cảnh** (đọc theo khi quay): [demo-script.md](demo-script.md)

## 1. Chuẩn bị

- **Phần mềm quay màn hình** (miễn phí):
  - **OBS Studio** (https://obsproject.com) — mạnh, quay + lồng webcam.
  - Hoặc nhanh gọn: **Windows + G** (Xbox Game Bar) → nút Record.
- Độ phân giải **1920×1080**, 30 fps.
- Dùng **micro** rời hoặc tai nghe có mic cho tiếng rõ.
- Tắt thông báo (Windows Focus Assist / Do Not Disturb) để không hiện popup.
- Phóng to chữ terminal/trình duyệt (Ctrl + +) cho dễ nhìn.

## 2. Chạy thử trước khi quay (rất quan trọng)

```bash
npm install
npx playwright install --with-deps chromium
npm run test:headed      # xem trình duyệt tự chạy
npm run report           # mở report
```

Đảm bảo **tất cả test pass** rồi mới quay. Nếu mạng chậm, chạy trước 1 lần cho "nóng máy".

## 3. Thứ tự quay (storyboard)

| Phút | Màn hình | Nói gì |
|---|---|---|
| 0:00–1:00 | Slide mở đầu | Giới thiệu nhóm, đề tài, mục tiêu |
| 1:00–2:30 | Slide khái niệm + quy trình | Manual vs Automation, sơ đồ quy trình |
| 2:30–4:00 | Jira (trình duyệt) | Epic → User Story → test case ATS7/ATS8/ATS15 |
| 4:00–5:00 | GitHub (repo) | Cấu trúc code, Page Object Model, mỗi test gắn key |
| 5:00–7:30 | Terminal | Chạy `npm run test:headed`, cho xem trình duyệt tự login → add to cart → checkout |
| 7:30–9:00 | GitHub Actions | Mở tab Actions, chỉ job CI màu xanh |
| 9:00–10:30 | Report | `npm run report`, chỉ screenshot + pass/fail |
| 10:30–11:30 | Slide kết luận | Lợi ích, hạn chế, cảm ơn |

## 4. Mẹo quay demo chạy test mượt

- Dùng `npm run test:headed` để khán giả **thấy** trình duyệt thao tác (nếu headless sẽ không thấy gì).
- Nếu muốn chậm lại cho dễ nhìn, thêm tạm vào `playwright.config.js` trong `use`:
  ```js
  launchOptions: { slowMo: 500 }, // chậm 500ms mỗi thao tác — NHỚ XÓA sau khi quay
  ```
- Chạy từng file cho gọn: `npm run test:checkout` để quay riêng luồng thanh toán.

## 5. Sau khi quay

- Cắt ghép bằng **Clipchamp** (có sẵn trên Windows 11) hoặc CapCut.
- Xuất **MP4 1080p**.
- Đặt tên: `Seminar_Automation_Testing.mp4`.
- Upload lên Google Drive, bật chia sẻ "Bất kỳ ai có link được xem" nếu cần nộp.

## 6. Checklist trước khi nộp

- [ ] Video có tiếng rõ, không popup lạ.
- [ ] Đã quay đủ: khái niệm, Jira, code, chạy test, CI, report.
- [ ] Test trong video đều **pass**.
- [ ] Đã xóa `slowMo` khỏi config (nếu thêm).
- [ ] Link Drive mở được ở chế độ ẩn danh (incognito) để chắc chắn người chấm xem được.

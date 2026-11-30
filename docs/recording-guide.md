# Hướng dẫn quay video seminar

Mục tiêu: một video demo liền mạch, phần trình bày **tối đa 10 phút**, phần demo tính riêng (tối đa 10 phút nữa).

> 📜 **Lời thoại chi tiết từng cảnh**: [demo-script.md](demo-script.md) — mở file đó ra đọc theo khi quay.

## 1. Chuẩn bị phần mềm

- **Quay màn hình** (miễn phí):
  - **OBS Studio** — https://obsproject.com (mạnh, quay màn hình + lồng webcam).
  - Hoặc nhanh gọn: **Windows + G** (Xbox Game Bar) → bấm Record.
- Đặt **1920×1080**, 30 fps.
- Dùng **micro rời hoặc tai nghe có mic** cho tiếng rõ.
- **Tắt thông báo**: Settings → System → Notifications (hoặc bật Focus Assist) để không hiện popup giữa video.
- Phóng to chữ terminal và trình duyệt (**Ctrl + +**) cho người xem dễ đọc.

## 2. Chạy thử TRƯỚC khi quay (bắt buộc)

```bash
cd C:\seminar-automation
npm install
npm run install:browsers
npm test
```

Phải thấy **5 passed** mới quay. Nếu mạng chậm, chạy trước một lần cho "nóng máy" (lần sau nhanh hơn nhiều).

Mở app để tập thao tác:

```bash
npm run dev
```
→ http://localhost:3000 — đăng nhập **demo** / **demo123**.

## 3. Mở sẵn 5 cửa sổ

| # | Cửa sổ | Địa chỉ |
|---|---|---|
| 1 | Slide | file PowerPoint của bạn |
| 2 | Jira board | https://quantrungthanh73.atlassian.net/jira/software/projects/SEM/boards |
| 3 | GitHub repo | https://github.com/qtt-it/seminar-automation |
| 4 | Terminal | `C:\seminar-automation` |
| 5 | Trang bằng chứng | https://qtt-it.github.io/seminar-automation/ |

## 4. Thứ tự quay (storyboard)

| Phút | Màn hình | Nội dung |
|---|---|---|
| 0:00–1:00 | Slide | Giới thiệu nhóm, đề tài, bài báo nguồn |
| 1:00–2:15 | Slide | Thủ công vs tự động; kiểm thử tĩnh vs động |
| 2:15–3:15 | Slide | Khảo sát công cụ: Selenium → Cypress → Playwright |
| 3:15–4:30 | Jira | Epic → 4 Story → test case ATS7/ATS8/ATS9/ATS12/ATS15 |
| 4:30–5:30 | Browser + terminal | Giới thiệu app tự xây (Next.js), đi thử luồng mua hàng |
| 5:30–7:30 | Terminal | **Chạy test tự động**, cho xem trình duyệt tự thao tác |
| 7:30–8:30 | GitHub Actions | Lần chạy CI màu xanh + artifacts |
| 8:30–9:30 | Trang bằng chứng | Gallery ảnh **ô đỏ** + báo cáo Playwright |
| 9:30–10:00 | Slide | Kết luận, ưu/nhược điểm, cảm ơn |

## 5. Mẹo quay cảnh chạy test cho đẹp

- Dùng lệnh này để **hiện trình duyệt** (nếu để mặc định sẽ chạy ẩn, không thấy gì):
  ```bash
  npx playwright test --headed
  ```
- Muốn **chậm lại cho dễ nhìn**, thêm tạm vào `playwright.config.ts` trong phần `use`:
  ```ts
  launchOptions: { slowMo: 500 },   // chậm 500ms mỗi thao tác — NHỚ XOÁ sau khi quay
  ```
- Muốn quay riêng một luồng cho gọn:
  ```bash
  npx playwright test tests/checkout.spec.ts --headed
  ```
- Xem báo cáo HTML sau khi chạy:
  ```bash
  npm run report
  ```

## 6. Sau khi quay

- Cắt ghép bằng **Clipchamp** (có sẵn Windows 11) hoặc CapCut.
- Xuất **MP4 1080p**.
- Đặt tên theo quy định của môn, ví dụ `Seminar_KiemThuTuDong_<MSSV>.mp4`.
- Nộp lên **mLearning** cùng báo cáo PDF và PowerPoint, **chậm nhất 23:59 ngày học tuần 13**.

## 7. Checklist trước khi nộp

- [ ] Video có tiếng rõ, không popup lạ chen vào.
- [ ] Đã quay đủ 9 cảnh trong bảng storyboard.
- [ ] Test trong video **đạt hết** (5/5).
- [ ] Đã xoá `slowMo` khỏi config (nếu có thêm).
- [ ] Đã điền thông tin nhóm (MSSV, họ tên, email, SĐT) vào báo cáo.
- [ ] Link GitHub và link trang bằng chứng mở được ở chế độ ẩn danh (incognito).

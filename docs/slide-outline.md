# Dàn ý slide + kịch bản thuyết trình seminar

Thời lượng gợi ý: **8–12 phút**. Mỗi mục là 1–2 slide.

## Slide 1 — Mở đầu
- Tên đề tài: **Kiểm thử web tự động và các công cụ** (Web based Automation Testing and Tools).
- Bài báo nguồn: **Sharma & Angmo (2014)**, IJCSIT Vol. 5(1), 908–912.
- Thành viên nhóm, mã số sinh viên.
- Mục tiêu: hiểu kiểm thử web tự động + khảo sát công cụ, minh họa bằng demo Playwright (quản lý yêu cầu → viết test → CI → report).

## Slide 2 — Nội dung trình bày (mục lục)
1. Khái niệm Manual test vs Automation test.
2. Tech stack: Jira, GitHub, Playwright, GitHub Actions.
3. Demo quản lý test trên Jira.
4. Demo chạy automation test.
5. Xem report & screenshot.

## Slide 3 — Khái niệm
- **Manual test**: thực hiện thủ công trên giao diện. Linh hoạt, dễ bắt đầu — nhưng tốn thời gian, dễ sai, khó lặp lại.
- **Automation test**: viết script chạy lại nhiều lần, chạy trên CI, sinh report cho mỗi lần chạy.
- Khi nào dùng automation: test lặp lại nhiều (regression), luồng quan trọng (login, checkout).

## Slide 4 — Quy trình nhóm áp dụng
```
Yêu cầu → User Story (Jira) → Test case → Automation test (Playwright)
   → Push code (GitHub) → CI chạy (GitHub Actions) → Report + Screenshot
```

## Slide 5 — Tech stack & bức tranh công cụ
- **Thế hệ công cụ:** Selenium (2014, bài báo) → Cypress → **Playwright** (nay). Cùng ý tưởng điều khiển trình duyệt bằng code, công cụ mới tích hợp sẵn báo cáo & bằng chứng.
- **Jira Cloud**: quản lý Epic / User Story / Test case, priority, status.
- **GitHub**: quản lý source code automation, mỗi test case gắn 1 key (ATS7, ATS8, ATS15...).
- **Playwright**: framework test web — mở trang, nhập dữ liệu, click, verify URL/message, chụp screenshot, sinh HTML report, chạy headless.
- **GitHub Actions**: CI — tự chạy test khi push / pull request.

## Slide 6 — Phạm vi demo
- Ứng dụng kiểm thử: **trang bán hàng mini do nhóm tự xây** bằng Next.js (frontend + API routes).
- Luồng test: login → xem sản phẩm → add to cart → checkout.

## Slide 7 — Demo Jira (nói khi chuyển màn hình)
> "Em mở Jira. Đây là Epic **Automation Testing Seminar**. Dưới là 4 User Story: Login, Products, Add to cart, Checkout. Mỗi story có các test case dạng sub-task như ATS7, ATS8, ATS15 — kèm test step, priority, status."

## Slide 8 — Demo code & chạy test (kịch bản)
> "Đây là source code trên GitHub. Ứng dụng viết bằng Next.js, phần kiểm thử dùng Playwright. Giờ em chạy lệnh `npm test`..."
- Chạy `npx playwright test --headed` để khán giả thấy trình duyệt tự thao tác.
- Chỉ ra test **ATS15 checkout** chạy full flow từ đăng nhập đến đặt hàng thành công.

## Slide 9 — Demo CI (GitHub Actions)
> "Khi em push code lên GitHub, GitHub Actions tự động chạy lại toàn bộ test trên cloud, không cần cài gì trên máy chủ."
- Mở tab **Actions** trên GitHub, chỉ job xanh (pass).

## Slide 10 — Report & Evidence (trang công khai)
- Chạy `npm run report`, mở HTML report.
- Chỉ screenshot từng bước, số test pass/fail, thời gian chạy.
- Trên CI: report được lưu thành **artifact** để tải về.

## Slide 11 — Kết luận
- Automation giúp: chạy nhanh, lặp lại, phát hiện lỗi sớm, có bằng chứng (report).
- Hạn chế: chi phí viết ban đầu, cần bảo trì khi UI đổi.
- Q&A.

## Slide 12 — Tài liệu tham khảo
- [1] Sharma, M. & Angmo, R. (2014). *Web based Automation Testing and Tools*. IJCSIT, 5(1), 908–912.
- [2] Angmo, R. & Sharma, M. (2014). *Selenium Tool: A Web based Automation Testing Framework*. IJETCAS.
- [3] Bruns, A. et al. (2009). *Web Application Tests with Selenium*. IEEE Software, 26(5), 88–91.
- [4] Selenium Docs — selenium.dev · [5] Playwright Docs — playwright.dev

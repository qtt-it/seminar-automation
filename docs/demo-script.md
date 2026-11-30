# Lời thoại quay video seminar (đọc theo từng cảnh)

Tổng thời lượng mục tiêu: **~10–12 phút**. Bạn cứ đọc tự nhiên, không cần thuộc lòng — đây là kịch bản gợi ý. Phần **[THAO TÁC]** là việc cần làm trên màn hình, phần in thường là lời nói.

> Mẹo: mở sẵn 4 tab/cửa sổ trước khi quay — (1) Slide, (2) Jira board SEM, (3) GitHub repo, (4) Terminal ở thư mục `C:\seminar-automation`. Chạy thử `npm test` một lần cho "nóng máy" trước khi quay.

---

## Cảnh 1 — Mở đầu (0:00 – 1:00)
**[THAO TÁC: mở slide tiêu đề]**

"Xin chào thầy/cô và các bạn. Em tên là Quân Trung Thành. Hôm nay em trình bày đề tài seminar **Kiểm thử web tự động và các công cụ**, dựa trên bài báo của **Sharma và Angmo năm 2014** — *Web based Automation Testing and Tools*.

Mục tiêu của bài là tìm hiểu **kiểm thử web tự động**: vai trò của nó trong bảo đảm chất lượng, các công cụ tiêu biểu, và minh họa bằng một **quy trình hoàn chỉnh** — từ quản lý yêu cầu, viết test tự động, chạy CI, cho đến sinh báo cáo.

Nội dung gồm: khái niệm, khảo sát công cụ, quản lý test trên Jira, demo chạy test tự động, và xem báo cáo."

---

## Cảnh 2 — Khái niệm & quy trình (1:00 – 2:30)
**[THAO TÁC: chuyển slide khái niệm]**

"Đầu tiên là khái niệm. **Manual test** là kiểm thử thủ công: mình tự thao tác trên giao diện, ví dụ tự gõ tài khoản mật khẩu rồi bấm đăng nhập và kiểm tra kết quả. Cách này linh hoạt, dễ bắt đầu, nhưng khi số lượng test case tăng lên thì rất tốn thời gian, dễ sai sót và khó lặp lại.

**Automation test** là tự động hóa các bước đó bằng script. Một test case viết một lần có thể chạy đi chạy lại nhiều lần, chạy trên CI, và sinh báo cáo cho mỗi lần chạy.

**[THAO TÁC: chuyển slide sơ đồ quy trình]**

Quy trình em áp dụng: từ **yêu cầu** chuyển thành **User Story** trên Jira, viết **test case**, rồi hiện thực bằng **automation test** với Playwright. Code đẩy lên **GitHub**, **GitHub Actions** tự chạy test và sinh **report**."

---

## Cảnh 3 — Demo Jira (2:30 – 4:00)
**[THAO TÁC: chuyển sang tab Jira, mở board project SEM]**

"Đây là công cụ **Jira** — dùng để quản lý yêu cầu và test case. Em tạo một project tên **seminar-testing**.

**[THAO TÁC: chỉ vào Epic]** Trên cùng là một **Epic**: *Automation Testing Seminar*.

**[THAO TÁC: chỉ các Story]** Dưới Epic là 4 **User Story** tương ứng 4 chức năng: Đăng nhập, Xem sản phẩm, Thêm vào giỏ, và Thanh toán.

**[THAO TÁC: mở 1 Story, chỉ các sub-task]** Trong mỗi Story là các **test case** dạng sub-task. Ví dụ Story Đăng nhập có **ATS7** đăng nhập thành công, **ATS8** đăng nhập thất bại. Mỗi test case có mô tả các bước và kết quả mong đợi. Cách chia này giúp test bám theo từng chức năng, dễ quản lý và truy vết."

---

## Cảnh 4 — Demo code trên GitHub (4:00 – 5:00)
**[THAO TÁC: chuyển sang tab GitHub repo seminar-automation]**

"Đây là source code trên **GitHub**. Em dùng **Playwright** với Node.js.

**[THAO TÁC: mở thư mục pages/]** Em tổ chức theo mô hình **Page Object Model** — mỗi trang web là một file, gom toàn bộ thao tác của trang đó lại, giúp code dễ đọc và dễ bảo trì.

**[THAO TÁC: mở thư mục tests/]** Còn đây là các file test, đặt tên theo đúng key trên Jira: `login`, `products`, `cart`, `checkout`. Nhờ vậy code và yêu cầu trên Jira khớp nhau một-một."

---

## Cảnh 5 — Chạy test tự động (5:00 – 7:30) ⭐ phần quan trọng nhất
**[THAO TÁC: chuyển sang Terminal ở C:\seminar-automation]**

"Bây giờ em chạy toàn bộ test chỉ bằng một câu lệnh.

**[THAO TÁC: gõ `npm run test:headed` và Enter]**

Em để chế độ hiện trình duyệt để mọi người thấy rõ. Playwright đang tự động: mở trang saucedemo, tự điền tài khoản, bấm đăng nhập, thêm sản phẩm vào giỏ, rồi đi tới bước thanh toán và hoàn tất đơn hàng — tất cả không cần em chạm tay.

**[THAO TÁC: chờ test chạy xong, chỉ vào dòng kết quả]**

Và đây: **6 test case đều pass**. Toàn bộ chạy xong chỉ trong hơn 10 giây — nếu làm thủ công sẽ mất nhiều phút cho mỗi lần."

> Nếu muốn chạy riêng cho gọn: `npm run test:checkout` để quay riêng luồng thanh toán.

---

## Cảnh 6 — CI với GitHub Actions (7:30 – 9:00)
**[THAO TÁC: mở tab Actions trên GitHub]**

"Phần tiếp theo là **CI/CD**. Em cấu hình **GitHub Actions**: mỗi khi đẩy code hoặc tạo pull request, hệ thống tự động chạy lại toàn bộ test trên máy chủ đám mây, không cần cài gì thêm.

**[THAO TÁC: chỉ vào một lần chạy màu xanh]** Đây là một lần chạy thành công — dấu tích xanh nghĩa là tất cả test đều đạt."

> ⚠️ Nếu chưa bật được GitHub Actions (thiếu quyền workflow), bạn có thể **thay cảnh này** bằng cách mở file `.github/workflows/playwright.yml` và giải thích: "Đây là file cấu hình CI; khi bật, mỗi lần push code test sẽ tự chạy trên GitHub." Vẫn đủ ý cho seminar.

---

## Cảnh 7 — Báo cáo & bằng chứng (9:00 – 10:30)
**[THAO TÁC: gõ `npm run report` và Enter]**

"Sau khi chạy, Playwright sinh ra một **báo cáo HTML**.

**[THAO TÁC: báo cáo mở trên trình duyệt, chỉ vào danh sách test]** Ở đây thấy rõ từng test pass hay fail, thời gian chạy.

**[THAO TÁC: bấm vào 1 test, chỉ phần screenshot]** Mỗi test đều có **ảnh chụp màn hình** làm bằng chứng. Nếu test fail, báo cáo còn lưu cả video và trace để debug. Trên CI, báo cáo này được lưu lại để tải về."

---

## Cảnh 8 — Kết luận (10:30 – 11:30)
**[THAO TÁC: chuyển slide kết luận]**

"Tóm lại, automation test giúp: chạy nhanh, lặp lại được, phát hiện lỗi sớm, và luôn có bằng chứng bằng báo cáo. Hạn chế là tốn công viết ban đầu và phải bảo trì khi giao diện thay đổi.

Qua bài này, nhóm em đã xây dựng được một quy trình hoàn chỉnh: Jira quản lý yêu cầu, Playwright viết test, GitHub quản lý code, GitHub Actions chạy CI, và báo cáo HTML làm bằng chứng.

Em xin cảm ơn thầy/cô và các bạn đã lắng nghe. Em sẵn sàng trả lời câu hỏi."

---

## Checklist ngay trước khi bấm Record
- [ ] Đã chạy `npm test` một lần, 6/6 pass.
- [ ] Mở sẵn 4 cửa sổ: Slide, Jira SEM, GitHub, Terminal.
- [ ] Tắt thông báo Windows (Focus Assist).
- [ ] Phóng to chữ terminal (Ctrl + +).
- [ ] Mic rõ, thử ghi 10 giây nghe lại trước.

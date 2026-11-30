# Lời thoại quay video seminar (đọc theo từng cảnh)

Đề tài: **Kiểm thử web tự động và các công cụ** — bài báo Sharma & Angmo (2014).
Thời lượng mục tiêu: **~10 phút trình bày** (demo tính riêng, tối đa 10 phút nữa).

Phần **[THAO TÁC]** là việc làm trên màn hình, phần in thường là lời nói. Cứ đọc tự nhiên, không cần thuộc.

> Mở sẵn 5 cửa sổ trước khi quay:
> 1. Slide
> 2. Jira board SEM — https://quantrungthanh73.atlassian.net/jira/software/projects/SEM/boards
> 3. GitHub repo — https://github.com/qtt-it/seminar-automation
> 4. Terminal ở `C:\seminar-automation`
> 5. Trang evidence — https://qtt-it.github.io/seminar-automation/

---

## Cảnh 1 — Mở đầu (0:00 – 1:00)
**[THAO TÁC: slide tiêu đề]**

"Xin chào thầy/cô và các bạn. Em tên là Quân Trung Thành. Hôm nay em trình bày đề tài **Kiểm thử web tự động và các công cụ**, dựa trên bài báo của **Sharma và Angmo năm 2014** — *Web based Automation Testing and Tools*.

Bài báo khảo sát vai trò của kiểm thử tự động trong bảo đảm chất lượng phần mềm và các công cụ kiểm thử web. Để minh họa, nhóm em **tự xây một ứng dụng web nhỏ** rồi viết kiểm thử tự động cho chính nó, có sinh bằng chứng và chạy trên CI."

---

## Cảnh 2 — Khái niệm (1:00 – 2:15)
**[THAO TÁC: slide khái niệm]**

"Trước hết là khái niệm. **Kiểm thử thủ công** là mình tự thao tác trên giao diện: tự gõ tài khoản, bấm đăng nhập, mắt nhìn kết quả. Cách này linh hoạt, dễ bắt đầu — nhưng khi số test case tăng và phải chạy lại nhiều lần thì rất tốn thời gian và dễ sai sót.

**Kiểm thử tự động** là viết script điều khiển trình duyệt thay con người. Viết một lần, chạy lại bao nhiêu lần cũng được, chạy được trên máy chủ, và mỗi lần chạy đều sinh báo cáo.

Bài báo cũng phân biệt **kiểm thử tĩnh** — đọc và phân tích mã mà không chạy chương trình — với **kiểm thử động** là chạy chương trình với dữ liệu thật. Kiểm thử web tự động thuộc nhóm động."

---

## Cảnh 3 — Khảo sát công cụ (2:15 – 3:15)
**[THAO TÁC: slide bảng công cụ]**

"Về công cụ: ở thời điểm bài báo năm 2014, phổ biến nhất là **Selenium** — gồm Selenium IDE ghi lại thao tác, WebDriver điều khiển trình duyệt bằng code, và Grid để chạy song song. Ngoài ra còn Watir, QTP.

Đến nay hướng đi vẫn vậy nhưng công cụ đã tiến hóa: **Cypress**, và **Playwright** — thứ nhóm em dùng. Playwright kế thừa tư tưởng điều khiển trình duyệt bằng code của Selenium, nhưng tích hợp sẵn **tự động chờ phần tử**, **chụp ảnh màn hình**, **báo cáo HTML** và chạy được chế độ không hiện giao diện. Nhờ vậy việc sinh bằng chứng và tích hợp CI đơn giản hơn nhiều."

---

## Cảnh 4 — Quản lý yêu cầu trên Jira (3:15 – 4:30)
**[THAO TÁC: mở Jira board SEM]**

"Đầu tiên là quản lý yêu cầu. Em dùng **Jira**, tạo project *seminar-testing*.

**[THAO TÁC: chỉ Epic]** Trên cùng là Epic *Automation Testing Seminar*.

**[THAO TÁC: chỉ 4 Story]** Dưới đó là 4 User Story theo 4 chức năng: Đăng nhập, Xem sản phẩm, Thêm vào giỏ, Thanh toán.

**[THAO TÁC: mở story Login, chỉ sub-task]** Trong mỗi Story là các test case. Ví dụ Story Đăng nhập có **ATS7** đăng nhập thành công và **ATS8** đăng nhập thất bại. Mỗi test case ghi rõ các bước và kết quả mong đợi. Nhờ đánh mã như vậy, mỗi test case trên Jira tương ứng đúng một test trong code."

---

## Cảnh 5 — Ứng dụng được kiểm thử (4:30 – 5:30)
**[THAO TÁC: terminal, gõ `npm run dev`, mở http://localhost:3000]**

"Đây là ứng dụng nhóm em tự xây để kiểm thử: một **trang bán hàng mini** viết bằng **Next.js**. Phần giao diện dùng React với Tailwind và bộ component shadcn; phần backend là **API routes** nằm ngay trong Next, xử lý đăng nhập, danh sách sản phẩm, giỏ hàng và thanh toán.

**[THAO TÁC: đăng nhập demo / demo123, bấm qua products → cart → checkout]** Luồng chính gồm: đăng nhập, xem 6 sản phẩm, thêm vào giỏ, rồi thanh toán. Đây chính là luồng em sẽ kiểm thử tự động."

---

## Cảnh 6 — Chạy kiểm thử tự động (5:30 – 7:30) ⭐ phần chính
**[THAO TÁC: terminal]**

"Bây giờ em chạy toàn bộ kiểm thử bằng một câu lệnh.

**[THAO TÁC: gõ `npx playwright test --headed` và Enter]**

Em bật chế độ hiện trình duyệt để mọi người thấy rõ. Playwright đang tự động xây ứng dụng, khởi động nó, rồi lần lượt: điền tài khoản và đăng nhập, kiểm tra trường hợp sai mật khẩu, đếm số sản phẩm, thêm hàng vào giỏ, và đi hết luồng thanh toán — hoàn toàn không cần em chạm tay.

**[THAO TÁC: chờ xong, chỉ dòng kết quả]** Kết quả: **5 test case đều đạt**, chạy xong trong khoảng 30 giây. Nếu làm thủ công, riêng việc lặp lại 5 luồng này mỗi lần sửa code đã mất vài phút."

---

## Cảnh 7 — CI tự động trên GitHub Actions (7:30 – 8:30)
**[THAO TÁC: mở tab Actions trên GitHub]**

"Tiếp theo là tích hợp liên tục. Em cấu hình **GitHub Actions**: mỗi lần đẩy code lên, GitHub tự cài môi trường, tự chạy lại toàn bộ kiểm thử trên máy chủ của họ, rồi lưu báo cáo.

**[THAO TÁC: mở một lần chạy màu xanh, chỉ các step]** Đây là lần chạy gần nhất — dấu tích xanh ở tất cả các bước. **[THAO TÁC: chỉ mục Artifacts]** Báo cáo và ảnh bằng chứng được lưu thành tệp tải về được."

---

## Cảnh 8 — Bằng chứng kiểm thử công khai (8:30 – 9:30)
**[THAO TÁC: mở https://qtt-it.github.io/seminar-automation/]**

"Và đây là điểm em muốn nhấn mạnh về **bằng chứng kiểm thử**. Sau mỗi lần chạy, hệ thống tự xuất bản trang này lên GitHub Pages.

**[THAO TÁC: cuộn qua các ảnh]** Mỗi test case có một ảnh chụp toàn trang, và **vùng được kiểm chứng được khoanh ô đỏ** — ví dụ ATS8 khoanh đúng dòng thông báo lỗi đăng nhập, ATS12 khoanh đúng con số trên giỏ hàng, ATS15 khoanh thông báo đặt hàng thành công.

**[THAO TÁC: bấm 'Full Playwright report']** Bên trong còn có báo cáo đầy đủ: từng bước thực hiện, thời gian chạy, và dấu vết để truy lỗi nếu test thất bại. Nhờ vậy bất kỳ ai cũng kiểm chứng được kết quả mà không cần cài gì."

---

## Cảnh 9 — Kết luận (9:30 – 10:00)
**[THAO TÁC: slide kết luận]**

"Tóm lại, kiểm thử web tự động cho phép chạy nhanh, lặp lại được, phát hiện lỗi sớm và luôn để lại bằng chứng. Hạn chế là tốn công viết ban đầu, và script dễ gãy khi giao diện thay đổi nên phải bảo trì. Vì vậy nên tự động hóa các luồng quan trọng và ổn định, còn giữ kiểm thử thủ công cho việc thăm dò và đánh giá trải nghiệm.

Qua đề tài này nhóm em đã dựng trọn quy trình: Jira quản lý yêu cầu, Next.js làm ứng dụng, Playwright kiểm thử và sinh bằng chứng, GitHub Actions chạy tự động, và GitHub Pages công bố kết quả.

Em xin cảm ơn thầy/cô và các bạn. Em sẵn sàng nhận câu hỏi."

---

## Checklist ngay trước khi bấm Record
- [ ] `npm test` đã chạy một lần, 5/5 đạt.
- [ ] Mở sẵn 5 cửa sổ như danh sách đầu file.
- [ ] Tắt thông báo Windows (Focus Assist).
- [ ] Phóng to chữ terminal (Ctrl + +).
- [ ] Thử ghi 10 giây, nghe lại xem mic có rõ.

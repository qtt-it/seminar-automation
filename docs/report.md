# BÁO CÁO SEMINAR — KIỂM THỬ PHẦN MỀM

**Đề tài:** Kiểm thử web tự động và các công cụ (Web based Automation Testing and Tools)
**Bài báo nguồn:** M. Sharma & R. Angmo, *"Web based Automation Testing and Tools"*, IJCSIT, Vol. 5(1), 2014, pp. 908–912.
**Môn:** Kiểm thử phần mềm — **GV:** Nguyễn Hữu Phát
**Nhóm:** _(điền MSSV, họ tên, email, SĐT từng thành viên)_

> ⚠️ Đây là **bản thảo** để bạn chỉnh và xuất PDF theo chuẩn ISO 5966. Những chỗ `_(…)_` cần bạn điền. Nên đọc bản PDF gốc của bài báo (Academia.edu) để bổ sung trích dẫn/số liệu chính xác ở Mục 2.

---

## Tóm tắt (Abstract)

Kiểm thử là khâu bắt buộc để bảo đảm chất lượng phần mềm, nhưng kiểm thử thủ công (manual) cho ứng dụng web tốn nhiều thời gian và dễ sai khi số lượng test case lớn và phải lặp lại (regression). Báo cáo này tìm hiểu hướng **kiểm thử web tự động (web automation testing)** dựa trên bài báo của Sharma & Angmo (2014): vai trò của tự động hóa trong bảo đảm chất lượng, phân biệt kiểm thử tĩnh (static) và động (dynamic), và khảo sát các công cụ tiêu biểu. Nhóm bổ sung bức tranh công cụ hiện nay (Selenium, Cypress, Playwright) và **minh họa bằng một demo thực tế**: bộ kiểm thử tự động viết bằng Playwright cho một website thương mại điện tử mẫu, chạy trên CI và sinh báo cáo kèm ảnh chụp màn hình.

---

## 1. Giới thiệu

- **Bối cảnh:** Ứng dụng web ngày càng phức tạp, phát hành liên tục. Mỗi lần thay đổi phải kiểm thử lại các chức năng cũ (regression) — làm thủ công không khả thi về thời gian.
- **Vấn đề:** Làm sao kiểm thử nhanh, lặp lại được, và có bằng chứng tin cậy?
- **Hướng giải quyết:** Tự động hóa kiểm thử web — viết kịch bản (script) mô phỏng thao tác người dùng trên trình duyệt, chạy đi chạy lại và sinh báo cáo.
- **Lý do chọn đề tài & bài báo nguồn:** Bài báo [1] khảo sát khái niệm và công cụ kiểm thử web tự động, đặt nền cho việc so sánh công cụ và xây dựng một ví dụ minh họa cụ thể.

## 2. Tổng quan bài báo nguồn (Sharma & Angmo, 2014)

Bài báo [1] trình bày:
- **Vai trò của kiểm thử tự động** trong bảo đảm chất lượng phần mềm (SQA): giảm công sức lặp lại, tăng độ phủ, phát hiện lỗi sớm.
- **Phân biệt kiểm thử tĩnh và động:**
  - *Static testing:* kiểm tra không chạy chương trình (review, phân tích mã).
  - *Dynamic testing:* kiểm tra khi chạy chương trình với dữ liệu đầu vào — kiểm thử web tự động thuộc nhóm này.
- **Khảo sát công cụ** kiểm thử web tự động và tiêu chí lựa chọn (mã nguồn mở, hỗ trợ trình duyệt, ngôn ngữ script, khả năng tích hợp).

> _(Bổ sung: trích dẫn chính xác các công cụ và kết luận mà bài báo nêu, sau khi đọc bản PDF gốc.)_
> Nhóm tác giả còn có bài bổ trợ **[2]** chuyên sâu về **Selenium** như một framework kiểm thử web tự động — dùng để làm rõ phần công cụ.

## 3. Cơ sở lý thuyết

### 3.1 Manual testing vs Automation testing
| Tiêu chí | Manual | Automation |
|---|---|---|
| Cách làm | Thao tác tay trên giao diện | Chạy script tự động |
| Tốc độ khi lặp lại | Chậm, tốn người | Nhanh, chạy hàng loạt |
| Độ ổn định | Dễ sai sót | Nhất quán |
| Chi phí ban đầu | Thấp | Cao (viết + bảo trì script) |
| Phù hợp | Kiểm thử thăm dò, UX | Regression, smoke, luồng quan trọng |

### 3.2 Kiểm thử web tự động hoạt động thế nào
Công cụ điều khiển trình duyệt thay con người: mở trang → định vị phần tử (locator) → thao tác (nhập, click) → kiểm chứng (assert) kết quả → chụp ảnh/ghi log. Có thể chạy **headless** (không hiện giao diện) để chạy nhanh trên máy chủ.

## 4. Các công cụ kiểm thử web tự động

### 4.1 Thời điểm bài báo (2014)
- **Selenium** (IDE record-playback; WebDriver điều khiển trình duyệt bằng code; Grid chạy song song) — mã nguồn mở, phổ biến nhất.
- **Watir**, **HP QTP/UFT**, **TestComplete** — thương mại hoặc hướng record-playback.

### 4.2 Hiện nay (mở rộng của nhóm)
| Công cụ | Ngôn ngữ | Điểm mạnh |
|---|---|---|
| Selenium WebDriver | Java, Python, JS, C#... | Chuẩn mực, hệ sinh thái lớn |
| Cypress | JavaScript | Dễ dùng, debug tốt, cho web hiện đại |
| **Playwright** | JS/TS, Python, Java, .NET | Nhanh, chạy headless, auto-wait, báo cáo + screenshot + trace sẵn, hợp CI |

> Demo của nhóm dùng **Playwright** — thế hệ kế thừa tư tưởng điều khiển trình duyệt bằng code của Selenium, nhưng tích hợp sẵn báo cáo và bằng chứng.

## 5. Demo minh họa

**Mục tiêu:** minh họa một quy trình kiểm thử web tự động hoàn chỉnh trên một **ứng dụng web do nhóm tự xây**, thay vì kiểm thử một website của bên thứ ba.

- **Ứng dụng được kiểm thử:** trang bán hàng mini viết bằng **Next.js** (App Router) + TypeScript; giao diện React + Tailwind + component shadcn; backend là **API routes** ngay trong Next (đăng nhập, sản phẩm, giỏ hàng, thanh toán) với dữ liệu lưu trong bộ nhớ.
- **Công cụ kiểm thử:** Playwright + Node.js.
- **Phạm vi test:** Đăng nhập (thành công/thất bại), xem danh sách sản phẩm, thêm vào giỏ, thanh toán (end-to-end).
- **Quản lý yêu cầu:** Jira — Epic → User Story → test case (ATS7, ATS8, ATS9, ATS12, ATS15).
- **CI/CD:** GitHub Actions tự chạy test khi push/pull request.
- **Bằng chứng:** báo cáo HTML + ảnh chụp toàn trang cho **từng test case**, trong đó vùng được kiểm chứng được **khoanh ô đỏ** tự động; kèm trace để truy lỗi.
- **Công bố:** trang bằng chứng công khai tại https://qtt-it.github.io/seminar-automation/ (tự cập nhật sau mỗi lần CI chạy).
- **Kết quả:** 5/5 test case pass trong ~30 giây (gồm cả bước build và khởi động ứng dụng).

**Liên hệ với bài báo:** demo hiện thực đúng luận điểm của [1] — tự động hóa giúp regression nhanh, lặp lại được và có bằng chứng; đồng thời cho thấy công cụ đã tiến hóa từ 2014 (Selenium) đến nay (Playwright, với khả năng tự sinh ảnh chụp và báo cáo sẵn có).

_(Mã nguồn: `github.com/qtt-it/seminar-automation`; cấu trúc & cách chạy trong `README.md`.)_

## 6. Đánh giá

- **Ưu điểm:** nhanh, nhất quán, chạy không cần người, dễ tích hợp CI, có bằng chứng.
- **Hạn chế:** tốn công viết ban đầu; **test dễ gãy khi giao diện đổi** (phải bảo trì locator); không thay thế hoàn toàn kiểm thử thủ công/thăm dò và đánh giá UX.
- **Khuyến nghị:** tự động hóa các luồng quan trọng, ổn định, lặp nhiều (login, thanh toán); giữ manual cho thăm dò và kiểm thử trải nghiệm.

## 7. Kết luận

Kiểm thử web tự động là thành phần cốt lõi của bảo đảm chất lượng phần mềm hiện đại. Dựa trên [1], báo cáo đã trình bày khái niệm, phân loại, công cụ và minh họa bằng một demo Playwright chạy thực tế với CI và báo cáo. Hướng tự động hóa giúp đội phát triển kiểm thử nhanh, đáng tin cậy và có bằng chứng rõ ràng.

---

## Tài liệu tham khảo

[1] M. Sharma and R. Angmo, "Web based Automation Testing and Tools," *International Journal of Computer Science and Information Technologies (IJCSIT)*, vol. 5, no. 1, pp. 908–912, 2014.

[2] R. Angmo and M. Sharma, "Selenium Tool: A Web based Automation Testing Framework," *International Journal of Emerging Technologies in Computing and Applied Sciences (IJETCAS)*, 2014.

[3] A. Bruns, A. Kornstadt, and D. Wichmann, "Web Application Tests with Selenium," *IEEE Software*, vol. 26, no. 5, pp. 88–91, 2009.

[4] Selenium Project, "Selenium WebDriver Documentation," https://www.selenium.dev/documentation/

[5] Microsoft, "Playwright Documentation," https://playwright.dev/

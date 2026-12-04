# Kế hoạch kiểm thử · MiniShop

## 1. Mục tiêu

Xác nhận các chức năng của MiniShop chạy đúng yêu cầu nghiệp vụ, và giữ một bộ kiểm thử hồi quy tự động chạy được sau mỗi lần thay đổi mã.

## 2. Phạm vi

| Trong phạm vi | Ngoài phạm vi |
|---|---|
| Đăng nhập, đăng xuất, khoá tài khoản | Kiểm thử hiệu năng, tải |
| Đăng ký tài khoản | Kiểm thử bảo mật chuyên sâu |
| Danh mục: tìm kiếm, lọc, sắp xếp, chi tiết | Firefox, Safari |
| Giỏ hàng, mã giảm giá, phí vận chuyển | Cổng thanh toán thật |
| Thanh toán, lịch sử và huỷ đơn | Gửi email, SMS |
| Hồ sơ cá nhân | |
| Quản trị: sản phẩm, đơn hàng, thống kê | |
| Hợp đồng API và phân quyền | |
| Điều hướng, trang 404, giao diện 390px | |

## 3. Chiến lược

| Tầng | Công cụ | Số test case | Mục đích |
|---|---|---|---|
| Giao diện, đầu cuối | Cypress | 68 | Hành vi người dùng thấy được |
| API | Cypress `cy.request` | 6 | Mã trạng thái, dữ liệu trả về, phân quyền |
| So sánh công cụ | Selenium, Cypress, Playwright | 3 kịch bản × 3 | Số đo cho báo cáo, không thuộc bộ hồi quy |

Nguyên tắc viết test:

1. **Mỗi test case độc lập.** `beforeEach` gọi `POST /api/test/reset` để đưa dữ liệu về gốc.
2. **Chuẩn bị qua API, kiểm thử qua giao diện.** Đăng nhập, thêm hàng, đặt đơn ở bước chuẩn bị dùng `cy.request`; chỉ hành vi của chính test case mới thao tác trên trang.
3. **Định vị bằng `data-testid`.** Không dùng chữ hiển thị, class CSS hay XPath.
4. **Mỗi phép kiểm chứng quan trọng có evidence.** Gọi `.evidence("nhãn")` ngay sau `should(...)`.
5. **Tên test bắt đầu bằng mã test case**, ví dụ `AUTH-02 ...`, để nối với Jira và thư mục evidence.

## 4. Kỹ thuật thiết kế test case

| Kỹ thuật | Áp dụng ở đâu | Ví dụ |
|---|---|---|
| Phân hoạch tương đương | Đăng nhập, biểu mẫu, mã giảm giá | Mã hợp lệ / không tồn tại / hết hạn: CART-06, 07, 08 |
| Giá trị biên | Mật khẩu, số lượng, phí ship, số điện thoại | Mật khẩu 7 và 8 ký tự: REG-03, REG-04. Đơn 99,98 và 100,00: SHIP-01, SHIP-02 |
| Bảng quyết định | Phí vận chuyển theo giá trị đơn và loại mã | SHIP-01 đến SHIP-04 |
| Chuyển trạng thái | Vòng đời đơn hàng, khoá tài khoản | ADM-07 (đường hợp lệ), ADM-08 (nhảy trạng thái), AUTH-09 (3 lần sai) |
| Kịch bản sử dụng | Luồng nghiệp vụ đầu cuối | CHK-01 mua hàng từ danh mục tới xác nhận |
| Đoán lỗi | Trường hợp dễ bị bỏ sót | ORD-04 xem đơn của người khác, CAT-10 mã sản phẩm không tồn tại |

Danh mục đầy đủ: [test-cases.md](test-cases.md). Truy vết: [traceability-matrix.md](traceability-matrix.md).

## 5. Dữ liệu kiểm thử

| Loại | Giá trị |
|---|---|
| Tài khoản khách | `demo` / `demo123` |
| Tài khoản quản trị | `admin` / `admin123` |
| Tài khoản bị khoá | `locked` / `locked123` |
| Sản phẩm | 12 sản phẩm, 4 danh mục; `Numeric Keypad` hết hàng; `Studio USB Microphone` còn 3 |
| Mã giảm giá | `SEMINAR10` (10%), `FREESHIP`, `SUMMER24` (hết hạn) |

Đây là dữ liệu mẫu của ứng dụng demo, không phải tài khoản thật.

## 6. Môi trường

| Thành phần | Phiên bản |
|---|---|
| Ứng dụng | Next.js 14, bản build production, cổng 3100 |
| Node.js | 22 trên CI, 18 trở lên trên máy |
| Cypress | 16.5.0, trình duyệt Electron (mặc định) hoặc Chrome |
| CI | GitHub Actions, `ubuntu-latest` |

## 7. Tiêu chí

- **Bắt đầu chạy:** ứng dụng build thành công và trả lời ở `http://localhost:3100`.
- **Đạt:** 100% test case đạt; test case nào phải chạy lại mới đạt thì được xem xét như lỗi tiềm ẩn.
- **Kết thúc:** có báo cáo HTML, video, thư mục evidence và ma trận truy vết của lần chạy.

## 8. Sản phẩm bàn giao

| Sản phẩm | Vị trí |
|---|---|
| Mã test | `cypress/e2e/*.cy.ts` |
| Evidence | `evidence/` (ảnh khung đỏ, JSON), `evidence/index.html` |
| Báo cáo chạy | `reports/cypress/index.html`, `reports/videos/` (sinh khi chạy, không đưa vào git) |
| Danh mục test case, ma trận truy vết | `docs/test-cases.md`, `docs/traceability-matrix.md` |
| Số đo so sánh công cụ | `docs/data/tool-comparison.md` |

## 9. Rủi ro

| Rủi ro | Cách giảm |
|---|---|
| Test chập chờn do thời gian chờ | Dùng cơ chế tự thử lại của Cypress, không dùng `cy.wait` cố định trong test |
| Dữ liệu của test này ảnh hưởng test khác | Đặt lại dữ liệu trước mỗi test |
| Giao diện đổi làm gãy test | Định vị bằng `data-testid` |
| Tài liệu lệch khỏi mã | Danh mục, ma trận và thư viện evidence sinh tự động từ lần chạy |

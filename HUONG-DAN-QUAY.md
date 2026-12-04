# Hướng dẫn quay video seminar

**Đề tài 17** · Quan Trung Thành · MSSV 22503634 · Kiểm thử phần mềm IT207DL01
**Hạn nộp: 14:00 ngày 18/12/2026** · Nộp tại https://dttt.hoasen.edu.vn/mod/assign/view.php?id=242139

---

## 0. Chuẩn bị (5 phút, làm một lần)

### Mở terminal, chạy app

```bash
cd ~/outside/Desktop/hoa-sen/Kiemthuphanmem/seminar
npm start
```

Để nguyên terminal này suốt buổi quay. App chạy ở http://localhost:3100

### Mở sẵn các tab Chrome theo thứ tự

| # | Tab | Địa chỉ |
|---|---|---|
| 1 | Jira | https://quantrungthanh73.atlassian.net/jira/software/projects/SEM/boards/3 |
| 2 | GitHub | https://github.com/qtt-it/seminar-automation |
| 3 | MiniShop | http://localhost:3100 |
| 4 | Evidence | kéo file `evidence/index.html` vào Chrome |
| 5 | Báo cáo | kéo file `reports/cypress/index.html` vào Chrome |
| 6 | Actions | https://github.com/qtt-it/seminar-automation/actions |
| 7 | Trang công khai | https://qtt-it.github.io/seminar-automation/ |

### Dọn màn hình

- Chrome **full màn hình** trên màn hình chính
- VS Code, Zalo, TikTok... đẩy sang màn phụ hoặc đóng
- Bật **Do Not Disturb** (tắt thông báo)
- Đóng hộp thoại nào của Chrome nếu có (bấm Escape)

### Bắt đầu quay

`Cmd + Shift + 5` → **Record Entire Screen** → Options chọn đúng micro → Record

**Mẹo:** quay từng cảnh một. Sai thì quay lại cảnh đó, không phải làm lại từ đầu.

---

## PHẦN A — Trình bày slide (mục tiêu 6 phút, tối đa 10)

Mở `nop-bai/22503634_QuanTrungThanh_Slide_Seminar_KTPM.pptx`, bật trình chiếu, nói theo ghi chú có sẵn dưới mỗi slide.

| Slide | Nội dung | Dài |
|---|---|---|
| 1 | Mở đầu: tên, MSSV, đề tài 17, bài báo nguồn | 20s |
| 2 | Bài báo đặt vấn đề gì, câu hỏi của em | 20s |
| 3 | Ba cặp phân loại kiểm thử | 20s |
| 4 | Mười công cụ và kết luận của bài báo | 20s |
| 5 | Đánh giá: điều còn đúng, điều đã cũ | 27s |
| 6 | MiniShop — hệ thống được kiểm thử | 22s |
| 7 | 74 test case, kỹ thuật thiết kế | 30s |
| 8 | Evidence khung đỏ | 25s |
| 9 | Quy trình như doanh nghiệp | 27s |
| 10 | Kết quả bộ test Cypress | 21s |
| 11 | So sánh ba công cụ | 29s |
| 12 | Kết luận | 26s |
| 13 | Tài liệu tham khảo | 8s |

Lời thoại đầy đủ nằm trong **phần ghi chú (Notes)** của từng slide trong file PowerPoint.

---

## PHẦN B — Demo (mục tiêu 6 phút, tối đa 10)

### B0 · Cài đặt môi trường (35 giây)

**Màn hình:** terminal, thư mục `seminar`

**Gõ lần lượt:**
```bash
node -v
npm install
npx cypress verify
npm start
```

> "Trước hết là cài đặt. Môi trường cần Node phiên bản mười tám trở lên. Em gõ `npm install`: lệnh này tải Cypress, Playwright, Selenium WebDriver và thư viện của ứng dụng, tất cả bốn trăm mười hai gói. Tiếp theo `npx cypress verify` để kiểm tra Cypress cài đúng chưa. Cuối cùng `npm start` khởi động ứng dụng ở cổng ba nghìn một trăm. Toàn bộ chạy trên máy, không cần tài khoản hay dịch vụ trả phí nào."

---

### B1 · Quản lý test case trên Jira (40 giây)

**Màn hình:** tab 1 (Jira)

**Thao tác:**
1. Nhìn board, chỉ cột Done có 86 issue
2. Bấm mở **SEM-1** (epic Automation Testing Seminar)
3. Bấm mở **SEM-2** (story US01 - Sign in and sign out), chỉ các sub-task bên trong
4. Bấm mở **SEM-53** (test case SHIP-03), chỉ phần Description

> "Em bắt đầu từ yêu cầu. Trên Jira, project SEM có một epic là Automation Testing Seminar. Dưới epic là mười một user story, mỗi story là một nhóm chức năng. Trong mỗi story là các test case, tổng cộng bảy mươi tư cái.
>
> Em mở thử một test case: SHIP-03. Trong phần mô tả ghi rõ kỹ thuật thiết kế là bảng quyết định, loại positive, file test tự động nằm ở đâu, ba bước kiểm chứng, và đường dẫn tới thư mục ảnh bằng chứng. Mã SHIP-03 này dùng xuyên suốt: trên Jira, trong tên test, và trong tên thư mục ảnh."

---

### B2 · Giới thiệu 74 test case (75 giây, quay làm 3 lần cho dễ)

**Màn hình:** tab 2 (GitHub) → mở file `docs/test-cases.md` → cuộn từ từ

#### B2a — nhóm AUTH, REG, CAT (25 giây)

> "Bảy mươi tư test case chia theo mười một nhóm chức năng.
>
> **Nhóm AUTH, đăng nhập đăng xuất, chín test case:** đăng nhập đúng, sai mật khẩu, sai tên tài khoản, tài khoản bị khoá, bỏ trống ô, vào trang cần đăng nhập thì bị đẩy ra rồi quay lại, đăng xuất, hiện ẩn mật khẩu, và sai ba lần thì khoá tài khoản.
>
> **Nhóm REG, đăng ký, bảy test case,** chủ yếu là giá trị biên của mật khẩu: bảy ký tự thì từ chối, tám ký tự thì chấp nhận, thiếu chữ số thì từ chối, email sai định dạng, xác nhận mật khẩu không khớp, tên tài khoản trùng.
>
> **Nhóm CAT, danh mục sản phẩm, mười một test case:** hiện đủ mười hai sản phẩm, tìm kiếm, lọc theo loại, sắp xếp theo giá tăng và giảm, trang chi tiết, sản phẩm hết hàng không thêm được, số lượng không vượt tồn kho, mã sản phẩm không tồn tại."

#### B2b — nhóm CART, SHIP, CHK (25 giây)

> "**Nhóm CART, giỏ hàng, mười test case:** thêm hàng thì số trên giỏ tăng, đổi số lượng thì tính lại tiền, không giảm dưới một, không tăng quá mười, xoá hết thì giỏ trống, mã giảm giá hợp lệ, mã sai, mã hết hạn, và giỏ hàng còn nguyên sau khi tải lại trang.
>
> **Nhóm SHIP, phí vận chuyển, bốn test case,** đây là phần em dùng bảng quyết định: đơn chín mươi chín phẩy chín tám thì tính phí, đúng một trăm thì miễn phí, có mã giảm kéo xuống dưới một trăm thì phí quay lại, và mã freeship thì miễn phí.
>
> **Nhóm CHK, thanh toán, bảy test case:** mua hàng từ danh mục đến xác nhận đơn, bắt buộc điền đủ thông tin, số điện thoại chín chữ số thì từ chối, địa chỉ ngắn quá thì từ chối, trả bằng thẻ, giỏ trống không cho thanh toán, và mua hết hàng thì sản phẩm chuyển sang hết hàng."

#### B2c — nhóm ORD, ACC, ADM, API, NAV (25 giây)

> "**Nhóm ORD, đơn hàng, năm test case:** đơn hiện trong lịch sử, huỷ đơn đang chờ thì hoàn tồn kho, đơn đã xác nhận thì không huỷ được, và khách này không xem được đơn của khách khác.
>
> **Nhóm ACC ba test case** về hồ sơ cá nhân. **Nhóm ADM chín test case** cho trang quản trị: khách thường bị từ chối, thêm sửa xoá sản phẩm, và vòng đời đơn hàng qua bốn trạng thái. **Nhóm API sáu test case** kiểm tra mã trạng thái và phân quyền. **Nhóm NAV ba test case** về điều hướng và giao diện điện thoại."

---

### B3 · Ứng dụng MiniShop (25 giây)

**Màn hình:** tab 3 (localhost:3100)

**Thao tác:**
1. Trang chủ → bấm **Browse the shop**
2. Gõ `keyboard` vào ô tìm kiếm → bấm **Search** (ra 2 kết quả)
3. Bấm **Sign in**, nhập `demo` / `demo123`
4. Bấm **Add to cart** ở **Pulse Earbuds** ($59.00) và **7-in-1 USB-C Hub** ($41.00)
5. Bấm biểu tượng giỏ hàng — chỉ **Total $100.00**, **Shipping Free**
6. Gõ `SEMINAR10` vào ô coupon → **Apply**
7. Chỉ: **Discount -$10.00**, **Shipping $5.00**, **Total $95.00**

> "Đây là ứng dụng em tự xây, tên MiniShop, mười bốn màn hình. Em tìm thử từ khoá keyboard, đăng nhập bằng tài khoản khách hàng, thêm hai sản phẩm, tổng đúng một trăm đô nên được miễn phí vận chuyển. Bây giờ em nhập mã giảm mười phần trăm: tổng còn chín mươi, và phí vận chuyển năm đô xuất hiện lại. Đây chính là test case SHIP-03 lúc nãy."

---

### B4 · Chạy bộ test (55 giây) — quay làm 2 đoạn

#### B4a — chạy hiện trình duyệt (25 giây) ⭐ cảnh ăn điểm

**Màn hình:** terminal thứ hai

```bash
npx cypress run --headed --browser chrome --spec "cypress/e2e/02-register.cy.ts"
```

Chrome tự mở và tự thao tác: điền form đăng ký, bấm nút, hiện thông báo lỗi. Khoảng 15 giây.

> "Trước hết em cho chạy một nhóm có hiện trình duyệt, để thấy rõ công cụ thao tác thay con người. Đây là nhóm đăng ký, bảy test case. Cypress tự điền tên tài khoản, mật khẩu, bấm nút, rồi kiểm tra thông báo lỗi hiện ra đúng hay không. Bảy test case chạy trong chín giây, hoàn toàn không cần em chạm tay."

**Lưu ý khi quay:** chế độ hiện trình duyệt đôi khi bị Chrome đóng tab giữa chừng. Nếu gặp, quay lại đoạn này. Chạy một nhóm ổn định hơn chạy cả 74 test case.

#### B4b — chạy toàn bộ không giao diện (30 giây)

```bash
npx cypress run
```

Chờ khoảng 1 phút. Khi dựng video thì **tua nhanh ×4**, giữ nguyên 5 giây cuối để thấy bảng kết quả.

> "Khi làm thật thì không ai bấm từng file. Một lệnh chạy toàn bộ ở chế độ không hiện giao diện, đúng như máy chủ CI sẽ chạy. Trên màn hình là chín file test chạy lần lượt: đăng nhập bốn mươi hai giây, đăng ký tám giây, danh mục bảy giây, giỏ hàng mười giây, và các nhóm còn lại. Kết quả cuối cùng: All specs passed, bảy mươi tư trên bảy mươi tư, tổng cộng một phút ba mươi ba giây. Không test case nào phải chạy lại."

---

### B5 · Mã nguồn bộ test (25 giây)

**Màn hình:** tab 2 (GitHub)

**Thao tác:** mở `cypress/e2e/04-cart.cy.ts` → cuộn tới dòng có `SHIP-03`

> "Đây là mã nguồn bộ test trên GitHub. Thư mục `cypress/e2e` có chín file. Em mở file giỏ hàng, cuộn tới test SHIP-03: tên test bắt đầu bằng đúng mã test case trên Jira. Mỗi dòng `should` là một phép kiểm chứng, và ngay sau đó là lệnh `evidence` để chụp ảnh bằng chứng."

---

### B6 · Bằng chứng kiểm thử (40 giây)

**Màn hình:** tab 4 (evidence/index.html)

**Thao tác:**
1. Chỉ 4 con số đầu trang: **74 test case, 74/74 đạt, 136 ảnh**
2. Bấm nút lọc **AUTH** → cuộn tới **AUTH-02**, bấm ảnh để phóng to
3. Bấm nút lọc **SHIP** → cuộn tới **SHIP-03**, chỉ 3 ảnh
4. Bấm nút lọc **ADM** → cuộn tới **ADM-07**, chỉ 4 ảnh
5. Bấm nút lọc **API** → chỉ file JSON thay vì ảnh

> "Sau khi chạy, mọi bằng chứng nằm trong thư mục evidence, chia theo nhóm rồi theo mã test case. Trang này sinh tự động: bảy mươi tư test case, bảy mươi tư đạt, một trăm ba mươi sáu ảnh.
>
> Em lọc nhóm AUTH: test case AUTH-02 đăng nhập sai mật khẩu có một ảnh, khung đỏ nằm đúng ở dòng thông báo lỗi. Lọc nhóm SHIP: test case SHIP-03 có ba ảnh ứng với ba bước kiểm chứng. Lọc nhóm ADM: test case ADM-07 có bốn ảnh ứng với bốn trạng thái của đơn hàng. Test case nhóm API không có giao diện nên bằng chứng là cặp yêu cầu và phản hồi dạng JSON. Không ảnh nào chỉnh tay."

---

### B7 · Báo cáo Cypress (15 giây)

**Màn hình:** tab 5 (reports/cypress/index.html)

**Thao tác:** chỉ biểu đồ tỉ lệ đạt → mở một nhóm → bấm một test để hiện các bước

> "Ngoài ảnh, Cypress sinh báo cáo HTML: tỉ lệ đạt và rớt, thời gian từng test case. Mỗi file test còn có một video quay lại toàn bộ quá trình chạy, dùng để tìm nguyên nhân khi có test rớt."

---

### B8 · Tích hợp liên tục (35 giây)

**Màn hình:** tab 6 (Actions) → tab 7 (trang công khai)

**Thao tác:**
1. Mở lần chạy xanh mới nhất
2. Chỉ **ba job**: `Cypress suite (74 cases)`, `Selenium vs Cypress vs Playwright`, `Deploy evidence site`
3. Bấm job đầu, chỉ các bước: cài đặt → type-check → build → chạy test → dựng evidence
4. Cuộn xuống mục **Artifacts**: `evidence`, `cypress-report`, `tool-comparison`
5. Cuộn lên phần **Summary**, chỉ bảng số đo ba công cụ
6. Sang tab 7, cuộn vài ảnh

> "Mỗi lần em đẩy mã lên, GitHub Actions tự làm lại toàn bộ trên một máy Linux sạch. Job thứ nhất cài đặt, kiểm tra kiểu dữ liệu của bộ test, build ứng dụng, rồi chạy bảy mươi tư test case và dựng lại thư viện bằng chứng. Job thứ hai chạy phép so sánh ba công cụ, năm lần mỗi công cụ, và in bảng số đo ngay trong trang tổng kết nên không cần tải gì về. Job thứ ba xuất bản trang bằng chứng.
>
> Ba tệp được lưu lại: ảnh bằng chứng, báo cáo kèm video, và bảng số đo, giữ ba mươi ngày. Các bước dựng bằng chứng chạy cả khi test rớt, nên lần chạy hỏng vẫn có bằng chứng để tìm nguyên nhân. Cuối cùng trang bằng chứng được xuất bản công khai, cô mở xem được mà không cần cài gì."

---

### B9 · So sánh ba công cụ và kết (30 giây)

**Màn hình:** tab 2 (GitHub)

**Thao tác:**
1. Mở `compare/selenium/shop.test.mjs` → chỉ các dòng `driver.wait`
2. Mở `compare/cypress/shop.cy.ts` → chỉ ra không có lệnh chờ nào
3. Mở `docs/data/tool-comparison.md` → chỉ bảng số đo

> "Cuối cùng là phép so sánh. Cùng một kịch bản mua hàng viết bằng ba công cụ. Bên trái là Selenium: em phải tự viết lệnh chờ ở từng bước, sáu lệnh tất cả. Bên phải là Cypress: không có lệnh chờ nào vì công cụ tự chờ.
>
> Số đo: Selenium sáu mươi sáu dòng, Cypress và Playwright ba mươi sáu dòng. Thời gian trung vị: Selenium một phẩy chín tám giây, Playwright một phẩy tám chín giây, Cypress năm giây.
>
> Vậy câu trả lời cho câu hỏi ban đầu: không có công cụ tốt nhất tuyệt đối. Selenium nhanh nhưng tốn công viết, Cypress chậm hơn nhưng có sẵn bằng chứng và báo cáo. Chọn theo tiêu chí của dự án. Em xin hết, em cảm ơn cô và các bạn."

---

## Sau khi quay: dựng video

Dùng **CapCut** hoặc **iMovie** (có sẵn trên Mac).

1. Ghép theo thứ tự: Phần A → thẻ chữ "PHẦN DEMO" 2 giây → B0 → B1 → B2a,b,c → B3 → B4 → B5 → B6 → B7 → B8 → B9
2. Cắt khoảng lặng trên 1 giây và chỗ nói vấp
3. Tua nhanh ×4 đoạn chờ ở B4, giữ nguyên 5 giây cuối
4. Kiểm tra: **Phần A dưới 10 phút, Phần B dưới 10 phút**
5. Xuất MP4, 1080p, 30fps, tên file `22503634_QuanTrungThanh_Seminar_KTPM.mp4`
6. Xem lại một lượt: chữ đọc được, tiếng rõ, không lộ thông báo hay thông tin cá nhân

---

## Nếu cô hỏi

| Câu hỏi | Trả lời |
|---|---|
| Vì sao chọn Cypress khi nó chậm nhất? | Tiêu chí của đề tài là bằng chứng và khả năng trình bày. Cypress có sẵn chụp ảnh, video, xem lại từng bước. Chậm hơn chủ yếu do thời gian khởi động. |
| Vì sao không kiểm thử trang web thật? | Tự xây thì chủ động về yêu cầu và dữ liệu, đặt lại được trạng thái trước mỗi test, và không gây tải lên hệ thống của người khác. |
| 74 test đều đạt thì có ý nghĩa gì? | Đây là lưới an toàn hồi quy: giá trị nằm ở chỗ phát hiện khi một thay đổi làm hỏng chức năng cũ. Gần một nửa là test negative, hệ thống phải từ chối đúng cách. |
| Các test có phụ thuộc nhau không? | Không. Trước mỗi test, dữ liệu về trạng thái gốc qua `POST /api/test/reset`. |
| Giao diện đổi thì test có gãy không? | Phần tử được định vị bằng `data-testid`, không theo chữ hay bố cục — theo đúng kết quả của Leotta mà chính bài báo dẫn. |
| Kết luận của bài báo sai à? | Không sai vào năm 2014, nhưng không có số đo chứng minh. Nay Selenium vẫn nhanh và là chuẩn W3C, chỉ không còn là lựa chọn duy nhất. |
| Phép so sánh có công bằng không? | Cùng kịch bản, cùng ngôn ngữ, cùng bộ định vị, cùng máy. Giới hạn: chỉ 3 kịch bản, 5 lần chạy, nên chỉ kết luận được cho bộ test nhỏ. |

---

## Tài khoản demo của app

| Vai trò | Tài khoản | Mật khẩu |
|---|---|---|
| Khách hàng | `demo` | `demo123` |
| Quản trị | `admin` | `admin123` |
| Bị khoá | `locked` | `locked123` |

---

## File nộp

| File | Vị trí |
|---|---|
| Báo cáo PDF 25 trang | `nop-bai/22503634_QuanTrungThanh_BaoCao_Seminar_KTPM.pdf` |
| Slide PowerPoint | `nop-bai/22503634_QuanTrungThanh_Slide_Seminar_KTPM.pptx` |
| Video | quay xong để cùng thư mục `nop-bai/` |

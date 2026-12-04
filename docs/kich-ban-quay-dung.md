# Kịch bản quay và dựng video seminar

Đề tài 17 · Kiểm thử web tự động và các công cụ · Quan Trung Thành 22503634

Video gồm hai phần, đúng giới hạn trong quy định seminar của môn:

| Phần | Nội dung | Giới hạn | Mục tiêu khi quay |
|---|---|---|---|
| A | Trình bày theo slide | tối đa 10 phút | 9:00 đến 9:45 |
| B | Demo | tối đa 10 phút | 8:30 đến 9:30 |

Ký hiệu: **[MÀN HÌNH]** là thứ đang hiện, **[THAO TÁC]** là việc tay làm, chữ trong khung trích là lời nói. Lời nói không cần thuộc từng chữ, nhưng **các con số phải đọc đúng** vì chúng khớp với báo cáo.

## 1. Chuẩn bị trước khi quay

### 1.1. Máy và phần mềm (macOS)

- Quay màn hình: bấm `Cmd + Shift + 5`, chọn "Record Entire Screen", vào Options chọn đúng micro. Hoặc dùng OBS Studio nếu muốn lồng webcam.
- Độ phân giải 1920×1080. Nếu màn Retina, vào System Settings → Displays chọn "Larger Text" để chữ to.
- Bật Focus → Do Not Disturb để không hiện thông báo.
- Ẩn Dock (`Cmd + Option + D`), đóng mọi tab và ứng dụng không dùng.
- Trình duyệt và terminal phóng chữ `Cmd +` hai ba nấc. Terminal dùng nền tối, cỡ chữ 18.
- Micro rời hoặc tai nghe có mic. Thu thử 10 giây, nghe lại.

### 1.2. Chạy thử, bắt buộc

```bash
cd Kiemthuphanmem/seminar
npm install
npm test          # phải thấy: All specs passed! 74 74
```

Sau đó mở app ở một terminal riêng và để nguyên suốt buổi quay:

```bash
npm start         # http://localhost:3100
```

### 1.3. Mở sẵn theo đúng thứ tự tab

| Tab | Nội dung | Địa chỉ |
|---|---|---|
| 0 | PowerPoint, chế độ trình chiếu | `nop-bai/22503634_QuanTrungThanh_Slide_Seminar_KTPM.pptx` |
| 1 | Jira board | https://quantrungthanh73.atlassian.net/jira/software/projects/SEM/boards |
| 2 | GitHub repo | https://github.com/qtt-it/seminar-automation |
| 3 | MiniShop | http://localhost:3100 |
| 4 | Thư viện evidence | mở file `evidence/index.html` |
| 5 | Báo cáo Cypress | mở file `reports/cypress/index.html` |
| 6 | GitHub Actions | https://github.com/qtt-it/seminar-automation/actions |
| 7 | Trang evidence công khai | https://qtt-it.github.io/seminar-automation/ |
| Cửa sổ khác | VS Code mở thư mục `seminar`, terminal thứ hai | |

## 2. Phần A · Trình bày (mục tiêu 9:00 đến 9:45)

Mốc thời gian dưới đây là mốc tối đa. Lời thoại dài khoảng 1.100 tiếng, đọc thong thả hết khoảng 6 đến 7 phút, phần còn lại dành cho việc chỉ vào hình. Lời thoại này cũng nằm trong phần ghi chú của từng slide.

### Slide 1 · 0:00 - 0:30 · Kiểm thử web tự động và các công cụ

> Kính chào cô và các bạn. Em là Quan Trung Thành, mã số sinh viên 22503634. Em trình bày đề tài số 17: Kiểm thử web tự động và các công cụ, dựa trên bài báo của Sharma và Angmo năm 2014. Em làm cá nhân theo sự đồng ý của cô. Bài gồm hai phần: mười phút trình bày, sau đó là demo.

*(64 từ)*

### Slide 2 · 0:30 - 1:20 · Bài báo đặt vấn đề gì, và em hỏi lại điều gì

> Bài báo nêu kiểm thử chiếm trung bình 40 đến 70 phần trăm quá trình phát triển, nên tự động hoá là cách giảm chi phí. Các tác giả khảo sát mười công cụ và kết luận Selenium là công cụ tốt nhất. Nhưng bài báo không có một số đo nào cho kết luận đó. Vì vậy câu hỏi của em là: sau 12 năm, nếu đo thật trên cùng một bộ kịch bản thì kết luận đó còn đúng đến đâu.

*(83 từ)*

### Slide 3 · 1:20 - 2:00 · Bài báo phân loại kiểm thử theo ba cặp

> Phần đầu bài báo phân loại kiểm thử theo ba cặp. Tĩnh là không chạy chương trình, động là chạy chương trình với test case. Hộp đen chỉ nhìn từ bên ngoài, hộp trắng biết cấu trúc bên trong, hộp xám biết một phần. Thủ công là con người thao tác, tự động là viết script cho công cụ chạy. Theo cách phân loại này, phần thực nghiệm của em là kiểm thử động, hộp đen và tự động.

*(79 từ)*

### Slide 4 · 2:00 - 2:40 · Mười công cụ và kết luận của bài báo

> Bảng bốn của bài báo so sánh mười công cụ: bốn công cụ mã nguồn mở là Selenium, Watir, FitNesse, TestNG, và sáu công cụ thương mại. Tiêu chí chọn công cụ mà bài báo nêu là dễ tích hợp, chi phí và hiệu năng, và tương thích với ứng dụng. Kết luận nguyên văn: Selenium là công cụ tự động hoá tốt nhất cho ứng dụng web cho đến nay.

*(71 từ)*

### Slide 5 · 2:40 - 3:40 · Đánh giá: điều còn đúng và điều đã cũ

> Em đánh giá bài báo ở hai mặt. Điều còn giá trị: khung phân loại, tiêu chí chọn công cụ, và hai kết quả được dẫn của Leotta về định vị phần tử bằng ID và tách thao tác trang khỏi test, em áp dụng cả hai. Hạn chế: kết luận không có thực nghiệm; bảng so sánh trộn công cụ kiểm thử tải và khung unit test với công cụ điều khiển trình duyệt; và có chỗ không khớp, ví dụ WinRunner. Sau 2014, Cypress ra đời năm 2017, WebDriver thành chuẩn W3C năm 2018, Playwright năm 2020. Bài báo không có các công cụ này.

*(107 từ)*

### Slide 6 · 3:40 - 4:25 · Hệ thống được kiểm thử: MiniShop, tự xây

> Để kiểm chứng, em không kiểm thử trang web của người khác mà tự xây một ứng dụng bán hàng tên MiniShop bằng Next.js. Ứng dụng có 14 màn hình, 17 đường dẫn API và hai vai trò là khách hàng và quản trị. Em cố ý đặt các quy tắc nghiệp vụ có biên rõ ràng, ví dụ miễn phí vận chuyển từ 100 đô, khoá tài khoản sau ba lần sai mật khẩu, để áp dụng đúng các kỹ thuật thiết kế test case đã học.

*(88 từ)*

### Slide 7 · 4:25 - 5:30 · 74 test case, thiết kế bằng kỹ thuật đã học

> Em thiết kế 74 test case, trong đó có cả test case hợp lệ và không hợp lệ. Biểu đồ bên trái là số test case theo kỹ thuật: kịch bản sử dụng, phân hoạch tương đương, giá trị biên, chuyển trạng thái, đoán lỗi và bảng quyết định. Ví dụ bên phải là bảng quyết định phí vận chuyển. Hai cột đầu là giá trị biên 99,98 và 100. Cột thứ ba đáng chú ý: đơn 100 đô dùng mã giảm 10 phần trăm thì còn 90, nên phí vận chuyển bị tính lại. Nếu chỉ kiểm thử từng điều kiện riêng thì sẽ sót trường hợp này.

*(109 từ)*

### Slide 8 · 5:30 - 6:25 · Evidence: test tự khoanh đỏ điều vừa kiểm chứng

> Điểm em đầu tư nhiều nhất là bằng chứng kiểm thử. Em viết một lệnh riêng tên cy.evidence. Ngay sau mỗi phép kiểm chứng, lệnh này vẽ khung đỏ quanh đúng phần tử vừa được kiểm tra, gắn nhãn mã test case và số bước, in tên test case và thời điểm ở đáy, rồi chụp màn hình. Ảnh trên là bước ba của SHIP-03: khung đỏ nằm đúng ở tổng tiền 95 đô. Không có ảnh nào được chỉnh tay. Giao diện ứng dụng không dùng màu đỏ để khung này luôn nổi bật.

*(95 từ)*

### Slide 9 · 6:25 - 7:20 · Quy trình làm việc như trong doanh nghiệp

> Em dựng quy trình giống đi làm. Yêu cầu nằm trên Jira theo cấu trúc Epic, user story, test case. Mã nguồn trên GitHub, thay đổi đi qua nhánh và pull request. Mỗi lần đẩy mã, GitHub Actions tự build ứng dụng và chạy toàn bộ test. Kết quả là ảnh evidence, video và báo cáo, được xuất bản lên GitHub Pages. Ba nguyên tắc: truy vết được từ yêu cầu đến bằng chứng; các test case độc lập nhau vì dữ liệu được đặt lại trước mỗi test; và định vị phần tử bằng thuộc tính riêng nên đổi giao diện không làm gãy test.

*(106 từ)*

### Slide 10 · 7:20 - 8:00 · Kết quả bộ kiểm thử Cypress

> Kết quả: 74 trên 74 test case đạt, không test case nào phải chạy lại, toàn bộ chạy trong 57 giây và sinh ra 136 ảnh evidence có khung đỏ. Biểu đồ bên phải là số test case theo nhóm chức năng, nhiều nhất là danh mục sản phẩm và giỏ hàng. Nếu làm tay, riêng việc lặp lại 74 test case này sau mỗi lần sửa mã đã mất hàng giờ.

*(72 từ)*

### Slide 11 · 8:00 - 9:05 · Cùng 3 kịch bản, 3 công cụ: số đo

> Để trả lời câu hỏi ban đầu, em viết lại cùng ba kịch bản bằng ba công cụ, cùng ngôn ngữ, cùng ứng dụng, mỗi công cụ chạy năm lần. Thời gian trung vị: Selenium 1,98 giây, Cypress 5 giây, Playwright 1,89 giây. Về công viết: bản Selenium dài 66 dòng và cần 6 lệnh chờ viết tay, hai bản kia 36 dòng và không cần lệnh chờ nào. Em nói rõ giới hạn: chỉ ba kịch bản trên một máy, phần lớn chênh lệch là thời gian khởi động, nên không suy ra cho bộ test lớn.

*(98 từ)*

### Slide 12 · 9:05 - 9:55 · Kết luận

> Kết luận. Một, bài báo cho khung phân loại tốt nhưng kết luận về Selenium không có số đo. Hai, tự động hoá làm được đúng điều bài báo kỳ vọng: nhanh, lặp lại được và có bằng chứng. Ba, số đo của em cho thấy không có công cụ tốt nhất tuyệt đối: Selenium và Playwright nhanh hơn, Cypress và Playwright ít công viết hơn, nên chọn theo tiêu chí của dự án, đúng như chính bài báo đề nghị. Bốn, công cụ chỉ thực thi, chất lượng nằm ở thiết kế test case. Hạn chế của em là dữ liệu lưu trong bộ nhớ, mới chạy một trình duyệt và chưa có kiểm thử tải. Em xin chuyển sang phần demo.

*(123 từ)*

### Slide 13 · 9:55 - 10:00 · Tài liệu tham khảo

> Đây là tài liệu tham khảo và địa chỉ mã nguồn, trang evidence công khai. Báo cáo PDF có danh sách đầy đủ theo chuẩn trích dẫn.

*(27 từ)*

**Điểm phải chỉ chuột khi nói** (người chấm nhìn theo con trỏ):

- Slide 2: khung đỏ quanh số 0.
- Slide 7: cột SHIP-03 trong bảng quyết định.
- Slide 8: khung đỏ trong ảnh, rồi nhãn `SHIP-03 · step 3`, rồi dải đen dưới đáy.
- Slide 11: hai ô màu đỏ 66 và 6 trong bảng.

## 3. Phần B · Demo (mục tiêu 8:30 đến 9:30)

### Cảnh B1 · Quản lý yêu cầu trên Jira · 0:00 đến 1:00

**[MÀN HÌNH]** Tab 1, Jira board SEM.
**[THAO TÁC]** Chỉ Epic, mở story US01, chỉ các sub-task, mở một sub-task cho thấy phần mô tả.

> Em bắt đầu từ yêu cầu. Trên Jira, project SEM có một Epic. Dưới Epic là các user story, mỗi story là một nhóm chức năng: đăng nhập, danh mục, giỏ hàng, thanh toán. Trong mỗi story là các test case. Mỗi test case có mã riêng, kỹ thuật thiết kế, các điểm kiểm chứng và đường dẫn tới thư mục evidence. Mã này dùng xuyên suốt: trên Jira, trong tên test, và trong tên thư mục ảnh.

### Cảnh B2 · Mã nguồn trên GitHub · 1:00 đến 1:50

**[MÀN HÌNH]** Tab 2.
**[THAO TÁC]** Chỉ cây thư mục: `apps/web`, `cypress/e2e`, `evidence`, `docs`. Mở `cypress/e2e/04-cart.cy.ts`, cuộn tới `SHIP-03`. Mở tab Pull requests.

> Đây là mã nguồn. Thư mục apps/web là ứng dụng. Thư mục cypress/e2e có chín file test. Em mở test SHIP-03: tên test bắt đầu bằng đúng mã trên Jira. Mỗi dòng should là một phép kiểm chứng, và ngay sau đó là lệnh evidence để chụp bằng chứng. Thay đổi được đưa lên qua nhánh và pull request, tên nhánh có mã Jira.

### Cảnh B3 · Dạo qua ứng dụng · 1:50 đến 3:00

**[MÀN HÌNH]** Tab 3.
**[THAO TÁC]** Trang chủ → Shop → gõ `keyboard`, bấm Search → bấm Clear → đăng nhập `demo / demo123` → thêm Pulse Earbuds và 7-in-1 USB-C Hub → mở giỏ → nhập mã `SEMINAR10` → Proceed to checkout → điền nhanh → Place order.

> Đây là ứng dụng em tự xây, tên MiniShop. Có trang chủ, danh mục với tìm kiếm, lọc và sắp xếp. Em đăng nhập bằng tài khoản khách hàng, thêm hai sản phẩm, tổng đúng 100 đô nên được miễn phí vận chuyển. Bây giờ em nhập mã giảm 10 phần trăm: tổng còn 90, và phí vận chuyển 5 đô xuất hiện lại. Đây chính là test case SHIP-03 trong bảng quyết định lúc nãy. Em đặt hàng, đơn ở trạng thái PENDING.

### Cảnh B4 · Cypress chạy từng bước · 3:00 đến 4:30 · cảnh chính

**[MÀN HÌNH]** Terminal thứ hai, rồi cửa sổ Cypress.
**[THAO TÁC]** Gõ `npm run cy:open` → chọn E2E Testing → Chrome → bấm `04-cart.cy.ts`. Chờ chạy xong. Rê chuột lên các dòng lệnh của `SHIP-03` ở cột trái để cột phải hiện lại trạng thái trang ở bước đó.

> Giờ em cho Cypress chạy nhóm giỏ hàng. Trình duyệt tự thao tác: thêm hàng, tăng số lượng, nhập mã giảm giá. Mười bốn test case chạy trong khoảng mười giây. Điểm mạnh của Cypress là xem lại được từng bước: em rê chuột vào một lệnh thì bên phải hiện đúng trạng thái trang lúc đó. Mỗi lần thấy khung đỏ nháy lên là lúc lệnh evidence chụp ảnh.

### Cảnh B5 · Chạy toàn bộ bằng một lệnh · 4:30 đến 5:40

**[MÀN HÌNH]** Terminal.
**[THAO TÁC]** Đóng cửa sổ Cypress. Gõ `npm run cy:run`. Trong lúc chạy thì nói. Khi xong, chỉ bảng tổng kết.

> Khi làm thật thì không ai bấm từng file. Một lệnh chạy toàn bộ ở chế độ không giao diện, đúng như máy chủ CI sẽ chạy. Chín file test, bảy mươi tư test case. Kết quả: All specs passed, 74 trên 74, khoảng một phút.

*Mẹo dựng: đoạn chờ này dài khoảng 60 giây. Khi dựng tua nhanh 4 lần và chèn chữ "tua nhanh ×4", giữ nguyên tốc độ 5 giây cuối để thấy bảng tổng kết.*

### Cảnh B6 · Thư mục evidence và khung đỏ · 5:40 đến 7:00 · cảnh ăn điểm

**[MÀN HÌNH]** VS Code, rồi tab 4.
**[THAO TÁC]** Trong VS Code mở cây `evidence/` → `SHIP/SHIP-03/` cho thấy ba file ảnh đặt tên theo bước. Mở `evidence/API/API-02/login-wrong-password.json`. Sang tab 4: bấm nút lọc `AUTH`, bấm ảnh AUTH-02 để phóng to; bấm lọc `ADM`, cuộn tới ADM-07.

> Sau khi chạy, mọi bằng chứng nằm trong thư mục evidence, chia theo nhóm rồi theo mã test case. SHIP-03 có ba ảnh, tên file là số bước và nội dung kiểm chứng. Test case API thì không có giao diện nên bằng chứng là cặp yêu cầu và phản hồi: đây là đăng nhập sai mật khẩu, máy chủ trả mã 401.
>
> Đây là thư viện ảnh sinh tự động. Em mở AUTH-02: khung đỏ nằm đúng ở thông báo lỗi "Invalid username or password". Nhãn đỏ ghi mã test case và số bước, dải đen ghi tên test case và thời điểm chụp. Còn đây là ADM-07, bốn ảnh ứng với bốn trạng thái của đơn hàng. Tổng cộng 136 ảnh, không ảnh nào chỉnh tay.

*Mẹo dựng: phóng to 150% vào khung đỏ trong 2 giây ở mỗi ảnh.*

### Cảnh B7 · Báo cáo và video của Cypress · 7:00 đến 7:40

**[MÀN HÌNH]** Tab 5.
**[THAO TÁC]** Chỉ biểu đồ tròn, mở nhóm `CHK`, bấm một test để thấy các bước. Mở Finder tới `reports/videos`, phát 5 giây một video.

> Ngoài ảnh, Cypress sinh báo cáo HTML: biểu đồ đạt và rớt, thời gian từng test case. Mỗi file test còn có một video quay lại toàn bộ quá trình chạy, dùng để tìm nguyên nhân khi có test rớt.

### Cảnh B8 · Tích hợp liên tục · 7:40 đến 8:30

**[MÀN HÌNH]** Tab 6, rồi tab 7.
**[THAO TÁC]** Mở lần chạy xanh mới nhất → chỉ hai job `Cypress suite` và `Selenium vs Cypress vs Playwright` → cuộn xuống Summary thấy bảng so sánh → chỉ mục Artifacts. Sang tab 7.

> Mỗi lần em đẩy mã lên, GitHub Actions tự làm lại toàn bộ: cài đặt, build ứng dụng, chạy 74 test case. Một job thứ hai chạy phép so sánh ba công cụ và in bảng số đo ngay trong trang tổng kết. Bằng chứng và báo cáo được lưu thành tệp tải về, và trang evidence được xuất bản công khai ở địa chỉ này. Cô có thể mở xem mà không cần cài gì.

### Cảnh B9 · So sánh ba công cụ và kết · 8:30 đến 9:20

**[MÀN HÌNH]** VS Code, chia đôi: `compare/selenium/shop.test.mjs` bên trái, `compare/cypress/shop.cy.ts` bên phải.
**[THAO TÁC]** Chỉ các dòng `driver.wait` bên Selenium. Mở `docs/data/tool-comparison.md`.

> Cuối cùng là phép so sánh. Cùng một kịch bản mua hàng: bên trái viết bằng Selenium, em phải tự viết lệnh chờ ở từng bước. Bên phải là Cypress, không có lệnh chờ nào vì công cụ tự chờ. Số đo: Selenium 66 dòng, hai công cụ kia 36 dòng. Về thời gian, Selenium và Playwright khoảng 2 giây, Cypress khoảng 5 giây.
>
> Vậy câu trả lời cho câu hỏi ban đầu: không có công cụ tốt nhất tuyệt đối. Em xin hết phần demo. Em cảm ơn cô và các bạn đã theo dõi, em sẵn sàng nhận câu hỏi.

## 4. Dựng video

| Việc | Cách làm |
|---|---|
| Phần mềm | CapCut hoặc iMovie, đều miễn phí |
| Thứ tự | Phần A (slide) → thẻ chữ "PHẦN DEMO" 2 giây → Phần B |
| Cắt | Bỏ khoảng lặng trên 1 giây, bỏ đoạn nói vấp. Không cắt giữa một lệnh đang chạy |
| Tua nhanh | Chỉ đoạn chờ ở B5, tốc độ ×4, có chữ "tua nhanh ×4" |
| Phóng to | Vào khung đỏ ở B6; vào bảng tổng kết ở B5; vào bảng số đo ở B9 |
| Chữ trên màn hình | Góc trên trái mỗi cảnh ghi tên cảnh, ví dụ "B6 · Evidence". Font không chân, trắng trên nền đen mờ |
| Đồng hồ | Phần A phải dưới 10:00, phần B dưới 10:00. Kiểm tra trên timeline trước khi xuất |
| Âm thanh | Chuẩn hoá âm lượng; không nhạc nền hoặc để dưới mức nghe rõ |
| Xuất | MP4, H.264, 1080p, 30 fps. Tên file `22503634_QuanTrungThanh_Seminar_KTPM.mp4` |
| Kiểm tra | Xem lại toàn bộ một lần ở tốc độ thường: chữ đọc được, tiếng rõ, không lộ thông báo hay mật khẩu thật |

## 5. Đối chiếu thang điểm

Thang điểm lấy từ tài liệu "Nội dung và hình thức seminar" của môn học.

| Tiêu chí | Điểm | Phần của bài đáp ứng |
|---|---|---|
| Báo cáo theo ISO 5966, PDF, có tài liệu tham khảo rõ ràng | 6 | `nop-bai/…BaoCao_Seminar_KTPM.pdf`: bìa, tóm tắt, mục lục có số trang, danh mục bảng hình, 6 chương, 10 tài liệu tham khảo, 3 phụ lục |
| PowerPoint bố cục, nội dung rõ ràng | (trong 6) | 13 slide, mỗi slide một ý, có hình hoặc số liệu |
| Trình bày tối đa 10 phút | 4 | Phần A, có mốc thời gian từng slide |
| Demo tối đa 10 phút (khuyến khích) | (trong 4) | Phần B, 9 cảnh |
| Trình bày bằng tiếng Anh | +1 | Không thực hiện |

**Việc phải tự làm để giữ điểm:** nộp đúng hạn (trễ mỗi ngày trừ 1 điểm), ghi đúng họ tên và mã số sinh viên, có mặt khi báo cáo trực tuyến.

## 6. Câu hỏi có thể bị hỏi

| Câu hỏi | Ý trả lời |
|---|---|
| Vì sao chọn Cypress khi nó chậm nhất? | Tiêu chí của đề tài là bằng chứng và khả năng trình bày: Cypress có sẵn chụp ảnh, video, xem lại từng bước. Chậm hơn chủ yếu do khởi động, đã nêu trong hạn chế. |
| Vì sao không kiểm thử một trang web thật? | Tự xây thì chủ động yêu cầu nghiệp vụ và dữ liệu, đặt lại được trạng thái trước mỗi test, và không gây tải lên hệ thống của người khác. |
| 74 test đều đạt thì có ý nghĩa gì? | Bộ test là lưới an toàn hồi quy. Giá trị của nó là phát hiện khi một thay đổi làm hỏng chức năng cũ. Trong số đó có test negative: hệ thống phải từ chối đúng cách. |
| Test có phụ thuộc nhau không? | Không. Trước mỗi test, dữ liệu về trạng thái gốc qua `POST /api/test/reset`. |
| Giao diện đổi thì test có gãy không? | Phần tử được định vị bằng `data-testid`, không theo chữ hay bố cục, theo kết quả của Leotta mà chính bài báo dẫn. |
| Kết luận của bài báo sai à? | Không sai vào năm 2014, nhưng không có số đo. Năm 2026 Selenium vẫn nhanh và là chuẩn W3C, chỉ là không còn là lựa chọn duy nhất. |
| Phép so sánh có công bằng không? | Cùng kịch bản, cùng ngôn ngữ, cùng bộ định vị, cùng máy. Giới hạn: 3 kịch bản, 5 lần chạy, nên chỉ nói về bộ test nhỏ. |

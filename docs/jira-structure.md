# Cấu trúc quản lý test trên Jira

Mô phỏng đúng cách tổ chức trong seminar: **Epic → User Story → Test case (sub-task)**.

## Đã tạo thật trên Jira

Project **seminar-testing** (key `SEM`) trên `quantrungthanh73.atlassian.net`.
Mở board: https://quantrungthanh73.atlassian.net/jira/software/projects/SEM/boards

| Jira key | Loại | Tên |
|---|---|---|
| SEM-1 | Epic | Automation Testing Seminar |
| SEM-2 | Story | US01 - Login function |
| SEM-3 | Story | US02 - View products |
| SEM-4 | Story | US03 - Add to cart |
| SEM-5 | Story | US04 - Checkout |
| SEM-6 | Sub-task | ATS7 - Verify login successful |
| SEM-7 | Sub-task | ATS8 - Verify login fail (locked out) |
| SEM-8 | Sub-task | ATS8b - Verify login fail (invalid) |
| SEM-9 | Sub-task | ATS9 - Verify product list displayed |
| SEM-10 | Sub-task | ATS12 - Add product to cart |
| SEM-11 | Sub-task | ATS15 - Verify checkout successful (e2e) |

## Epic

> **Automation Testing Seminar** — Xây dựng quy trình kiểm thử tự động end-to-end cho website saucedemo.com.

## User Story & Test case

| User Story | Test case (key) | Mô tả | Loại | File test |
|---|---|---|---|---|
| **US01 - Login function** | ATS7  | Verify login successful | Positive | `tests/login.spec.js` |
|                           | ATS8  | Verify login fail (locked out user) | Negative | `tests/login.spec.js` |
|                           | ATS8b | Verify login fail (sai thông tin) | Negative | `tests/login.spec.js` |
| **US02 - View products**  | ATS9  | Verify product list hiển thị đủ 6 sản phẩm | Positive | `tests/products.spec.js` |
| **US03 - Add to cart**    | ATS12 | Verify thêm sản phẩm cập nhật giỏ hàng | Positive | `tests/cart.spec.js` |
| **US04 - Checkout**       | ATS15 | Verify checkout thành công (end-to-end) | Positive | `tests/checkout.spec.js` |

## Các field nên điền trên mỗi test case (sub-task)

- **Summary**: ví dụ "ATS7 - Verify login successful"
- **Description / Test steps**: các bước thực hiện
- **Expected result**: kết quả mong đợi
- **Priority**: High / Medium / Low
- **Status**: To Do → In Progress → Done
- **Labels**: `automation`, `regression`
- (Khi demo) đính kèm **screenshot/report** từ Playwright làm evidence.

## Traceability (truy vết)

Mỗi nhánh Git / commit đặt kèm key Jira để liên kết code ↔ yêu cầu:

```
git checkout -b ATS7-login-successful
git commit -m "ATS7 - add login successful test"
```

Branch chứa key → trên Jira thấy ngay commit liên quan → chứng minh test case đã được tự động hóa.

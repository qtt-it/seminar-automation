# Quản lý test trên Jira

Project **seminar-testing** (key `SEM`) tại `quantrungthanh73.atlassian.net`.
Board: https://quantrungthanh73.atlassian.net/jira/software/projects/SEM/boards

Cấu trúc: **Epic → User story → Test case (sub-task)**.

## Đã có trên Jira

| Key | Loại | Tên trên Jira | Mã test case hiện tại |
|---|---|---|---|
| SEM-1 | Epic | Automation Testing Seminar | |
| SEM-2 | Story | US01 - Login function | nhóm AUTH |
| SEM-3 | Story | US02 - View products | nhóm CAT |
| SEM-4 | Story | US03 - Add to cart | nhóm CART |
| SEM-5 | Story | US04 - Checkout | nhóm CHK |
| SEM-6 | Sub-task | ATS7 - Verify login successful | AUTH-01 |
| SEM-7 | Sub-task | ATS8 - Verify login fail (locked out) | AUTH-02 |
| SEM-8 | Sub-task | ATS8b - Verify login fail (invalid) | AUTH-03 |
| SEM-9 | Sub-task | ATS9 - Verify product list displayed | CAT-01 |
| SEM-10 | Sub-task | ATS12 - Add product to cart | CART-01 |
| SEM-11 | Sub-task | ATS15 - Verify checkout successful (e2e) | CHK-01 |

Sáu sub-task này mang mã cũ `ATS…`. Nên sửa tiêu đề cho khớp mã mới ở cột cuối. Riêng SEM-7: tiêu đề ghi "locked out" nhưng test thực tế là sai mật khẩu; test tài khoản bị khoá là AUTH-04.

## Chưa có trên Jira: import bằng CSV

Bộ test hiện có 74 test case thuộc 11 user story. Phần chưa có trên Jira (7 story mới và 68 test case) nằm trong [jira-import.csv](jira-import.csv), sinh tự động bằng `npm run evidence`.

Cách import:

1. Jira → biểu tượng bánh răng → **System** → **External system import** → **CSV**.
2. Chọn `docs/jira-import.csv`, project đích `SEM`.
3. Ghép cột: `Issue Id` → Issue Id, `Parent Id` → Parent Id, `Parent` → Parent, `Issue Type`, `Summary`, `Description`, `Priority`, `Labels`.
4. Chạy import, rồi mở board kiểm tra.

Cách đọc file: dòng `Story` có `Parent` là `SEM-1` (Epic). Dòng `Sub-task` thuộc story mới thì trỏ tới story đó qua `Parent Id`; thuộc story đã có thì ghi thẳng key (`SEM-2` … `SEM-5`) ở cột `Parent`.

Sau khi import, điền key Jira mới vào `scripts/catalogue.mjs` rồi chạy lại `npm run evidence` để ma trận truy vết hiện đủ key.

## Mỗi test case trên Jira có gì

- **Summary:** mã và tên, ví dụ `SHIP-03 - A discount that drops the order below $100 brings shipping back`.
- **Description:** kỹ thuật thiết kế, loại positive hay negative, file test, các điểm kiểm chứng, thư mục evidence, kết quả lần chạy gần nhất.
- **Priority**, **Labels** `automation`, `regression`.
- Khi demo: đính kèm ảnh trong `evidence/<NHÓM>/<MÃ>/` vào issue.

## Truy vết với Git

Tên nhánh và commit mang key Jira để Jira tự liên kết với mã:

```
git checkout -b feature/SEM-12-cypress-multipage-suite
git commit -m "SEM-12 Add Cypress suite with annotated evidence"
```

Ma trận đầy đủ từ story tới kết quả: [traceability-matrix.md](traceability-matrix.md).

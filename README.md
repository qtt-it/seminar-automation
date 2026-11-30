# Seminar - Kiểm thử web tự động và các công cụ

**Môn Kiểm thử phần mềm.** Đề tài dựa trên bài báo **Sharma & Angmo (2014), *Web based Automation Testing and Tools*** (IJCSIT 5(1), 908–912). Repo này là phần **demo minh họa** cho báo cáo.

Dự án demo quy trình kiểm thử tự động hoàn chỉnh: **quản lý yêu cầu (Jira) → viết automation test (Playwright) → quản lý code (GitHub) → chạy CI (GitHub Actions) → sinh report + screenshot**.

Website dùng để test: **https://www.saucedemo.com** (trang demo công khai của Sauce Labs).

## Công nghệ

| Thành phần | Công cụ |
|---|---|
| Ngôn ngữ | JavaScript (Node.js) |
| Automation framework | Playwright Test |
| Quản lý test case / yêu cầu | Jira Cloud |
| Quản lý source code | GitHub |
| CI/CD | GitHub Actions |
| Report | Playwright HTML report + screenshot |

## Cấu trúc thư mục

```
seminar-automation/
├── data/users.js            # Dữ liệu test (tài khoản, thông tin checkout)
├── pages/                   # Page Object Model - mỗi trang 1 file
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
├── tests/                   # Các test case
│   ├── login.spec.js        # ATS7, ATS8  - đăng nhập
│   ├── products.spec.js     # ATS9        - danh sách sản phẩm
│   ├── cart.spec.js         # ATS12       - thêm vào giỏ
│   └── checkout.spec.js     # ATS15       - thanh toán (end-to-end)
├── .github/workflows/playwright.yml   # CI chạy test tự động
├── playwright.config.js     # Cấu hình: headless, screenshot, report
├── docs/                    # Jira, slide, hướng dẫn quay video
└── package.json
```

## Cài đặt (chạy 1 lần)

Cần cài **Node.js 18 trở lên** trước (https://nodejs.org).

```bash
npm install
npx playwright install --with-deps chromium
```

## Chạy test

```bash
npm test                 # chạy toàn bộ test (headless)
npm run test:headed      # chạy và xem trình duyệt thật (dùng khi quay video demo)
npm run test:login       # chạy riêng nhóm login
npm run test:checkout    # chạy riêng luồng checkout
```

## Xem report

```bash
npm run report
```

Report HTML nằm ở thư mục `playwright-report/`, screenshot/video/trace nằm ở `test-results/`.

## Ánh xạ test case <-> Jira

Xem chi tiết ở [docs/jira-structure.md](docs/jira-structure.md).

## Tài liệu seminar

- **Báo cáo học thuật (bản thảo, bám bài báo #17)**: [docs/report.md](docs/report.md)
- Dàn ý slide: [docs/slide-outline.md](docs/slide-outline.md)
- **Lời thoại quay video (đọc theo từng cảnh)**: [docs/demo-script.md](docs/demo-script.md)
- Hướng dẫn quay video seminar: [docs/recording-guide.md](docs/recording-guide.md)

## Kết quả test

6/6 test case pass (login, products, cart, checkout) — chạy `npm test` để tự kiểm chứng.

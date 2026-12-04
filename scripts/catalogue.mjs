// Test catalogue metadata that is not in the spec files: which user story a
// module belongs to, the design technique behind each case, and its priority.
// Titles, steps and results are read from the specs and the last run.

export const MODULES = {
  AUTH: { story: "US01", name: "Sign in and sign out", vi: "Đăng nhập, đăng xuất", jira: "SEM-2", spec: "01-auth.cy.ts" },
  REG: { story: "US05", name: "Create an account", vi: "Đăng ký tài khoản", jira: "", spec: "02-register.cy.ts" },
  CAT: { story: "US02", name: "Browse the catalogue", vi: "Xem, tìm, lọc sản phẩm", jira: "SEM-3", spec: "03-catalogue.cy.ts" },
  CART: { story: "US03", name: "Shopping cart", vi: "Giỏ hàng, mã giảm giá", jira: "SEM-4", spec: "04-cart.cy.ts" },
  SHIP: { story: "US06", name: "Shipping fee rules", vi: "Quy tắc phí vận chuyển", jira: "", spec: "04-cart.cy.ts" },
  CHK: { story: "US04", name: "Checkout", vi: "Thanh toán", jira: "SEM-5", spec: "05-checkout.cy.ts" },
  ORD: { story: "US07", name: "Order history and cancellation", vi: "Lịch sử, huỷ đơn hàng", jira: "", spec: "06-orders.cy.ts" },
  ACC: { story: "US08", name: "Profile", vi: "Hồ sơ cá nhân", jira: "", spec: "06-orders.cy.ts" },
  ADM: { story: "US09", name: "Back office", vi: "Trang quản trị", jira: "", spec: "07-admin.cy.ts" },
  API: { story: "US10", name: "Service contract", vi: "Hợp đồng API", jira: "", spec: "08-api.cy.ts" },
  NAV: { story: "US11", name: "Navigation and layout", vi: "Điều hướng, giao diện", jira: "", spec: "09-navigation.cy.ts" },
};

// Techniques as taught in the course (weeks 4-7).
const EP = "Phân hoạch tương đương";
const BVA = "Giá trị biên";
const DT = "Bảng quyết định";
const ST = "Chuyển trạng thái";
const UC = "Kịch bản sử dụng";
const EG = "Đoán lỗi";

// [technique, type (P positive / N negative), priority, legacy id from the first version of the suite, existing Jira key]
export const CASES = {
  "AUTH-01": [UC, "P", "High", "ATS7", "SEM-6"], "AUTH-02": [EP, "N", "High", "ATS8", "SEM-7"], "AUTH-03": [EP, "N", "High", "ATS8b", "SEM-8"],
  "AUTH-04": [ST, "N", "High"], "AUTH-05": [EP, "N", "Medium"], "AUTH-06": [UC, "P", "High"], "AUTH-07": [ST, "P", "High"], "AUTH-08": [UC, "P", "Low"], "AUTH-09": [ST, "N", "High"],
  "REG-01": [UC, "P", "High"], "REG-02": [EP, "N", "Medium"], "REG-03": [BVA, "N", "High"], "REG-04": [BVA, "P", "High"], "REG-05": [EP, "N", "Medium"], "REG-06": [EP, "N", "Medium"], "REG-07": [EG, "N", "Medium"],
  "CAT-01": [UC, "P", "High", "ATS9", "SEM-9"], "CAT-02": [EP, "P", "High"], "CAT-03": [EP, "N", "Medium"], "CAT-04": [EP, "P", "Medium"], "CAT-05": [UC, "P", "Medium"], "CAT-06": [UC, "P", "Low"],
  "CAT-07": [UC, "P", "High"], "CAT-08": [BVA, "N", "High"], "CAT-09": [BVA, "N", "High"], "CAT-10": [EG, "N", "Low"], "CAT-11": [UC, "N", "Medium"],
  "CART-01": [UC, "P", "High", "ATS12", "SEM-10"], "CART-02": [UC, "P", "High"], "CART-03": [BVA, "N", "Medium"], "CART-04": [BVA, "N", "High"], "CART-05": [UC, "P", "Medium"],
  "CART-06": [EP, "P", "High"], "CART-07": [EP, "N", "Medium"], "CART-08": [EP, "N", "Medium"], "CART-09": [EG, "P", "Low"], "CART-10": [EG, "P", "Medium"],
  "SHIP-01": [BVA, "P", "High"], "SHIP-02": [BVA, "P", "High"], "SHIP-03": [DT, "P", "High"], "SHIP-04": [DT, "P", "Medium"],
  "CHK-01": [UC, "P", "High", "ATS15", "SEM-11"], "CHK-02": [EP, "N", "High"], "CHK-03": [BVA, "N", "Medium"], "CHK-04": [BVA, "N", "Medium"], "CHK-05": [EP, "P", "Medium"], "CHK-06": [EG, "N", "Medium"], "CHK-07": [BVA, "P", "High"],
  "ORD-01": [UC, "P", "High"], "ORD-02": [ST, "P", "High"], "ORD-03": [ST, "N", "High"], "ORD-04": [EG, "N", "High"], "ORD-05": [EG, "P", "Low"],
  "ACC-01": [UC, "P", "Medium"], "ACC-02": [EP, "N", "Low"], "ACC-03": [EP, "N", "Low"],
  "ADM-01": [EP, "N", "High"], "ADM-02": [UC, "P", "Medium"], "ADM-03": [UC, "P", "High"], "ADM-04": [BVA, "N", "High"], "ADM-05": [UC, "P", "Medium"], "ADM-06": [UC, "P", "Medium"],
  "ADM-07": [ST, "P", "High"], "ADM-08": [ST, "N", "High"], "ADM-09": [ST, "P", "Medium"],
  "API-01": [EP, "P", "High"], "API-02": [EP, "N", "High"], "API-03": [UC, "P", "Medium"], "API-04": [EP, "N", "High"], "API-05": [EG, "N", "Medium"], "API-06": [EP, "N", "High"],
  "NAV-01": [EG, "N", "Low"], "NAV-02": [UC, "P", "Medium"], "NAV-03": [UC, "P", "Low"],
};

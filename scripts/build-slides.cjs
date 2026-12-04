// Builds the seminar deck (nop-bai/*.pptx) with pptxgenjs. Numbers come from
// docs/data, the same files the report reads. Usage: node scripts/build-slides.cjs <path to apply_theme.js>
const fs = require("node:fs");
const pptxgen = require("pptxgenjs");

const run = JSON.parse(fs.readFileSync("docs/data/last-run.json", "utf8"));
const cmp = JSON.parse(fs.readFileSync("docs/data/tool-comparison.json", "utf8"));
const OUT = "nop-bai/22503634_QuanTrungThanh_Slide_Seminar_KTPM.pptx";

const THEME = {
  name: "MiniShop Evidence",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: { dk1: "1B1A17", lt1: "FFFFFF", dk2: "0B4A40", lt2: "EEF4F2", accent1: "0F6B5C", accent2: "E11D1D", accent3: "B7791F", accent4: "4A3B7C", accent5: "1F4B73", accent6: "6B665C", hlink: "0F6B5C", folHlink: "4A3B7C" },
};

(async () => {
  const { CASES, MODULES } = await import("./catalogue.mjs");
  const tests = run.tests.map((t) => ({ ...t, id: t.title.split(" ")[0], module: t.title.split("-")[0] }));
  const total = tests.length;
  const passed = tests.filter((t) => t.state === "passed").length;
  const secs = Math.round(run.totalDuration / 1000);
  let shots = 0;
  for (const t of tests) shots += fs.readdirSync(`evidence/${t.module}/${t.id}`).filter((f) => f.endsWith(".png")).length;
  const tech = {};
  for (const c of Object.values(CASES)) tech[c[0]] = (tech[c[0]] ?? 0) + 1;
  const techRows = Object.entries(tech).sort((a, b) => b[1] - a[1]);
  const tool = (n) => cmp.rows.find((r) => r.tool.startsWith(n));
  const vi = (n) => String(n).replace(".", ",");

  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9";
  pres.title = "Kiểm thử web tự động và các công cụ";
  pres.author = "Quan Trung Thành";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  const C = pres.SchemeColor;
  const FOOT = "Seminar Kiểm thử phần mềm · Đề tài 17 · Quan Trung Thành 22503634";

  pres.defineSlideMaster({
    title: "DARK", background: { color: THEME.colors.dk2 },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 1.5, w: 8.8, h: 1.6, fontSize: 38, bold: true, color: C.background1, align: "left", valign: "top" }, text: "" } },
      { placeholder: { options: { name: "body", type: "body", x: 0.6, y: 3.2, w: 8.8, h: 1.6, fontSize: 16, color: C.background2, align: "left", valign: "top" }, text: "" } },
    ],
  });
  pres.defineSlideMaster({
    title: "CONTENT", background: { color: THEME.colors.lt1 },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.3, w: 9, h: 0.8, fontSize: 28, bold: true, color: C.text2, align: "left", valign: "middle" }, text: "" } },
      { text: { text: FOOT, options: { x: 0.5, y: 5.2, w: 7.5, h: 0.3, fontSize: 10, color: C.accent6, margin: 0 } } },
    ],
    slideNumber: { x: 9.0, y: 5.2, w: 0.5, h: 0.3, fontSize: 10, color: C.accent6, align: "right" },
  });

  const T = (s, text, o) => s.addText(text, { isTextBox: true, margin: 0, ...o });
  // The deck's motif: the red evidence box the test suite draws on screenshots.
  const redBox = (s, x, y, w, h, tag) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.06, fill: { type: "none" }, line: { color: C.accent2, width: 2.25 }, objectName: "Evidence box" });
    if (tag) s.addText(tag, { isTextBox: true, x, y: y - 0.27, w: Math.max(1.3, tag.length * 0.105), h: 0.25, fontSize: 10, bold: true, color: C.background1, fill: { color: C.accent2 }, align: "center", valign: "middle", margin: 0, objectName: "Evidence tag" });
  };
  const card = (s, x, y, w, h, fill = C.background2) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: fill }, line: { type: "none" } });
  const stat = (s, x, y, w, big, label, color = C.accent1) => {
    T(s, big, { x, y, w, h: 0.9, fontSize: 48, bold: true, color, fontFace: THEME.headFontFace, valign: "middle" });
    T(s, label, { x, y: y + 0.9, w, h: 0.55, fontSize: 14, color: C.text1, valign: "top" });
  };
  const content = (title, section) => { const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: section }); s.addText(title, { placeholder: "title" }); return s; };

  // 1 ----------------------------------------------------------------------
  pres.addSection({ title: "Mở đầu" });
  let s = pres.addSlide({ masterName: "DARK", sectionTitle: "Mở đầu" });
  T(s, "SEMINAR MÔN KIỂM THỬ PHẦN MỀM · ĐỀ TÀI SỐ 17", { x: 0.6, y: 0.7, w: 8.8, h: 0.35, fontSize: 14, bold: true, color: C.background2, charSpacing: 2 });
  s.addText("Kiểm thử web tự động và các công cụ", { placeholder: "title" });
  s.addText([
    { text: "Từ bài báo “Web based Automation Testing and Tools” (Sharma và Angmo, 2014) đến thực nghiệm với Cypress, Selenium, Playwright", options: { breakLine: true } },
    { text: " ", options: { breakLine: true } },
    { text: "Sinh viên: Quan Trung Thành · MSSV 22503634", options: { breakLine: true, bold: true } },
    { text: "Giảng viên: Nguyễn Thị Thu Dự · Học kỳ 2671 · Tháng 12/2026" },
  ], { placeholder: "body" });
  s.addNotes("Kính chào cô và các bạn. Em là Quan Trung Thành, mã số sinh viên 22503634. Em trình bày đề tài số 17: Kiểm thử web tự động và các công cụ, dựa trên bài báo của Sharma và Angmo năm 2014. Em làm cá nhân theo sự đồng ý của cô. Bài gồm hai phần: mười phút trình bày, sau đó là demo.");

  // 2 ----------------------------------------------------------------------
  s = content("Bài báo đặt vấn đề gì, và em hỏi lại điều gì", "Mở đầu");
  stat(s, 0.5, 1.35, 2.7, "40-70%", "quá trình phát triển phần mềm là kiểm thử, theo bài báo [1]");
  stat(s, 3.55, 1.35, 2.7, "10", "công cụ kiểm thử tự động được bài báo khảo sát");
  stat(s, 6.6, 1.35, 2.9, "0", "số đo thực nghiệm đi kèm kết luận “Selenium là tốt nhất”", C.accent2);
  card(s, 0.5, 3.5, 9, 1.35);
  T(s, [{ text: "Câu hỏi của bài seminar", options: { bold: true, color: C.accent1, breakLine: true } }, { text: "Sau 12 năm, trên cùng một bộ kịch bản và có số đo, kết luận của bài báo còn đúng đến đâu?" }], { x: 0.75, y: 3.62, w: 8.5, h: 1.1, fontSize: 18, color: C.text1, valign: "middle" });
  redBox(s, 6.45, 1.3, 3.1, 1.75, "Khoảng trống của bài báo");
  s.addNotes("Bài báo nêu kiểm thử chiếm trung bình 40 đến 70 phần trăm quá trình phát triển, nên tự động hoá là cách giảm chi phí. Các tác giả khảo sát mười công cụ và kết luận Selenium là công cụ tốt nhất. Nhưng bài báo không có một số đo nào cho kết luận đó. Vì vậy câu hỏi của em là: sau 12 năm, nếu đo thật trên cùng một bộ kịch bản thì kết luận đó còn đúng đến đâu.");

  // 3 ----------------------------------------------------------------------
  pres.addSection({ title: "Bài báo nguồn" });
  s = content("Bài báo phân loại kiểm thử theo ba cặp", "Bài báo nguồn");
  const cols = [
    ["Tĩnh và động", "Tĩnh: không chạy chương trình, ngăn lỗi (verification).", "Động: chạy chương trình với test case, tìm lỗi (validation)."],
    ["Hộp đen, trắng, xám", "Hộp đen: chỉ dựa trên kỳ vọng bên ngoài.", "Hộp trắng: biết cấu trúc bên trong. Hộp xám: biết một phần."],
    ["Thủ công và tự động", "Thủ công: người thực hiện, chậm, dễ sai.", "Tự động: viết script, công cụ chạy; nhanh, lặp lại được, tin cậy hơn."],
  ];
  cols.forEach(([h, a, b], i) => {
    const x = 0.5 + i * 3.08;
    card(s, x, 1.35, 2.85, 2.6);
    T(s, h, { x: x + 0.2, y: 1.5, w: 2.45, h: 0.45, fontSize: 18, bold: true, color: C.text2 });
    T(s, [{ text: a, options: { breakLine: true } }, { text: " ", options: { breakLine: true, fontSize: 6 } }, { text: b }], { x: x + 0.2, y: 2.0, w: 2.45, h: 1.85, fontSize: 14, color: C.text1, valign: "top" });
  });
  T(s, [{ text: "Phần thực nghiệm của em: ", options: { bold: true } }, { text: "kiểm thử động, hộp đen, tự động.", options: { bold: true, color: C.accent2 } }], { x: 0.5, y: 4.3, w: 9, h: 0.45, fontSize: 18, color: C.text1, valign: "middle" });
  s.addNotes("Phần đầu bài báo phân loại kiểm thử theo ba cặp. Tĩnh là không chạy chương trình, động là chạy chương trình với test case. Hộp đen chỉ nhìn từ bên ngoài, hộp trắng biết cấu trúc bên trong, hộp xám biết một phần. Thủ công là con người thao tác, tự động là viết script cho công cụ chạy. Theo cách phân loại này, phần thực nghiệm của em là kiểm thử động, hộp đen và tự động.");

  // 4 ----------------------------------------------------------------------
  s = content("Mười công cụ và kết luận của bài báo", "Bài báo nguồn");
  const tools = [["Selenium", "Mã nguồn mở"], ["Watir", "Mã nguồn mở"], ["FitNesse", "Mã nguồn mở"], ["TestNG", "Mã nguồn mở"], ["HP QTP", "Thương mại"], ["TestComplete", "Thương mại"], ["LoadRunner", "Thương mại"], ["TOSCA", "Thương mại"], ["SilkTest", "Thương mại"], ["WinRunner", "Thương mại"]];
  tools.forEach(([n, lic], i) => {
    const x = 0.5 + (i % 5) * 1.83, y = 1.4 + Math.floor(i / 5) * 0.95;
    card(s, x, y, 1.68, 0.8, lic === "Thương mại" ? C.background2 : C.accent1);
    T(s, [{ text: n, options: { bold: true, fontSize: 14, breakLine: true } }, { text: lic, options: { fontSize: 10 } }], { x, y, w: 1.68, h: 0.8, align: "center", valign: "middle", color: lic === "Thương mại" ? C.text1 : C.background1 });
  });
  redBox(s, 0.44, 1.34, 1.8, 0.92, "Kết luận của bài báo");
  T(s, "“Selenium is the best available automation tool for web applications till now.”", { x: 0.5, y: 3.5, w: 9, h: 0.6, fontSize: 18, italic: true, color: C.text2, valign: "middle" });
  T(s, "Tiêu chí chọn công cụ bài báo nêu: dễ tích hợp, chi phí và hiệu năng, tương thích với ứng dụng.", { x: 0.5, y: 4.2, w: 9, h: 0.6, fontSize: 14, color: C.text1, valign: "top" });
  s.addNotes("Bảng bốn của bài báo so sánh mười công cụ: bốn công cụ mã nguồn mở là Selenium, Watir, FitNesse, TestNG, và sáu công cụ thương mại. Tiêu chí chọn công cụ mà bài báo nêu là dễ tích hợp, chi phí và hiệu năng, và tương thích với ứng dụng. Kết luận nguyên văn: Selenium là công cụ tự động hoá tốt nhất cho ứng dụng web cho đến nay.");

  // 5 ----------------------------------------------------------------------
  s = content("Đánh giá: điều còn đúng và điều đã cũ", "Bài báo nguồn");
  card(s, 0.5, 1.35, 4.35, 2.15);
  T(s, "Còn giá trị", { x: 0.7, y: 1.45, w: 3.9, h: 0.4, fontSize: 18, bold: true, color: C.accent1 });
  T(s, [{ text: "Khung phân loại kiểm thử", options: { bullet: true, breakLine: true } }, { text: "Tiêu chí chọn công cụ", options: { bullet: true, breakLine: true } }, { text: "Định vị phần tử bằng ID, tách thao tác trang khỏi test (Leotta, 2013)", options: { bullet: true } }], { x: 0.7, y: 1.9, w: 3.95, h: 1.5, fontSize: 14, color: C.text1, valign: "top", paraSpaceAfter: 4 });
  card(s, 5.15, 1.35, 4.35, 2.15);
  T(s, "Hạn chế", { x: 5.35, y: 1.45, w: 3.9, h: 0.4, fontSize: 18, bold: true, color: C.accent2 });
  T(s, [{ text: "Kết luận không có thực nghiệm", options: { bullet: true, breakLine: true } }, { text: "So cả công cụ tải và khung unit test với công cụ điều khiển trình duyệt", options: { bullet: true, breakLine: true } }, { text: "WinRunner: lời mô tả và Bảng IV không khớp", options: { bullet: true } }], { x: 5.35, y: 1.9, w: 3.95, h: 1.5, fontSize: 14, color: C.text1, valign: "top", paraSpaceAfter: 4 });
  const tl = [["2014", "Bài báo: Selenium IDE, RC, WebDriver, Grid"], ["2017", "Cypress: chạy trong trình duyệt, tự chờ"], ["2018", "WebDriver thành Khuyến nghị W3C"], ["2020", "Playwright của Microsoft"]];
  s.addShape(pres.shapes.LINE, { x: 0.9, y: 4.0, w: 8.2, h: 0, line: { color: C.accent6, width: 1.5 } });
  tl.forEach(([y, t], i) => {
    const x = 0.5 + i * 2.3;
    s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: 3.9, w: 0.2, h: 0.2, fill: { color: i === 0 ? C.accent2 : C.accent1 }, line: { type: "none" } });
    T(s, [{ text: y, options: { bold: true, fontSize: 14, breakLine: true } }, { text: t, options: { fontSize: 11 } }], { x, y: 4.15, w: 2.15, h: 0.85, color: C.text1, valign: "top" });
  });
  s.addNotes("Em đánh giá bài báo ở hai mặt. Điều còn giá trị: khung phân loại, tiêu chí chọn công cụ, và hai kết quả được dẫn của Leotta về định vị phần tử bằng ID và tách thao tác trang khỏi test, em áp dụng cả hai. Hạn chế: kết luận không có thực nghiệm; bảng so sánh trộn công cụ kiểm thử tải và khung unit test với công cụ điều khiển trình duyệt; và có chỗ không khớp, ví dụ WinRunner. Sau 2014, Cypress ra đời năm 2017, WebDriver thành chuẩn W3C năm 2018, Playwright năm 2020. Bài báo không có các công cụ này.");

  // 6 ----------------------------------------------------------------------
  pres.addSection({ title: "Thực nghiệm" });
  s = content("Hệ thống được kiểm thử: MiniShop, tự xây", "Thực nghiệm");
  s.addImage({ path: "evidence/CAT/CAT-01/01-12-products-counted.png", x: 0.5, y: 1.35, w: 5.6, h: 3.15, altText: "Trang danh mục sản phẩm của MiniShop với khung đỏ evidence" });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.35, w: 5.6, h: 3.15, fill: { type: "none" }, line: { color: C.accent6, width: 0.75 } });
  [["14", "màn hình"], ["17", "đường dẫn API"], ["2", "vai trò: khách, admin"]].forEach(([b, l], i) => {
    const y = 1.35 + i * 1.08;
    card(s, 6.4, y, 3.1, 0.95);
    T(s, b, { x: 6.55, y, w: 1.0, h: 0.95, fontSize: 36, bold: true, color: C.accent1, fontFace: THEME.headFontFace, valign: "middle" });
    T(s, l, { x: 7.55, y, w: 1.85, h: 0.95, fontSize: 14, color: C.text1, valign: "middle" });
  });
  T(s, "Next.js + TypeScript. Quy tắc nghiệp vụ đặt có chủ đích: mật khẩu từ 8 ký tự, tối đa 10 sản phẩm mỗi dòng, miễn phí ship từ 100 USD, khoá tài khoản sau 3 lần sai, vòng đời đơn hàng 5 trạng thái.", { x: 0.5, y: 4.58, w: 9, h: 0.55, fontSize: 12, color: C.accent6, valign: "top" });
  s.addNotes("Để kiểm chứng, em không kiểm thử trang web của người khác mà tự xây một ứng dụng bán hàng tên MiniShop bằng Next.js. Ứng dụng có 14 màn hình, 17 đường dẫn API và hai vai trò là khách hàng và quản trị. Em cố ý đặt các quy tắc nghiệp vụ có biên rõ ràng, ví dụ miễn phí vận chuyển từ 100 đô, khoá tài khoản sau ba lần sai mật khẩu, để áp dụng đúng các kỹ thuật thiết kế test case đã học.");

  // 7 ----------------------------------------------------------------------
  s = content(`${total} test case, thiết kế bằng kỹ thuật đã học`, "Thực nghiệm");
  s.addChart(pres.charts.BAR, [{ name: "Số test case", labels: techRows.map((r) => r[0]), values: techRows.map((r) => r[1]) }], {
    x: 0.4, y: 1.3, w: 4.9, h: 3.6, barDir: "bar", chartColors: [THEME.colors.accent1], showValue: true, dataLabelPosition: "outEnd", dataLabelFontSize: 12, dataLabelFontFace: "+mn-lt", dataLabelColor: THEME.colors.dk1,
    catAxisLabelFontSize: 12, catAxisLabelFontFace: "+mn-lt", catAxisLabelColor: THEME.colors.dk1, catAxisOrientation: "maxMin", valAxisHidden: true, valGridLine: { style: "none" }, catGridLine: { style: "none" }, showLegend: false,
    showTitle: true, title: "Số test case theo kỹ thuật thiết kế", titleFontSize: 13, titleFontFace: "+mn-lt", titleColor: THEME.colors.dk1,
  });
  T(s, "Bảng quyết định phí vận chuyển", { x: 5.5, y: 1.35, w: 4, h: 0.35, fontSize: 14, bold: true, color: C.text2 });
  const hd = { bold: true, fill: { color: THEME.colors.lt2 }, fontSize: 11, color: THEME.colors.dk1 };
  const cell = (t, o = {}) => ({ text: t, options: { fontSize: 11, color: THEME.colors.dk1, ...o } });
  s.addTable([
    [cell("", hd), cell("SHIP-01", hd), cell("SHIP-02", hd), cell("SHIP-03", hd), cell("SHIP-04", hd)],
    [cell("Tạm tính"), cell("99,98"), cell("100,00"), cell("100,00"), cell("99,98")],
    [cell("Mã giảm"), cell("Không"), cell("Không"), cell("10%"), cell("Freeship")],
    [cell("Phí ship", { bold: true }), cell("5,00", { bold: true }), cell("Miễn phí", { bold: true }), cell("5,00", { bold: true, color: THEME.colors.accent2 }), cell("Miễn phí", { bold: true })],
    [cell("Tổng"), cell("104,98"), cell("100,00"), cell("95,00"), cell("99,98")],
  ], { x: 5.5, y: 1.75, w: 4, colW: [0.9, 0.78, 0.78, 0.76, 0.78], rowH: 0.36, border: { type: "solid", color: THEME.colors.accent6, pt: 0.5 }, valign: "middle" });
  T(s, "Giá trị biên tại 99,98 và 100,00. Ở SHIP-03, mã giảm kéo đơn xuống 90,00 nên phí ship quay lại: tổ hợp mà kiểm thử từng điều kiện riêng lẻ sẽ bỏ sót.", { x: 5.5, y: 3.75, w: 4, h: 1.1, fontSize: 12, color: C.text1, valign: "top" });
  s.addNotes(`Em thiết kế ${total} test case, trong đó có cả test case hợp lệ và không hợp lệ. Biểu đồ bên trái là số test case theo kỹ thuật: kịch bản sử dụng, phân hoạch tương đương, giá trị biên, chuyển trạng thái, đoán lỗi và bảng quyết định. Ví dụ bên phải là bảng quyết định phí vận chuyển. Hai cột đầu là giá trị biên 99,98 và 100. Cột thứ ba đáng chú ý: đơn 100 đô dùng mã giảm 10 phần trăm thì còn 90, nên phí vận chuyển bị tính lại. Nếu chỉ kiểm thử từng điều kiện riêng thì sẽ sót trường hợp này.`);

  // 8 ----------------------------------------------------------------------
  s = content("Evidence: test tự khoanh đỏ điều vừa kiểm chứng", "Thực nghiệm");
  s.addImage({ path: "evidence/SHIP/SHIP-03/03-100-10-5.png", x: 0.5, y: 1.3, w: 6.0, h: 3.375, altText: "Ảnh evidence của SHIP-03, khung đỏ quanh tổng tiền 95 đô" });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.3, w: 6.0, h: 3.375, fill: { type: "none" }, line: { color: C.accent6, width: 0.75 } });
  T(s, [
    { text: "Một dòng lệnh sau mỗi phép kiểm chứng", options: { bold: true, color: C.text2, breakLine: true } },
    { text: "cy.evidence(\"nhãn bước\")", options: { fontFace: "Courier New", fontSize: 13, breakLine: true } },
    { text: " ", options: { fontSize: 8, breakLine: true } },
    { text: "Khung đỏ quanh đúng phần tử", options: { bullet: true, breakLine: true } },
    { text: "Nhãn: mã test case, số bước", options: { bullet: true, breakLine: true } },
    { text: "Dải đáy: tên test case, thời điểm", options: { bullet: true, breakLine: true } },
    { text: "Lưu theo evidence/NHÓM/MÃ/", options: { bullet: true, breakLine: true } },
    { text: "Test API lưu yêu cầu và phản hồi dạng JSON", options: { bullet: true } },
  ], { x: 6.8, y: 1.3, w: 2.75, h: 3.4, fontSize: 14, color: C.text1, valign: "top", paraSpaceAfter: 4 });
  s.addNotes("Điểm em đầu tư nhiều nhất là bằng chứng kiểm thử. Em viết một lệnh riêng tên cy.evidence. Ngay sau mỗi phép kiểm chứng, lệnh này vẽ khung đỏ quanh đúng phần tử vừa được kiểm tra, gắn nhãn mã test case và số bước, in tên test case và thời điểm ở đáy, rồi chụp màn hình. Ảnh trên là bước ba của SHIP-03: khung đỏ nằm đúng ở tổng tiền 95 đô. Không có ảnh nào được chỉnh tay. Giao diện ứng dụng không dùng màu đỏ để khung này luôn nổi bật.");

  // 9 ----------------------------------------------------------------------
  s = content("Quy trình làm việc như trong doanh nghiệp", "Thực nghiệm");
  const steps = [["Jira", "Epic, user story, test case"], ["GitHub", "Nhánh, pull request"], ["GitHub Actions", "Build, chạy test tự động"], ["Cypress", `${total} test case`], ["Evidence + báo cáo", "Ảnh, video, HTML"], ["GitHub Pages", "Trang công khai"]];
  steps.forEach(([h, d], i) => {
    const x = 0.5 + i * 1.53;
    card(s, x, 1.7, 1.36, 1.5, i === 3 ? C.accent1 : C.background2);
    T(s, String(i + 1), { x: x + 0.12, y: 1.78, w: 0.4, h: 0.35, fontSize: 14, bold: true, color: i === 3 ? C.background1 : C.accent1 });
    T(s, [{ text: h, options: { bold: true, fontSize: 14, breakLine: true } }, { text: d, options: { fontSize: 11 } }], { x: x + 0.1, y: 2.12, w: 1.16, h: 1.0, color: i === 3 ? C.background1 : C.text1, valign: "top" });
    if (i < steps.length - 1) T(s, "→", { x: x + 1.36, y: 2.25, w: 0.17, h: 0.4, fontSize: 14, bold: true, color: C.accent6, align: "center", valign: "middle" });
  });
  redBox(s, 6.56, 1.64, 1.48, 1.62, "Sinh tự động");
  T(s, [
    { text: "Truy vết hai chiều: ", options: { bold: true } }, { text: "user story ↔ test case ↔ file test ↔ evidence ↔ kết quả.", options: { breakLine: true } },
    { text: "Độc lập: ", options: { bold: true } }, { text: "dữ liệu về trạng thái gốc trước mỗi test case.", options: { breakLine: true } },
    { text: "Ổn định: ", options: { bold: true } }, { text: "định vị bằng data-testid, không phụ thuộc chữ hay bố cục." },
  ], { x: 0.5, y: 3.55, w: 9, h: 1.4, fontSize: 14, color: C.text1, valign: "top", paraSpaceAfter: 4 });
  s.addNotes("Em dựng quy trình giống đi làm. Yêu cầu nằm trên Jira theo cấu trúc Epic, user story, test case. Mã nguồn trên GitHub, thay đổi đi qua nhánh và pull request. Mỗi lần đẩy mã, GitHub Actions tự build ứng dụng và chạy toàn bộ test. Kết quả là ảnh evidence, video và báo cáo, được xuất bản lên GitHub Pages. Ba nguyên tắc: truy vết được từ yêu cầu đến bằng chứng; các test case độc lập nhau vì dữ liệu được đặt lại trước mỗi test; và định vị phần tử bằng thuộc tính riêng nên đổi giao diện không làm gãy test.");

  // 10 ---------------------------------------------------------------------
  pres.addSection({ title: "Kết quả" });
  s = content("Kết quả bộ kiểm thử Cypress", "Kết quả");
  stat(s, 0.5, 1.3, 2.2, `${passed}/${total}`, "test case đạt, không test nào phải chạy lại");
  stat(s, 0.5, 3.0, 2.4, `${secs} giây`, "cho toàn bộ bộ test");
  stat(s, 3.2, 3.0, 1.9, String(shots), "ảnh evidence có khung đỏ");
  redBox(s, 0.4, 1.25, 2.35, 1.55, null);
  const mods = Object.keys(MODULES);
  s.addChart(pres.charts.BAR, [{ name: "Test case đạt", labels: mods, values: mods.map((m) => tests.filter((t) => t.module === m && t.state === "passed").length) }], {
    x: 5.2, y: 1.2, w: 4.4, h: 3.8, barDir: "col", chartColors: [THEME.colors.accent1], showValue: true, dataLabelPosition: "outEnd", dataLabelFontSize: 12, dataLabelFontFace: "+mn-lt", dataLabelColor: THEME.colors.dk1,
    catAxisLabelFontSize: 12, catAxisLabelFontFace: "+mn-lt", catAxisLabelColor: THEME.colors.dk1, valAxisHidden: true, valGridLine: { style: "none" }, catGridLine: { style: "none" }, showLegend: false,
    showTitle: true, title: "Test case đạt theo nhóm chức năng", titleFontSize: 13, titleFontFace: "+mn-lt", titleColor: THEME.colors.dk1,
  });
  s.addNotes(`Kết quả: ${passed} trên ${total} test case đạt, không test case nào phải chạy lại, toàn bộ chạy trong ${secs} giây và sinh ra ${shots} ảnh evidence có khung đỏ. Biểu đồ bên phải là số test case theo nhóm chức năng, nhiều nhất là danh mục sản phẩm và giỏ hàng. Nếu làm tay, riêng việc lặp lại ${total} test case này sau mỗi lần sửa mã đã mất hàng giờ.`);

  // 11 ---------------------------------------------------------------------
  s = content("Cùng 3 kịch bản, 3 công cụ: số đo", "Kết quả");
  const rows = cmp.rows;
  s.addChart(pres.charts.BAR, [{ name: "Thời gian trung vị (giây)", labels: rows.map((r) => r.tool.replace(" WebDriver", "")), values: rows.map((r) => r.medianSeconds) }], {
    x: 0.4, y: 1.25, w: 4.6, h: 3.7, barDir: "col", chartColors: [THEME.colors.accent1], showValue: true, dataLabelPosition: "outEnd", dataLabelFontSize: 12, dataLabelFontFace: "+mn-lt", dataLabelColor: THEME.colors.dk1, dataLabelFormatCode: "0.00",
    catAxisLabelFontSize: 12, catAxisLabelFontFace: "+mn-lt", catAxisLabelColor: THEME.colors.dk1, valAxisHidden: true, valGridLine: { style: "none" }, catGridLine: { style: "none" }, showLegend: false,
    showTitle: true, title: "Thời gian trung vị, 5 lần chạy (giây)", titleFontSize: 13, titleFontFace: "+mn-lt", titleColor: THEME.colors.dk1,
  });
  s.addTable([
    [cell("Công cụ", hd), cell("Dòng mã", hd), cell("Lệnh chờ viết tay", hd), cell("Lần rớt", hd)],
    ...rows.map((r) => [cell(`${r.tool.replace(" WebDriver", "")} ${r.version}`), cell(String(r.linesOfCode), r.tool.startsWith("Selenium") ? { bold: true, color: THEME.colors.accent2 } : {}), cell(String(r.explicitWaits), r.tool.startsWith("Selenium") ? { bold: true, color: THEME.colors.accent2 } : {}), cell(`${r.failedRuns}/${r.runs}`)]),
  ], { x: 5.3, y: 1.4, w: 4.2, colW: [1.6, 0.8, 1.0, 0.8], rowH: 0.42, border: { type: "solid", color: THEME.colors.accent6, pt: 0.5 }, valign: "middle" });
  T(s, [
    { text: "Selenium và Playwright nhanh ngang nhau; Cypress chậm hơn, chủ yếu do khởi động.", options: { bullet: true, breakLine: true } },
    { text: `Bản Selenium dài gấp ${vi((tool("Selenium").linesOfCode / tool("Cypress").linesOfCode).toFixed(1))} lần vì phải tự viết lệnh chờ.`, options: { bullet: true, breakLine: true } },
    { text: "Chỉ 3 kịch bản trên một máy: không khái quát cho bộ test lớn.", options: { bullet: true } },
  ], { x: 5.3, y: 3.25, w: 4.2, h: 1.7, fontSize: 13, color: C.text1, valign: "top", paraSpaceAfter: 4 });
  s.addNotes(`Để trả lời câu hỏi ban đầu, em viết lại cùng ba kịch bản bằng ba công cụ, cùng ngôn ngữ, cùng ứng dụng, mỗi công cụ chạy năm lần. Thời gian trung vị: Selenium ${vi(tool("Selenium").medianSeconds)} giây, Cypress ${vi(tool("Cypress").medianSeconds)} giây, Playwright ${vi(tool("Playwright").medianSeconds)} giây. Về công viết: bản Selenium dài ${tool("Selenium").linesOfCode} dòng và cần ${tool("Selenium").explicitWaits} lệnh chờ viết tay, hai bản kia ${tool("Cypress").linesOfCode} dòng và không cần lệnh chờ nào. Em nói rõ giới hạn: chỉ ba kịch bản trên một máy, phần lớn chênh lệch là thời gian khởi động, nên không suy ra cho bộ test lớn.`);

  // 12 ---------------------------------------------------------------------
  pres.addSection({ title: "Kết luận" });
  s = pres.addSlide({ masterName: "DARK", sectionTitle: "Kết luận" });
  T(s, "KẾT LUẬN", { x: 0.6, y: 0.5, w: 8.8, h: 0.35, fontSize: 14, bold: true, color: C.background2, charSpacing: 2 });
  T(s, "Không có công cụ tốt nhất tuyệt đối", { x: 0.6, y: 0.95, w: 8.8, h: 0.8, fontSize: 32, bold: true, color: C.background1, fontFace: THEME.headFontFace, valign: "middle" });
  T(s, [
    { text: "Bài báo cho khung phân loại tốt, nhưng kết luận về Selenium không có số đo.", options: { bullet: true, breakLine: true } },
    { text: `Tự động hoá làm được điều bài báo kỳ vọng: ${total} test case, ${secs} giây, lặp lại được, có bằng chứng.`, options: { bullet: true, breakLine: true } },
    { text: "Selenium và Playwright nhanh hơn; Cypress và Playwright ít công viết hơn. Chọn theo tiêu chí của dự án.", options: { bullet: true, breakLine: true } },
    { text: "Công cụ chỉ thực thi. Chất lượng nằm ở thiết kế test case.", options: { bullet: true, bold: true } },
  ], { x: 0.6, y: 1.95, w: 8.8, h: 2.3, fontSize: 16, color: C.background1, valign: "top", paraSpaceAfter: 8 });
  T(s, "Hạn chế: dữ liệu trong bộ nhớ, một trình duyệt, chưa có kiểm thử tải. Tiếp theo: phần demo.", { x: 0.6, y: 4.5, w: 8.8, h: 0.5, fontSize: 13, color: C.background2, valign: "middle" });
  s.addNotes("Kết luận. Một, bài báo cho khung phân loại tốt nhưng kết luận về Selenium không có số đo. Hai, tự động hoá làm được đúng điều bài báo kỳ vọng: nhanh, lặp lại được và có bằng chứng. Ba, số đo của em cho thấy không có công cụ tốt nhất tuyệt đối: Selenium và Playwright nhanh hơn, Cypress và Playwright ít công viết hơn, nên chọn theo tiêu chí của dự án, đúng như chính bài báo đề nghị. Bốn, công cụ chỉ thực thi, chất lượng nằm ở thiết kế test case. Hạn chế của em là dữ liệu lưu trong bộ nhớ, mới chạy một trình duyệt và chưa có kiểm thử tải. Em xin chuyển sang phần demo.");

  // 13 ---------------------------------------------------------------------
  s = content("Tài liệu tham khảo", "Kết luận");
  T(s, [
    "[1] M. Sharma, R. Angmo, “Web based Automation Testing and Tools,” IJCSIT, vol. 5, no. 1, pp. 908-912, 2014.",
    "[2] M. Leotta et al., “Repairing Selenium Test Cases: An Industrial Case Study about Web Page Element Localization,” ICST 2013, pp. 487-488.",
    "[3] M. Leotta et al., “Improving Test Suites Maintainability with the Page Object Pattern,” ICSTW 2013, pp. 108-113.",
    "[4] A. Bruns, A. Kornstadt, D. Wichmann, “Web Application Tests with Selenium,” IEEE Software, vol. 26, no. 5, pp. 88-91, 2009.",
    "[5] W3C, “WebDriver,” W3C Recommendation, 2018.  [6] selenium.dev  [7] docs.cypress.io  [8] playwright.dev",
  ].map((t, i, a) => ({ text: t, options: { breakLine: i < a.length - 1 } })), { x: 0.5, y: 1.3, w: 6.2, h: 3.7, fontSize: 12, color: C.text1, valign: "top", paraSpaceAfter: 8 });
  card(s, 7.0, 1.3, 2.5, 3.5);
  T(s, [{ text: "Mã nguồn", options: { bold: true, color: C.accent1, breakLine: true } }, { text: "github.com/qtt-it/seminar-automation", options: { breakLine: true } }, { text: " ", options: { breakLine: true } }, { text: "Evidence công khai", options: { bold: true, color: C.accent1, breakLine: true } }, { text: "qtt-it.github.io/seminar-automation" }], { x: 7.15, y: 1.45, w: 2.2, h: 3.2, fontSize: 12, color: C.text1, valign: "top" });
  s.addNotes("Đây là tài liệu tham khảo và địa chỉ mã nguồn, trang evidence công khai. Báo cáo PDF có danh sách đầy đủ theo chuẩn trích dẫn.");

  await pres.writeFile({ fileName: OUT });
  const { applyTheme } = require(process.argv[2]);
  await applyTheme(OUT, THEME);
  console.log("deck written:", OUT);
})().catch((e) => { console.error(e); process.exit(1); });

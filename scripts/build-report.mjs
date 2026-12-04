// Builds the seminar report (docs/bao-cao.html) from the measured data, so
// every number in it comes from the last run. Layout follows ISO 5966:
// front matter (title page, abstract, contents, lists), body, references, annexes.
// Usage: node scripts/build-report.mjs [tocPages.json]
import { readFileSync, readdirSync, writeFileSync, existsSync } from "node:fs";
import { CASES, MODULES } from "./catalogue.mjs";

const run = JSON.parse(readFileSync("docs/data/last-run.json", "utf8"));
const cmp = JSON.parse(readFileSync("docs/data/tool-comparison.json", "utf8"));
// The student email goes on the title page but stays out of the public repo.
const author = existsSync("scripts/author.local.json") ? JSON.parse(readFileSync("scripts/author.local.json", "utf8")) : {};
const tocPages = process.argv[2] && existsSync(process.argv[2]) ? JSON.parse(readFileSync(process.argv[2], "utf8")) : {};

const tests = run.tests.map((t) => ({ ...t, id: t.title.split(" ")[0], module: t.title.split("-")[0], name: t.title.replace(/^\S+ /, "") }));
const total = tests.length;
const passed = tests.filter((t) => t.state === "passed").length;
const retried = tests.filter((t) => t.attempts > 1).length;
const secs = (run.totalDuration / 1000).toFixed(0);
const shots = Object.keys(MODULES).reduce((n, m) => n + tests.filter((t) => t.module === m).reduce((k, t) => k + readdirSync(`evidence/${m}/${t.id}`).filter((f) => f.endsWith(".png")).length, 0), 0);
const jsons = Object.keys(MODULES).reduce((n, m) => n + tests.filter((t) => t.module === m).reduce((k, t) => k + readdirSync(`evidence/${m}/${t.id}`).filter((f) => f.endsWith(".json")).length, 0), 0);
const pos = Object.values(CASES).filter((c) => c[1] === "P").length;
const neg = total - pos;
const tech = {};
for (const c of Object.values(CASES)) tech[c[0]] = (tech[c[0]] ?? 0) + 1;
const row = (name) => cmp.rows.find((r) => r.tool.startsWith(name));
const sel = row("Selenium"), cyp = row("Cypress"), pw = row("Playwright");
const runDate = run.finishedAt.slice(0, 10).split("-").reverse().join("/");

// --- numbering helpers ---------------------------------------------------
const toc = [];
let fig = 0, tab = 0;
const figs = [], tabs = [];
const h1 = (id, title) => { toc.push({ id, title, level: 1 }); return `<h1 id="${id}">${title}</h1>`; };
const h2 = (id, title) => { toc.push({ id, title, level: 2 }); return `<h2 id="${id}">${title}</h2>`; };
const figure = (inner, caption) => { fig++; figs.push(`Hình ${fig}. ${caption}`); return `<figure>${inner}<figcaption><b>Hình ${fig}.</b> ${caption}</figcaption></figure>`; };
const table = (caption, head, rows, cls = "") => { tab++; tabs.push(`Bảng ${tab}. ${caption}`); return `<table class="${cls}"><caption><b>Bảng ${tab}.</b> ${caption}</caption><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`; };
const img = (src) => `<img src="${src}" alt="">`;

// --- diagrams ------------------------------------------------------------
const stateSvg = `<svg viewBox="0 0 760 210" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica,Arial,sans-serif" font-size="13">
<defs><marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#333"/></marker></defs>
${[["PENDING", 20], ["CONFIRMED", 210], ["SHIPPED", 400], ["DELIVERED", 590]].map(([s, x]) => `<rect x="${x}" y="30" width="150" height="46" rx="8" fill="#eef5f3" stroke="#0f6b5c" stroke-width="1.5"/><text x="${x + 75}" y="58" text-anchor="middle" font-weight="bold">${s}</text>`).join("")}
<rect x="210" y="150" width="150" height="46" rx="8" fill="#fbe9ec" stroke="#b4233c" stroke-width="1.5"/><text x="285" y="178" text-anchor="middle" font-weight="bold">CANCELLED</text>
<path d="M170 53H208" stroke="#333" marker-end="url(#a)"/><text x="189" y="45" text-anchor="middle" font-size="11">xác nhận</text>
<path d="M360 53H398" stroke="#333" marker-end="url(#a)"/><text x="379" y="45" text-anchor="middle" font-size="11">giao vận</text>
<path d="M550 53H588" stroke="#333" marker-end="url(#a)"/><text x="569" y="45" text-anchor="middle" font-size="11">đã giao</text>
<path d="M95 76V173H208" stroke="#333" fill="none" marker-end="url(#a)"/><text x="100" y="128" font-size="11">khách hoặc admin huỷ</text>
<path d="M285 76V148" stroke="#333" marker-end="url(#a)"/><text x="291" y="116" font-size="11">chỉ admin huỷ</text>
<text x="475" y="120" text-anchor="middle" font-size="11" fill="#b4233c">SHIPPED, DELIVERED: không huỷ được</text>
</svg>`;
const box = (x, y, w, t, sub, fill = "#fff") => `<rect x="${x}" y="${y}" width="${w}" height="54" rx="8" fill="${fill}" stroke="#333"/><text x="${x + w / 2}" y="${y + 23}" text-anchor="middle" font-weight="bold">${t}</text><text x="${x + w / 2}" y="${y + 41}" text-anchor="middle" font-size="11" fill="#444">${sub}</text>`;
const flowSvg = `<svg viewBox="0 0 760 200" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica,Arial,sans-serif" font-size="13">
<defs><marker id="b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#333"/></marker></defs>
${box(10, 20, 130, "Jira", "Epic, Story, Test case")}${box(165, 20, 130, "GitHub", "nhánh, pull request")}${box(320, 20, 130, "GitHub Actions", "build, chạy test", "#eef5f3")}${box(475, 20, 130, "Cypress", `${total} test case`, "#eef5f3")}${box(630, 20, 120, "MiniShop", "Next.js, 14 trang")}
${box(320, 130, 130, "Báo cáo HTML", "mochawesome, video")}${box(475, 130, 130, "Evidence", `${shots} ảnh khung đỏ`, "#fdecec")}${box(630, 130, 120, "GitHub Pages", "trang công khai")}
<path d="M140 47H163M295 47H318M450 47H473M605 47H628" stroke="#333" marker-end="url(#b)"/>
<path d="M540 74V128" stroke="#333" marker-end="url(#b)"/><path d="M520 74L400 128" stroke="#333" marker-end="url(#b)"/><path d="M605 157H628" stroke="#333" marker-end="url(#b)"/>
<text x="700" y="100" text-anchor="middle" font-size="11" fill="#444">POST /api/test/reset</text><text x="700" y="114" text-anchor="middle" font-size="11" fill="#444">trước mỗi test case</text>
</svg>`;

// --- body ----------------------------------------------------------------
let body = "";
const p = (...s) => { body += s.join("\n"); };

p(h1("s1", "1. Giới thiệu"));
p(h2("s11", "1.1. Bối cảnh và vấn đề"),
`<p>Phần lớn phần mềm hiện nay được phát hành dưới dạng ứng dụng web và thay đổi liên tục. Mỗi lần sửa mã, những chức năng đã chạy đúng phải được kiểm thử lại (kiểm thử hồi quy). Làm việc này bằng tay tốn thời gian, dễ sót, và không để lại bằng chứng thống nhất. Bài báo nguồn của đề tài cho rằng kiểm thử chiếm trung bình 40% đến 70% quá trình phát triển phần mềm và coi tự động hoá là cách giảm chi phí kiểm thử, tăng hiệu suất làm việc [1].</p>`,
h2("s12", "1.2. Đề tài và bài báo nguồn"),
`<p>Đề tài số 17 trong danh sách seminar của môn học: M. Sharma và R. Angmo, “Web based Automation Testing and Tools”, <i>International Journal of Computer Science and Information Technologies</i>, tập 5, số 1, 2014, trang 908-912 [1]. Giảng viên phụ trách lớp đã đồng ý cho thực hiện cá nhân và cho phép kết hợp nội dung ngoài bài báo, miễn là dễ hiểu và thuyết phục (thư trả lời ngày 02/12/2026).</p>`,
h2("s13", "1.3. Mục tiêu"),
`<ol><li>Trình bày lại trung thực nội dung bài báo: phân loại kiểm thử, kiểm thử web tự động và mười công cụ được khảo sát.</li><li>Đánh giá bài báo: điểm còn đúng, điểm đã lỗi thời sau 12 năm, điểm chưa được chứng minh.</li><li>Kiểm chứng bằng thực nghiệm: xây một ứng dụng web nhiều trang, thiết kế test case bằng các kỹ thuật đã học trong môn, tự động hoá bằng Cypress, và đo ba công cụ Selenium, Cypress, Playwright trên cùng kịch bản.</li><li>Dựng quy trình làm việc như trong doanh nghiệp: quản lý yêu cầu trên Jira, mã nguồn trên GitHub, chạy tự động trên GitHub Actions, có bằng chứng (evidence) cho từng test case.</li></ol>`,
h2("s14", "1.4. Phạm vi"),
`<p>Báo cáo tập trung vào kiểm thử chức năng mức hệ thống qua giao diện web và qua API. Kiểm thử hiệu năng, bảo mật chuyên sâu và kiểm thử trên nhiều trình duyệt nằm ngoài phạm vi; mục 6.2 nêu rõ các giới hạn này.</p>`);

p(h1("s2", "2. Nội dung bài báo nguồn"));
p(h2("s21", "2.1. Phân loại phương pháp kiểm thử"),
`<p>Bài báo chia phương pháp kiểm thử thành ba cặp [1, mục II]:</p>`,
table("Ba cách phân loại kiểm thử theo bài báo nguồn [1]", ["Cách phân loại", "Nội dung bài báo nêu"], [
  ["Tĩnh và động", "Kiểm thử tĩnh không chạy chương trình, làm trước khi biên dịch, nhằm ngăn lỗi, là hoạt động xác minh (verification). Kiểm thử động chạy chương trình, nhằm tìm và sửa lỗi, là hoạt động thẩm định (validation), dùng test case để thực thi."],
  ["Hộp đen, hộp trắng, hộp xám", "Hộp đen không cần biết cấu trúc bên trong, dựa trên kỳ vọng bên ngoài. Hộp trắng biết đầy đủ cấu trúc bên trong, phù hợp kiểm thử thuật toán, tốn thời gian nhất. Hộp xám biết một phần, dựa trên sơ đồ dữ liệu mức cao."],
  ["Thủ công và tự động", "Thủ công: con người thực hiện, chậm, kém tin cậy vì sai sót. Tự động: người kiểm thử viết script và dùng công cụ để chạy; nhanh hơn, cần ít người hơn, lập trình được, tin cậy hơn."],
]),
`<p>Theo cách phân loại này, phần thực nghiệm của báo cáo thuộc nhóm <b>kiểm thử động, hộp đen, tự động</b>.</p>`,
h2("s22", "2.2. Kiểm thử web tự động"),
`<p>Bài báo định nghĩa kiểm thử web là kiểm thử tập trung hoàn toàn vào ứng dụng web, gồm nhiều loại như kiểm thử chức năng, tương thích, tải, hồi quy và kiểm thử dịch vụ web. Kiểm thử web tự động phải bảo đảm chức năng thông thường chạy đúng, tái sử dụng và mở rộng được test trên nhiều trình duyệt, nền tảng, và người dùng nhận kết quả trong thời gian chấp nhận được [1, mục IV]. Sáu lợi ích được nêu: tiết kiệm thời gian và tiền, tăng độ chính xác, tăng độ phủ, làm được điều thủ công không làm được, hỗ trợ cả lập trình viên lẫn kiểm thử viên, và nâng tinh thần nhóm.</p>
<p>Phần công trình liên quan của bài báo dẫn hai nghiên cứu của Leotta và cộng sự mà báo cáo này áp dụng trực tiếp: định vị phần tử bằng ID cho chi phí bảo trì thấp hơn XPath [2], và mẫu Page Object giảm mạnh thời gian sửa bộ test khi giao diện đổi [3].</p>`,
h2("s23", "2.3. Mười công cụ được khảo sát"),
`<p>Bài báo nêu tiêu chí chọn công cụ: dễ tích hợp, cân đối với chi phí và hiệu năng, tương thích với thiết kế của ứng dụng. Bảng IV của bài báo so sánh mười công cụ; Bảng ${tab + 1} tóm tắt lại các cột chính.</p>`,
table("Mười công cụ trong Bảng IV của bài báo nguồn [1] (tóm tắt)", ["Công cụ", "Loại", "Giấy phép", "Điểm bài báo nêu"], [
  ["Selenium", "Khung kiểm thử ứng dụng web", "Apache 2.0", "Bộ 4 công cụ: IDE, RC, WebDriver, Grid; đa nền tảng, mọi trình duyệt chính"],
  ["Watir", "Khung kiểm thử ứng dụng web", "BSD", "Thư viện Ruby điều khiển trình duyệt; test dễ đọc, dễ bảo trì"],
  ["HP QTP", "Tự động hoá kiểm thử", "Thương mại", "Kiểm thử chức năng và hồi quy; script VBScript; chạy trên Windows"],
  ["TestComplete", "Tự động hoá kiểm thử", "Thương mại", "Của SmartBear; kiểm thử ứng dụng Windows, web, rich client"],
  ["FitNesse", "Tự động hoá kiểm thử", "CPL", "Test dạng bảng trên wiki; so kỳ vọng của khách hàng với kết quả thật"],
  ["HP LoadRunner", "Kiểm thử tải", "Thương mại", "Giả lập hàng nghìn người dùng đồng thời"],
  ["TestNG", "Khung kiểm thử", "Apache 2.0", "Lấy cảm hứng từ JUnit và NUnit"],
  ["TOSCA", "Tự động hoá kiểm thử", "Thương mại", "Bộ công cụ cho kiểm thử chức năng và hồi quy, có quản lý test"],
  ["SilkTest", "Tự động hoá kiểm thử", "Thương mại", "Ngôn ngữ 4Test; có cơ chế phục hồi khi chạy không người giám sát"],
  ["WinRunner", "Bảng IV ghi “Load Testing Tool”", "Thương mại", "Phần mô tả ghi là công cụ kiểm thử chức năng GUI, ghi và phát lại thao tác"],
]),
h2("s24", "2.4. Kết luận của bài báo"),
`<p>Nguyên văn: “From the study on web based automation testing and the automated tools for this type of testing, we conclude that Selenium is the best available automation tool for web applications till now” [1, mục V]. Bài báo cũng mô tả Selenium là công cụ ghi lại thao tác trên trang web rồi phát lại tự động trong trình duyệt.</p>`);

p(h1("s3", "3. Đánh giá bài báo và cập nhật đến năm 2026"));
p(h2("s31", "3.1. Điểm vẫn còn giá trị"),
`<ul><li>Cách phân loại tĩnh và động, hộp đen và hộp trắng, thủ công và tự động vẫn là nền của môn học.</li><li>Tiêu chí chọn công cụ (tích hợp, chi phí, tương thích với ứng dụng) vẫn dùng được.</li><li>Hai kết quả được dẫn về định vị phần tử ổn định [2] và tách thao tác trang khỏi test [3] là thực hành chuẩn hiện nay.</li></ul>`,
h2("s32", "3.2. Điểm hạn chế"),
`<ul><li><b>Kết luận chưa có số liệu.</b> Bài báo khẳng định Selenium là tốt nhất nhưng không có thực nghiệm; Bảng IV chỉ liệt kê thuộc tính, không đo gì.</li><li><b>So sánh không cùng loại.</b> Mười công cụ gồm cả công cụ kiểm thử tải (LoadRunner) và khung kiểm thử đơn vị (TestNG), vốn không thay thế được cho công cụ điều khiển trình duyệt.</li><li><b>Chi tiết thiếu nhất quán.</b> WinRunner được mô tả là công cụ kiểm thử chức năng GUI trong phần lời nhưng Bảng IV ghi là công cụ kiểm thử tải; tài liệu tham khảo số 5 và 6 của bài báo trùng nhau.</li><li><b>Thiếu phần thực hành.</b> Không có ví dụ script, không bàn về bằng chứng kiểm thử hay tích hợp liên tục.</li></ul>`,
h2("s33", "3.3. Thay đổi sau năm 2014"),
`<p>Bài báo mô tả Selenium như công cụ ghi và phát lại, gồm cả Selenium RC. Từ đó đến nay: giao thức WebDriver trở thành Khuyến nghị của W3C năm 2018 [5]; Selenium 4 chỉ còn dựa trên WebDriver [6]. Hai công cụ thế hệ sau không có trong bài báo: Cypress (chạy ngay trong trình duyệt, tự chờ và tự thử lại) [7] và Playwright của Microsoft (điều khiển trình duyệt qua giao thức gỡ lỗi, tự chờ) [8]. Vì vậy câu hỏi của báo cáo này là: <b>với cùng một bộ kịch bản, kết luận năm 2014 còn đúng đến đâu?</b> Chương 5 trả lời bằng số đo.</p>`);

p(h1("s4", "4. Phương pháp thực nghiệm"));
p(h2("s41", "4.1. Hệ thống được kiểm thử"),
`<p>Thay vì kiểm thử một trang web của bên thứ ba, đề tài tự xây ứng dụng MiniShop, một cửa hàng phụ kiện máy tính viết bằng Next.js và TypeScript, để chủ động về yêu cầu nghiệp vụ và dữ liệu. Ứng dụng có 14 màn hình (trang chủ, đăng nhập, đăng ký, danh mục, chi tiết sản phẩm, giỏ hàng, thanh toán, danh sách đơn, chi tiết đơn, hồ sơ, ba trang quản trị, trang 404), 17 đường dẫn API và hai vai trò người dùng. Các quy tắc nghiệp vụ được đặt có chủ đích để áp dụng kỹ thuật thiết kế test case:</p>`,
table("Quy tắc nghiệp vụ của MiniShop và kỹ thuật thiết kế tương ứng", ["Quy tắc", "Giá trị", "Kỹ thuật"], [
  ["Mật khẩu khi đăng ký", "Tối thiểu 8 ký tự, có chữ và số", "Giá trị biên (7 và 8), phân hoạch tương đương"],
  ["Số lượng mỗi sản phẩm", "Từ 1 đến min(tồn kho, 10)", "Giá trị biên (1, 3, 10, 11)"],
  ["Phí vận chuyển", "5,00 USD; miễn phí khi giá trị sau giảm giá từ 100 USD", "Giá trị biên (99,98 và 100,00), bảng quyết định"],
  ["Mã giảm giá", "SEMINAR10 giảm 10%, FREESHIP miễn phí ship, SUMMER24 đã hết hạn", "Phân hoạch tương đương, bảng quyết định"],
  ["Khoá tài khoản", "Sai mật khẩu 3 lần liên tiếp thì khoá", "Chuyển trạng thái"],
  ["Vòng đời đơn hàng", "PENDING, CONFIRMED, SHIPPED, DELIVERED, CANCELLED", "Chuyển trạng thái"],
  ["Số điện thoại", "10 chữ số, bắt đầu bằng 0", "Giá trị biên (9 chữ số), phân hoạch tương đương"],
]),
h2("s42", "4.2. Thiết kế test case"),
`<p>Bộ test gồm <b>${total} test case</b> (${pos} positive, ${neg} negative) chia theo 11 nhóm chức năng, mỗi nhóm ứng với một user story. Số test case theo kỹ thuật: ${Object.entries(tech).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k.toLowerCase()} ${v}`).join(", ")}. Hai ví dụ thiết kế:</p>`,
table("Bảng quyết định phí vận chuyển (test case SHIP-01 đến SHIP-04)", ["Điều kiện và kết quả", "SHIP-01", "SHIP-02", "SHIP-03", "SHIP-04"], [
  ["Tạm tính (USD)", "99,98", "100,00", "100,00", "99,98"],
  ["Mã giảm giá", "Không", "Không", "SEMINAR10", "FREESHIP"],
  ["Giá trị sau giảm từ 100 USD", "Không", "Có", "Không (90,00)", "Không"],
  ["<b>Phí vận chuyển</b>", "<b>5,00</b>", "<b>Miễn phí</b>", "<b>5,00</b>", "<b>Miễn phí</b>"],
  ["<b>Tổng thanh toán (USD)</b>", "104,98", "100,00", "95,00", "99,98"],
]),
figure(stateSvg, "Sơ đồ chuyển trạng thái đơn hàng. ADM-07 đi hết đường hợp lệ; ADM-08 và ORD-03 thử chuyển trạng thái không hợp lệ; ORD-02 và ADM-09 kiểm tra huỷ đơn và hoàn tồn kho."),
h2("s43", "4.3. Kiến trúc bộ kiểm thử tự động"),
`<ul><li><b>Công cụ chính: Cypress ${run.cypress}</b>, viết bằng TypeScript, 9 file test trong <code>cypress/e2e</code>.</li><li><b>Độc lập giữa các test case.</b> Trước mỗi test case, dữ liệu được đưa về trạng thái gốc qua <code>POST /api/test/reset</code>. Không test case nào phụ thuộc kết quả của test case khác.</li><li><b>Định vị phần tử ổn định.</b> Mọi phần tử được kiểm thử đều có thuộc tính <code>data-testid</code>, áp dụng kết quả của Leotta về định vị bằng ID [2]: đổi giao diện hay nội dung chữ không làm gãy test.</li><li><b>Tách thao tác khỏi test.</b> Các bước chuẩn bị (đăng nhập, thêm hàng, đặt đơn) nằm trong lệnh dùng chung và đi qua API để nhanh; chỉ hành vi cần kiểm thử mới đi qua giao diện. Đây là cùng mục đích với mẫu Page Object [3].</li><li><b>Hai tầng kiểm thử.</b> ${total - 6} test case qua giao diện và 6 test case gọi thẳng API để kiểm tra mã trạng thái và phân quyền.</li></ul>`,
h2("s44", "4.4. Cơ chế bằng chứng kiểm thử"),
`<p>Lệnh tự viết <code>cy.evidence(nhãn)</code> được gọi ngay sau mỗi phép kiểm chứng. Lệnh vẽ <b>khung đỏ</b> quanh đúng phần tử vừa kiểm chứng, gắn nhãn mã test case và số bước, in dải thông tin (mã, bước, tên test case, thời điểm) ở đáy rồi chụp màn hình. Ảnh được lưu theo cấu trúc <code>evidence/&lt;NHÓM&gt;/&lt;MÃ&gt;/&lt;bước&gt;-&lt;nhãn&gt;.png</code>. Test case API lưu cặp yêu cầu và phản hồi dạng JSON. Màu đỏ không được dùng trong giao diện ứng dụng để khung evidence luôn nổi bật. Sau mỗi lần chạy, một script sinh ra danh mục test case, ma trận truy vết và thư viện ảnh từ chính kết quả chạy, nên tài liệu không lệch khỏi mã.</p>`,
h2("s45", "4.5. Quy trình và công cụ quản lý"),
figure(flowSvg, "Quy trình từ yêu cầu đến bằng chứng công khai."),
`<p>Yêu cầu được quản lý trên Jira theo cấu trúc Epic, User Story, Test case; mỗi test case có mã riêng và được truy vết tới file test và thư mục evidence. Mã nguồn nằm trên GitHub, thay đổi đi qua nhánh và pull request. GitHub Actions tự build ứng dụng, chạy toàn bộ test, lưu báo cáo, video, evidence và xuất bản trang evidence lên GitHub Pages.</p>`,
h2("s46", "4.6. Thực nghiệm so sánh ba công cụ"),
`<p>Ba kịch bản (đăng nhập thành công, đăng nhập sai mật khẩu, mua hàng từ danh mục đến xác nhận đơn) được viết lại bằng Selenium WebDriver ${sel.version}, Cypress ${cyp.version} và Playwright ${pw.version}, cùng ngôn ngữ, cùng bộ định vị, cùng ứng dụng. ${cmp.method.replace("Each tool runs the same 3 scenarios headless in Chrome/Chromium against the same local server. Time is wall clock for the whole command (browser start-up included), 5 runs, median reported.", "Mỗi công cụ chạy 5 lần ở chế độ không giao diện trên Chrome/Chromium với cùng một máy chủ cục bộ. Thời gian là thời gian thực của cả lệnh, tính cả khởi động trình duyệt; báo cáo lấy trung vị.")} Số dòng mã chỉ đếm dòng có mã, bỏ dòng trống và chú thích.</p>`);

p(h1("s5", "5. Kết quả"));
p(h2("s51", "5.1. Kết quả bộ kiểm thử Cypress"),
`<p>Lần chạy ngày ${runDate} (${run.browser}): <b>${passed}/${total} test case đạt</b>, ${total - passed} rớt, ${retried} test case phải chạy lại, tổng thời gian ${secs} giây. Bộ evidence gồm ${shots} ảnh có khung đỏ và ${jsons} file JSON.</p>`,
table("Kết quả theo nhóm chức năng", ["Nhóm", "User story", "Số test case", "Đạt", "Thời gian (giây)"], [
  ...Object.entries(MODULES).map(([k, m]) => { const t = tests.filter((x) => x.module === k); return [`${k} · ${m.vi}`, m.story, t.length, `${t.filter((x) => x.state === "passed").length}/${t.length}`, (t.reduce((s, x) => s + x.duration, 0) / 1000).toFixed(1)]; }),
  ["<b>Tổng</b>", "", `<b>${total}</b>`, `<b>${passed}/${total}</b>`, `<b>${(tests.reduce((s, x) => s + x.duration, 0) / 1000).toFixed(1)}</b>`],
]),
figure(img("../evidence/AUTH/AUTH-02/01-error-message-is-shown.png"), "Evidence của AUTH-02: khung đỏ bao đúng thông báo lỗi khi đăng nhập sai mật khẩu."),
figure(img("../evidence/SHIP/SHIP-03/03-100-10-5.png"), "Evidence của SHIP-03: mã giảm 10% kéo giá trị đơn xuống 90 USD nên phí vận chuyển 5 USD được tính lại, tổng 95,00 USD."),
figure(img("../evidence/ADM/ADM-07/04-delivered-is-final.png"), "Evidence của ADM-07: đơn hàng ở trạng thái DELIVERED không còn thao tác nào."),
h2("s52", "5.2. Kết quả so sánh ba công cụ"),
table(`Số đo trên cùng ba kịch bản (${cmp.machine.split(",")[0]}, Node ${cmp.node})`, ["Công cụ", "Phiên bản", "Số dòng mã", "Lệnh chờ viết tay", "Thời gian trung vị (giây)", "Nhỏ nhất - lớn nhất", "Lần rớt"], cmp.rows.map((r) => [r.tool, r.version, r.linesOfCode, r.explicitWaits, String(r.medianSeconds).replace(".", ","), `${String(r.minSeconds).replace(".", ",")} - ${String(r.maxSeconds).replace(".", ",")}`, `${r.failedRuns}/${r.runs}`])),
h2("s53", "5.3. Thảo luận"),
`<ul><li><b>Tốc độ.</b> Selenium (${String(sel.medianSeconds).replace(".", ",")} giây) và Playwright (${String(pw.medianSeconds).replace(".", ",")} giây) gần như ngang nhau; Cypress chậm hơn khoảng ${(cyp.medianSeconds / pw.medianSeconds).toFixed(1).replace(".", ",")} lần (${String(cyp.medianSeconds).replace(".", ",")} giây). Với bộ chỉ ba kịch bản, phần lớn chênh lệch là thời gian khởi động công cụ, nên không suy ra được tốc độ trên bộ test lớn.</li><li><b>Công viết.</b> Bản Selenium dài ${sel.linesOfCode} dòng, gấp ${(sel.linesOfCode / cyp.linesOfCode).toFixed(1).replace(".", ",")} lần hai bản còn lại (${cyp.linesOfCode} dòng), và cần ${sel.explicitWaits} lệnh chờ viết tay. Cypress và Playwright tự chờ phần tử và tự thử lại phép kiểm chứng nên không cần lệnh chờ nào.</li><li><b>Độ ổn định.</b> Trong 5 lần đo chính thức cả ba công cụ đều đạt. Khi phát triển, kịch bản mua hàng viết bằng Selenium từng rớt vài lần liên tiếp ở bước chờ rồi đạt 8/8 lần chạy lại; nguyên nhân chưa xác định được nên không đưa vào kết luận.</li><li><b>So với bài báo.</b> Kết luận “Selenium là tốt nhất” không còn đúng theo nghĩa tuyệt đối. Selenium vẫn nhanh và là chuẩn W3C, nhưng tốn công viết và bảo trì hơn. Lựa chọn tuỳ tiêu chí, đúng như chính bài báo đề nghị khi nêu tiêu chí chọn công cụ.</li><li><b>Vì sao bộ test chính dùng Cypress.</b> Tiêu chí của đề tài là bằng chứng và khả năng trình bày: Cypress có sẵn chụp ảnh, quay video từng file test, giao diện chạy từng bước, và cho phép viết lệnh evidence ngắn gọn. Đổi lại là thời gian chạy dài hơn.</li></ul>`);

p(h1("s6", "6. Kết luận và kiến nghị"));
p(h2("s61", "6.1. Kết luận"),
`<ol><li>Bài báo của Sharma và Angmo cho một khung phân loại rõ ràng và danh sách công cụ của năm 2014, nhưng kết luận về Selenium không dựa trên số đo.</li><li>Thực nghiệm trên ứng dụng tự xây cho thấy tự động hoá đạt được điều bài báo kỳ vọng: ${total} test case chạy xong trong ${secs} giây, lặp lại được, mỗi test case có bằng chứng.</li><li>Số đo trên ba công cụ cho thấy không có công cụ tốt nhất tuyệt đối: Playwright và Selenium nhanh hơn, Cypress và Playwright tốn ít công viết hơn.</li><li>Các kỹ thuật thiết kế đã học (phân hoạch tương đương, giá trị biên, bảng quyết định, chuyển trạng thái) áp dụng trực tiếp được vào kiểm thử tự động; công cụ chỉ thực thi, chất lượng nằm ở thiết kế test case.</li></ol>`,
h2("s62", "6.2. Hạn chế"),
`<ul><li>Ứng dụng lưu dữ liệu trong bộ nhớ, không có cơ sở dữ liệu thật và không có cổng thanh toán thật.</li><li>Bộ test chính chỉ chạy trên một trình duyệt (${run.browser.split(" ")[0]}); chưa kiểm thử Firefox, Safari.</li><li>Phép so sánh công cụ chỉ có 3 kịch bản, 5 lần chạy, trên một máy; kết quả không khái quát cho mọi dự án.</li><li>Chưa có kiểm thử hiệu năng và kiểm thử bảo mật chuyên sâu.</li></ul>`,
h2("s63", "6.3. Kiến nghị"),
`<ul><li>Tự động hoá trước các luồng quan trọng, ổn định và lặp nhiều (đăng nhập, giỏ hàng, thanh toán); giữ kiểm thử thủ công cho thăm dò và đánh giá trải nghiệm.</li><li>Gắn thuộc tính định vị riêng cho test ngay khi viết giao diện.</li><li>Cho test tự sinh bằng chứng và tài liệu, không làm tay.</li><li>Hướng mở rộng: chạy đa trình duyệt, thêm kiểm thử tải, đo trên bộ kịch bản lớn hơn.</li></ul>`);

p(h1("refs", "Tài liệu tham khảo"), `<ol class="refs">
<li>M. Sharma and R. Angmo, “Web based Automation Testing and Tools,” <i>International Journal of Computer Science and Information Technologies</i>, vol. 5, no. 1, pp. 908-912, 2014.</li>
<li>M. Leotta, D. Clerissi, F. Ricca, and C. Spadaro, “Repairing Selenium Test Cases: An Industrial Case Study about Web Page Element Localization,” in <i>Proc. 6th Int. Conf. on Software Testing, Verification and Validation (ICST)</i>, IEEE, 2013, pp. 487-488.</li>
<li>M. Leotta, D. Clerissi, F. Ricca, and C. Spadaro, “Improving Test Suites Maintainability with the Page Object Pattern: An Industrial Case Study,” in <i>Proc. 6th Int. Conf. on Software Testing, Verification and Validation Workshops (ICSTW)</i>, IEEE, 2013, pp. 108-113.</li>
<li>A. Bruns, A. Kornstadt, and D. Wichmann, “Web Application Tests with Selenium,” <i>IEEE Software</i>, vol. 26, no. 5, pp. 88-91, 2009.</li>
<li>W3C, “WebDriver,” W3C Recommendation, 5 June 2018. [Trực tuyến]. https://www.w3.org/TR/webdriver1/ (truy cập 04/12/2026).</li>
<li>Selenium Project, “The Selenium Browser Automation Project: Documentation.” [Trực tuyến]. https://www.selenium.dev/documentation/ (truy cập 04/12/2026).</li>
<li>Cypress.io, “Cypress Documentation.” [Trực tuyến]. https://docs.cypress.io/ (truy cập 04/12/2026).</li>
<li>Microsoft, “Playwright Documentation.” [Trực tuyến]. https://playwright.dev/docs/intro (truy cập 04/12/2026).</li>
<li>G. J. Myers, C. Sandler, and T. Badgett, <i>The Art of Software Testing</i>, 3rd ed. Hoboken, NJ: Wiley, 2011.</li>
<li>ISO 5966:1982, <i>Documentation: Presentation of scientific and technical reports</i>. Geneva: International Organization for Standardization, 1982.</li>
</ol>`);

p(h1("anxA", "Phụ lục A. Danh mục test case"),
`<p>Bản đầy đủ kèm các điểm kiểm chứng nằm trong <code>docs/test-cases.md</code>; ma trận truy vết trong <code>docs/traceability-matrix.md</code>.</p>`,
table(`Toàn bộ ${total} test case và kết quả lần chạy ${runDate}`, ["Mã", "Test case", "Kỹ thuật", "Loại", "Kết quả"], tests.map((t) => [t.id, t.name, CASES[t.id][0], CASES[t.id][1] === "P" ? "Positive" : "Negative", t.state === "passed" ? "Đạt" : "Rớt"]), "small"));

p(h1("anxB", "Phụ lục B. Cách chạy lại và nơi xem bằng chứng"),
`<pre>git clone https://github.com/qtt-it/seminar-automation.git
cd seminar-automation
npm install
npm test            # build ứng dụng, chạy ${total} test case, sinh evidence và tài liệu
npm run cy:open     # mở giao diện Cypress để xem từng bước (cần chạy npm start trước)
npm run compare:serve   # đo lại ba công cụ</pre>
<ul><li>Mã nguồn: https://github.com/qtt-it/seminar-automation</li><li>Trang evidence công khai: https://qtt-it.github.io/seminar-automation/</li><li>Thư mục evidence trong mã nguồn: <code>evidence/</code>, mở <code>evidence/index.html</code></li><li>Jira: project SEM tại quantrungthanh73.atlassian.net</li></ul>`);

p(h1("anxC", "Phụ lục C. Đối chiếu với quy định seminar của môn học"),
table("Yêu cầu trong tài liệu “Nội dung và hình thức seminar” và phần đáp ứng", ["Yêu cầu", "Đáp ứng"], [
  ["Đề tài rút từ một hay nhiều bài báo khoa học", "Bài báo số 17 [1], bổ sung [2], [3], [4]"],
  ["Báo cáo theo ISO 5966, định dạng PDF, có tài liệu tham khảo", "Báo cáo này: trang bìa, tóm tắt, mục lục, danh mục bảng hình, phần chính, kết luận, tài liệu tham khảo, phụ lục"],
  ["PowerPoint bố cục rõ ràng", "File trình chiếu nộp kèm"],
  ["Trình bày tối đa 10 phút, demo tối đa 10 phút", "Kịch bản quay chia hai phần đúng thời lượng: <code>docs/kich-ban-quay-dung.md</code>"],
  ["Ví dụ demo (khuyến khích)", "Ứng dụng MiniShop, bộ test Cypress, so sánh ba công cụ, CI"],
  ["Ghi chính xác thông tin thành viên", "Trang bìa; thực hiện cá nhân theo đồng ý của giảng viên"],
]));

// --- front matter --------------------------------------------------------
const pg = (id) => (tocPages[id] ? tocPages[id] : "");
const tocHtml = toc.map((t) => `<div class="toc l${t.level}"><a href="#${t.id}">${t.title}</a><span class="dots"></span><span>${pg(t.id)}</span></div>`).join("");
const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Báo cáo seminar Kiểm thử phần mềm - Web based Automation Testing and Tools</title>
<style>
@page { size: A4; margin: 25mm 20mm 22mm 30mm; @bottom-center { content: counter(page); font: 10pt "Times New Roman", serif; } }
@page :first { @bottom-center { content: none; } }
* { box-sizing: border-box; }
body { font: 13pt/1.5 "Times New Roman", Times, serif; color: #000; margin: 0; }
h1 { font-size: 16pt; margin: 0 0 10pt; break-before: page; break-after: avoid; }
h2 { font-size: 13.5pt; margin: 16pt 0 6pt; break-after: avoid; }
p { margin: 0 0 8pt; text-align: justify; } li { margin-bottom: 4pt; text-align: justify; }
code, pre { font-family: Menlo, Consolas, monospace; font-size: 10pt; } pre { background: #f4f4f4; padding: 8pt; border: 0.5pt solid #ccc; white-space: pre-wrap; }
table { border-collapse: collapse; width: 100%; margin: 8pt 0 14pt; font-size: 11pt; line-height: 1.35; }
caption { caption-side: top; text-align: left; padding-bottom: 4pt; font-size: 11.5pt; }
th, td { border: 0.5pt solid #444; padding: 4pt 6pt; vertical-align: top; text-align: left; } th { background: #eee; }
table.small { font-size: 9.5pt; } tr { break-inside: avoid; }
figure { margin: 10pt 0 14pt; break-inside: avoid; text-align: center; } figure img, figure svg { max-width: 100%; border: 0.5pt solid #999; } figure svg { border: none; }
figcaption { font-size: 11.5pt; margin-top: 4pt; }
.cover { height: 247mm; display: flex; flex-direction: column; align-items: center; text-align: center; border: 2pt double #000; padding: 14mm 10mm; }
.cover .org { font-size: 14pt; font-weight: bold; text-transform: uppercase; line-height: 1.4; }
.cover .kind { margin-top: 30mm; font-size: 15pt; font-weight: bold; letter-spacing: 1pt; }
.cover .title { margin-top: 10mm; font-size: 21pt; font-weight: bold; line-height: 1.3; }
.cover .sub { margin-top: 6mm; font-size: 13pt; font-style: italic; }
.cover table { width: auto; margin: auto auto 0; font-size: 13pt; } .cover td { border: none; padding: 2pt 8pt; }
.cover .date { margin-top: 12mm; font-size: 13pt; }
.front h1 { break-before: page; }
.toc { display: flex; align-items: baseline; gap: 4pt; } .toc a { color: #000; text-decoration: none; } .toc.l1 { font-weight: bold; margin-top: 5pt; } .toc.l2 { padding-left: 14pt; }
.dots { flex: 1; border-bottom: 0.75pt dotted #666; transform: translateY(-3pt); }
.list div { margin-bottom: 3pt; } .refs li { margin-bottom: 6pt; text-align: left; }
.kw { margin-top: 10pt; }
</style></head><body>
<section class="cover">
<div class="org">Trường Đại học Hoa Sen<br>Khoa Công nghệ thông tin<br>Chương trình Đào tạo từ xa</div>
<div class="kind">BÁO CÁO SEMINAR<br>MÔN KIỂM THỬ PHẦN MỀM (IT207DL01)</div>
<div class="title">KIỂM THỬ WEB TỰ ĐỘNG VÀ CÁC CÔNG CỤ</div>
<div class="sub">Tìm hiểu bài báo “Web based Automation Testing and Tools” (Sharma và Angmo, 2014)<br>và kiểm chứng bằng thực nghiệm với Cypress, Selenium, Playwright</div>
<table><tr><td>Giảng viên phụ trách:</td><td><b>Nguyễn Thị Thu Dự</b></td></tr><tr><td>Sinh viên thực hiện:</td><td><b>Quan Trung Thành</b></td></tr><tr><td>Mã số sinh viên:</td><td><b>22503634</b></td></tr>${author.email ? `<tr><td>Email:</td><td>${author.email}</td></tr>` : ""}<tr><td>Đề tài số:</td><td>17 (thực hiện cá nhân)</td></tr><tr><td>Học kỳ:</td><td>2671</td></tr></table>
<div class="date">Thành phố Hồ Chí Minh, tháng 12 năm 2026</div>
</section>
<section class="front">
<h1 id="abs">Tóm tắt</h1>
<p>Báo cáo tìm hiểu bài báo “Web based Automation Testing and Tools” của Sharma và Angmo (2014), trong đó các tác giả phân loại phương pháp kiểm thử, khảo sát mười công cụ kiểm thử web tự động và kết luận Selenium là công cụ tốt nhất. Báo cáo trình bày lại nội dung bài báo, chỉ ra kết luận đó chưa có số liệu chứng minh và danh sách công cụ đã cũ sau 12 năm, rồi kiểm chứng bằng thực nghiệm. Một ứng dụng web bán hàng gồm 14 màn hình được xây làm hệ thống được kiểm thử. ${total} test case được thiết kế bằng phân hoạch tương đương, giá trị biên, bảng quyết định và chuyển trạng thái, tự động hoá bằng Cypress; ${passed}/${total} test case đạt trong ${secs} giây và sinh ${shots} ảnh bằng chứng có khoanh đỏ phần tử được kiểm chứng. Cùng ba kịch bản được viết bằng Selenium, Cypress và Playwright: thời gian trung vị lần lượt ${String(sel.medianSeconds).replace(".", ",")}, ${String(cyp.medianSeconds).replace(".", ",")} và ${String(pw.medianSeconds).replace(".", ",")} giây; bản Selenium dài ${sel.linesOfCode} dòng và cần ${sel.explicitWaits} lệnh chờ viết tay, hai bản còn lại dài ${cyp.linesOfCode} dòng và không cần lệnh chờ. Kết quả cho thấy không có công cụ tốt nhất tuyệt đối; việc chọn công cụ phụ thuộc tiêu chí của dự án.</p>
<p class="kw"><b>Từ khoá:</b> kiểm thử web tự động, Selenium, Cypress, Playwright, bằng chứng kiểm thử, tích hợp liên tục.</p>
<h1 id="toc">Mục lục</h1>
<div class="toc l1"><a href="#abs">Tóm tắt</a><span class="dots"></span><span>${pg("abs")}</span></div>
<div class="toc l1"><a href="#lists">Danh mục bảng, hình và từ viết tắt</a><span class="dots"></span><span>${pg("lists")}</span></div>
${tocHtml}
<h1 id="lists">Danh mục bảng, hình và từ viết tắt</h1>
<h2>Bảng</h2><div class="list">${tabs.map((t) => `<div>${t}</div>`).join("")}</div>
<h2>Hình</h2><div class="list">${figs.map((t) => `<div>${t}</div>`).join("")}</div>
<h2>Từ viết tắt và thuật ngữ</h2>
<table><tbody>
<tr><td>API</td><td>Giao diện lập trình ứng dụng; ở đây là các đường dẫn máy chủ trả dữ liệu JSON</td></tr>
<tr><td>CI</td><td>Tích hợp liên tục (Continuous Integration): tự build và chạy test sau mỗi lần đẩy mã</td></tr>
<tr><td>Evidence</td><td>Bằng chứng kiểm thử: ảnh chụp hoặc dữ liệu chứng minh một bước kiểm chứng đã đạt</td></tr>
<tr><td>Test case positive / negative</td><td>Test case với dữ liệu hợp lệ / với dữ liệu không hợp lệ hoặc thao tác bị cấm</td></tr>
<tr><td>Headless</td><td>Chạy trình duyệt không hiển thị cửa sổ</td></tr>
<tr><td>User story</td><td>Một yêu cầu chức năng viết từ góc nhìn người dùng</td></tr>
</tbody></table>
</section>
${body}
</body></html>`;
writeFileSync("docs/bao-cao.html", html);
writeFileSync("docs/data/report-headings.json", JSON.stringify([{ id: "abs", title: "Tóm tắt" }, { id: "lists", title: "Danh mục bảng, hình và từ viết tắt" }, ...toc.map(({ id, title }) => ({ id, title }))], null, 2));
console.log(`report: ${toc.length} headings, ${tab} tables, ${fig} figures`);

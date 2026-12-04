// cy.evidence(label): the proof a tester would attach to a test case.
// It draws a red box around the element that was just verified, stamps the
// case id, step number and time on the page, and takes a screenshot.
// Files land in evidence/<MODULE>/<CASE-ID>/<NN>-<label>.png (see cypress.config.ts).

const RED = "#ff0000";
let step = 0;

beforeEach(() => {
  step = 0;
});

function caseId(): string {
  const m = Cypress.currentTest.title.match(/^([A-Z]+-\d+)/);
  if (!m) throw new Error(`Test title must start with a case id like "AUTH-01": ${Cypress.currentTest.title}`);
  return m[1];
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

Cypress.Commands.add("evidence", { prevSubject: "element" }, (subject, label) => {
  const id = caseId();
  const n = String(++step).padStart(2, "0");
  const el = subject[0];
  el.scrollIntoView({ block: "center", inline: "nearest" });

  cy.wait(120, { log: false }); // let scrolling and focus rings settle
  cy.document({ log: false }).then((doc) => {
    const r = el.getBoundingClientRect();
    const pad = 6;
    const layer = doc.createElement("div");
    layer.id = "__evidence__";
    layer.style.cssText = "position:fixed;inset:0;z-index:2147483647;pointer-events:none;font:600 13px/1.2 ui-sans-serif,system-ui,sans-serif";

    const box = doc.createElement("div");
    box.style.cssText = `position:fixed;left:${r.left - pad}px;top:${r.top - pad}px;width:${r.width + pad * 2}px;height:${r.height + pad * 2}px;border:3px solid ${RED};border-radius:6px;box-shadow:0 0 0 4px rgba(255,0,0,.18)`;

    const tag = doc.createElement("div");
    tag.textContent = `${id} · step ${step}`;
    const above = r.top - pad - 26 > 70; // keep the tag clear of the sticky header
    tag.style.cssText = `position:fixed;left:${Math.max(4, r.left - pad)}px;top:${above ? r.top - pad - 26 : r.bottom + pad + 4}px;background:${RED};color:#fff;padding:5px 9px;border-radius:4px;white-space:nowrap`;

    const bar = doc.createElement("div");
    bar.textContent = `${id}  |  Step ${step}: ${label}  |  ${Cypress.currentTest.title}  |  ${new Date().toISOString().slice(0, 19).replace("T", " ")} UTC`;
    bar.style.cssText = "position:fixed;left:0;right:0;bottom:0;background:#111;color:#fff;padding:8px 14px;font-weight:500;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis";

    layer.append(box, tag, bar);
    doc.body.appendChild(layer);
  });
  cy.screenshot(`${id}/${n}-${slug(label)}`, { capture: "viewport", overwrite: true, log: false });
  cy.document({ log: false }).then((doc) => doc.getElementById("__evidence__")?.remove());
  cy.log(`evidence: ${id} step ${step} - ${label}`);
  return cy.wrap(subject, { log: false });
});

// For API cases: keep the request and response as a JSON file.
Cypress.Commands.add("apiEvidence", (name, exchange) => {
  cy.task("saveEvidenceFile", { caseId: caseId(), name: `${name}.json`, content: JSON.stringify(exchange, null, 2) }, { log: false });
});

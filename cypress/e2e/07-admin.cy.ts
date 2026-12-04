import { P } from "../support/commands";

const row = (id: number) => cy.get(`[data-testid="admin-product-row"][data-product-id="${id}"]`);

describe("ADM - Back office", () => {
  it("ADM-01 A customer is refused access to the admin area", () => {
    cy.loginApi("demo");
    cy.visit("/admin");
    cy.tid("access-denied").should("contain.text", "Access denied").evidence("403 for a customer");
    cy.tid("admin-stats").should("not.exist");
    cy.tid("nav-admin").should("not.exist");
    cy.request({ url: "/api/admin/stats", failOnStatusCode: false }).its("status").should("eq", 403);
  });

  it("ADM-02 The overview reflects orders placed in the shop", () => {
    cy.loginApi("demo");
    cy.placeOrderApi(P.headphones);
    cy.clearCookies();
    cy.loginUi("admin", "admin123");
    cy.location("pathname").should("eq", "/admin");
    cy.tid("stat-orders").should("have.text", "1").evidence("one order counted");
    cy.tid("stat-revenue").should("have.text", "$129.50").evidence("revenue equals the order total");
    cy.tid("stat-products").should("have.text", "12");
  });

  it("ADM-03 A new product appears in the shop", () => {
    cy.loginApi("admin");
    cy.visit("/admin/products");
    cy.tid("new-product").click();
    cy.tid("p-name").type("Desk Lamp Pro");
    cy.tid("p-category").select("Accessories");
    cy.tid("p-price").type("29.5");
    cy.tid("p-stock").type("8");
    cy.tid("save-product").evidence("new product form filled in").click();
    cy.tid("admin-notice").should("have.text", "Desk Lamp Pro created").evidence("product created");
    cy.tid("admin-product-row").should("have.length", 13);
    cy.visit("/products");
    cy.tid("result-count").should("have.text", "13 products");
    cy.contains('[data-testid="product-card"]', "Desk Lamp Pro").should("contain.text", "$29.50").evidence("product is on sale in the shop");
  });

  it("ADM-04 The product form rejects invalid values", () => {
    cy.loginApi("admin");
    cy.visit("/admin/products");
    cy.tid("new-product").click();
    cy.tid("p-price").type("0");
    cy.tid("p-stock").type("-1");
    cy.tid("save-product").click();
    cy.tid("p-name-error").should("have.text", "Product name is required").evidence("name required");
    cy.tid("p-category-error").should("have.text", "Choose a category");
    cy.tid("p-price-error").should("have.text", "Price must be greater than 0").evidence("price 0 is rejected");
    cy.tid("p-stock-error").should("have.text", "Stock must be a whole number, 0 or more").evidence("negative stock is rejected");
    cy.tid("admin-product-row").should("have.length", 12);
  });

  it("ADM-05 Editing a price changes it in the shop", () => {
    cy.loginApi("admin");
    cy.visit("/admin/products");
    row(P.mouse).find('[data-testid="row-price"]').should("have.text", "$24.99");
    row(P.mouse).find('[data-testid="edit-product"]').click();
    cy.tid("p-price").clear().type("19.99").evidence("price changed to 19.99");
    cy.tid("save-product").click();
    row(P.mouse).find('[data-testid="row-price"]').should("have.text", "$19.99").evidence("admin table shows 19.99");
    cy.visit("/products");
    cy.card(P.mouse).find('[data-testid="product-price"]').should("have.text", "$19.99").evidence("shop shows 19.99");
  });

  it("ADM-06 Deleting a product removes it from the shop", () => {
    cy.loginApi("admin");
    cy.visit("/admin/products");
    row(P.webcam).find('[data-testid="delete-product"]').click();
    row(P.webcam).find('[data-testid="confirm-delete"]').evidence("delete asks for confirmation").click();
    cy.tid("admin-notice").should("have.text", "Webcam 1080p deleted").evidence("product deleted");
    cy.tid("admin-product-row").should("have.length", 11);
    cy.visit("/products");
    cy.tid("result-count").should("have.text", "11 products").evidence("shop lists 11 products");
    cy.card(P.webcam).should("not.exist");
  });

  it("ADM-07 An order moves PENDING to CONFIRMED to SHIPPED to DELIVERED", () => {
    cy.loginApi("demo");
    cy.placeOrderApi(P.headphones);
    cy.clearCookies();
    cy.loginApi("admin");
    cy.visit("/admin/orders");
    cy.tid("admin-order-status").should("have.text", "PENDING").evidence("starts as PENDING");
    cy.tid("to-CONFIRMED").click();
    cy.tid("admin-order-status").should("have.text", "CONFIRMED").evidence("CONFIRMED");
    cy.tid("to-SHIPPED").click();
    cy.tid("admin-order-status").should("have.text", "SHIPPED").evidence("SHIPPED");
    cy.tid("to-CANCELLED").should("not.exist");
    cy.tid("to-DELIVERED").click();
    cy.tid("admin-order-status").should("have.text", "DELIVERED");
    cy.tid("no-actions").should("have.text", "No further action").evidence("DELIVERED is final");
  });

  it("ADM-08 Skipping a state is refused by the server", () => {
    cy.loginApi("demo");
    cy.placeOrderApi(P.headphones).then((id) => {
      cy.clearCookies();
      cy.loginApi("admin");
      cy.request({ method: "PATCH", url: `/api/admin/orders/${id}`, body: { status: "DELIVERED" }, failOnStatusCode: false }).then((res) => {
        expect(res.status).to.eq(409);
        expect(res.body.message).to.eq("An order cannot go from PENDING to DELIVERED");
        cy.apiEvidence("pending-to-delivered-refused", { request: { method: "PATCH", url: `/api/admin/orders/${id}`, body: { status: "DELIVERED" } }, response: { status: res.status, body: res.body } });
      });
      cy.visit("/admin/orders");
      cy.tid("admin-order-status").should("have.text", "PENDING").evidence("order is still PENDING");
    });
  });

  it("ADM-09 Cancelling an order from the back office returns the stock", () => {
    cy.loginApi("demo");
    cy.placeOrderApi(P.microphone, 3);
    cy.clearCookies();
    cy.loginApi("admin");
    cy.visit("/admin/products");
    row(P.microphone).find('[data-testid="row-stock"]').should("have.text", "0").evidence("stock is 0 after the order");
    cy.visit("/admin/orders");
    cy.tid("to-CANCELLED").click();
    cy.tid("admin-order-status").should("have.text", "CANCELLED").evidence("order cancelled by admin");
    cy.visit("/admin/products");
    row(P.microphone).find('[data-testid="row-stock"]').should("have.text", "3").evidence("stock is back to 3");
  });
});

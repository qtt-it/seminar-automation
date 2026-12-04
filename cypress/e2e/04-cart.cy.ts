import { P } from "../support/commands";

describe("CART - Shopping cart", () => {
  beforeEach(() => cy.loginApi("demo"));

  it("CART-01 Adding products updates the cart badge", () => {
    cy.visit("/products");
    cy.tid("cart-badge").should("have.text", "0").evidence("badge starts at 0");
    cy.card(P.mouse).find('[data-testid="add-to-cart"]').click();
    cy.tid("cart-badge").should("have.text", "1").evidence("badge shows 1");
    cy.tid("catalogue-notice").should("have.text", "Glide Wireless Mouse added to cart");
    cy.card(P.hub).find('[data-testid="add-to-cart"]').click();
    cy.tid("cart-badge").should("have.text", "2").evidence("badge shows 2");
  });

  it("CART-02 Increasing quantity recalculates line total and order total", () => {
    cy.addToCartApi(P.mouse);
    cy.visit("/cart");
    cy.tid("cart-line-total").should("have.text", "$24.99").evidence("one mouse costs 24.99");
    cy.tid("cart-qty-plus").click();
    cy.tid("cart-item-qty").should("have.text", "2");
    cy.tid("cart-line-total").should("have.text", "$49.98").evidence("two cost 49.98");
    cy.tid("summary-subtotal").should("have.text", "$49.98");
    cy.tid("summary-total").should("have.text", "$54.98").evidence("total includes 5.00 shipping");
  });

  it("CART-03 Quantity cannot go below 1", () => {
    cy.addToCartApi(P.mouse);
    cy.visit("/cart");
    cy.tid("cart-item-qty").should("have.text", "1");
    cy.tid("cart-qty-minus").should("be.disabled").evidence("minus is disabled at 1");
  });

  it("CART-04 Quantity cannot go above 10 per product", () => {
    cy.addToCartApi(P.mouse, 10);
    cy.visit("/cart");
    cy.tid("cart-item-qty").should("have.text", "10");
    cy.tid("cart-qty-plus").should("be.disabled").evidence("plus is disabled at 10");
    cy.request({ method: "POST", url: "/api/cart", body: { productId: P.mouse, qty: 1 }, failOnStatusCode: false }).then((res) => {
      expect(res.status).to.eq(409);
      expect(res.body.message).to.eq("You can buy at most 10 of this item");
    });
    cy.reload();
    cy.tid("cart-item-qty").should("have.text", "10").evidence("an 11th unit is refused by the server");
  });

  it("CART-05 Removing the last item empties the cart", () => {
    cy.addToCartApi(P.mouse);
    cy.visit("/cart");
    cy.tid("cart-item").should("have.length", 1);
    cy.tid("cart-remove").evidence("item before removal").click();
    cy.tid("empty-cart").should("contain.text", "Your cart is empty").evidence("cart is empty");
    cy.tid("cart-badge").should("have.text", "0");
  });

  it("CART-06 A valid coupon takes 10% off", () => {
    cy.addToCartApi(P.mouse);
    cy.visit("/cart");
    cy.tid("coupon-input").type("SEMINAR10");
    cy.tid("coupon-apply").click();
    cy.tid("coupon-message").should("have.text", "Coupon SEMINAR10 applied").evidence("coupon accepted");
    cy.tid("summary-discount").should("have.text", "-$2.50").evidence("10 percent of 24.99");
    cy.tid("summary-total").should("have.text", "$27.49").evidence("24.99 - 2.50 + 5.00");
  });

  it("CART-07 An unknown coupon code is rejected", () => {
    cy.addToCartApi(P.mouse);
    cy.visit("/cart");
    cy.tid("coupon-input").type("NOTACODE");
    cy.tid("coupon-apply").click();
    cy.tid("coupon-message").should("have.text", "Invalid coupon code").evidence("invalid coupon message");
    cy.tid("summary-discount").should("not.exist");
    cy.tid("summary-total").should("have.text", "$29.99").evidence("total is unchanged");
  });

  it("CART-08 An expired coupon is rejected", () => {
    cy.addToCartApi(P.mouse);
    cy.visit("/cart");
    cy.tid("coupon-input").type("SUMMER24");
    cy.tid("coupon-apply").click();
    cy.tid("coupon-message").should("have.text", "This coupon has expired").evidence("expired coupon message");
    cy.tid("summary-total").should("have.text", "$29.99");
  });

  it("CART-09 An empty cart shows guidance and a way back to the shop", () => {
    cy.visit("/cart");
    cy.tid("empty-cart").should("be.visible").evidence("empty cart state");
    cy.tid("continue-shopping").click();
    cy.location("pathname").should("eq", "/products");
  });

  it("CART-10 The cart survives a page reload", () => {
    cy.visit("/products");
    cy.card(P.webcam).find('[data-testid="add-to-cart"]').click();
    cy.tid("cart-badge").should("have.text", "1");
    cy.reload();
    cy.tid("cart-badge").should("have.text", "1").evidence("badge still 1 after reload");
    cy.visit("/cart");
    cy.tid("cart-item-name").should("have.text", "Webcam 1080p").evidence("item still in the cart");
  });
});

// Decision table: order value (after discount) x coupon type -> shipping fee.
describe("SHIP - Shipping fee rules", () => {
  beforeEach(() => cy.loginApi("demo"));

  it("SHIP-01 An order of $99.98 pays $5.00 shipping (just below the threshold)", () => {
    cy.addToCartApi(P.webcam, 2);
    cy.visit("/cart");
    cy.tid("summary-subtotal").should("have.text", "$99.98").evidence("subtotal 99.98");
    cy.tid("summary-shipping").should("have.text", "$5.00").evidence("shipping is charged");
    cy.tid("free-shipping-hint").should("have.text", "Add $0.02 more for free shipping.");
    cy.tid("summary-total").should("have.text", "$104.98");
  });

  it("SHIP-02 An order of exactly $100.00 ships free (on the threshold)", () => {
    cy.addToCartApi(P.earbuds);
    cy.addToCartApi(P.hub);
    cy.visit("/cart");
    cy.tid("summary-subtotal").should("have.text", "$100.00").evidence("subtotal 100.00");
    cy.tid("summary-shipping").should("have.text", "Free").evidence("shipping is free");
    cy.tid("summary-total").should("have.text", "$100.00");
  });

  it("SHIP-03 A discount that drops the order below $100 brings shipping back", () => {
    cy.addToCartApi(P.earbuds);
    cy.addToCartApi(P.hub);
    cy.visit("/cart");
    cy.tid("coupon-input").type("SEMINAR10");
    cy.tid("coupon-apply").click();
    cy.tid("summary-discount").should("have.text", "-$10.00").evidence("10.00 discount");
    cy.tid("summary-shipping").should("have.text", "$5.00").evidence("shipping charged on 90.00");
    cy.tid("summary-total").should("have.text", "$95.00").evidence("100 - 10 + 5");
  });

  it("SHIP-04 The FREESHIP coupon removes shipping below the threshold", () => {
    cy.addToCartApi(P.webcam, 2);
    cy.visit("/cart");
    cy.tid("coupon-input").type("freeship");
    cy.tid("coupon-apply").click();
    cy.tid("coupon-applied").should("contain.text", "FREESHIP").evidence("code is case-insensitive");
    cy.tid("summary-shipping").should("have.text", "Free").evidence("shipping waived");
    cy.tid("summary-total").should("have.text", "$99.98");
  });
});

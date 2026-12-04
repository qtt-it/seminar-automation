import { P, SHIPPING } from "../support/commands";

function fillShipping(v: Partial<typeof SHIPPING> = {}) {
  const data = { ...SHIPPING, ...v };
  (Object.keys(data) as (keyof typeof SHIPPING)[]).forEach((k) => {
    cy.tid(k).clear();
    if (data[k]) cy.tid(k).type(data[k]);
  });
}

describe("CHK - Checkout", () => {
  beforeEach(() => cy.loginApi("demo"));

  it("CHK-01 A customer can buy a product from catalogue to confirmation", () => {
    cy.visit("/products");
    cy.card(P.headphones).find('[data-testid="add-to-cart"]').click();
    cy.tid("cart-badge").should("have.text", "1").evidence("product added to cart");
    cy.tid("cart-link").click();
    cy.tid("cart-item-name").should("have.text", "Aria Wireless Headphones").evidence("cart holds the product");
    cy.tid("checkout-btn").click();
    cy.tid("checkout-title").should("be.visible");
    fillShipping();
    cy.tid("summary-total").should("have.text", "$129.50").evidence("total before paying");
    cy.tid("place-order").evidence("shipping details filled in").click();
    cy.location("pathname").should("match", /^\/orders\/ORD-\d+$/);
    cy.tid("order-success").should("contain.text", "Your order has been placed").evidence("order confirmation");
    cy.tid("order-id").should("have.text", "ORD-1001");
    cy.tid("order-status").should("have.text", "PENDING").evidence("new order is PENDING");
    cy.tid("cart-badge").should("have.text", "0");
  });

  it("CHK-02 Required shipping fields are validated", () => {
    cy.addToCartApi(P.mouse);
    cy.visit("/checkout");
    fillShipping({ fullName: "", phone: "", address: "", city: "" });
    cy.tid("place-order").click();
    cy.tid("fullName-error").should("have.text", "Full name is required").evidence("full name required");
    cy.tid("phone-error").should("have.text", "Phone number is required");
    cy.tid("address-error").should("have.text", "Address is required").evidence("address required");
    cy.tid("city-error").should("have.text", "City is required");
    cy.location("pathname").should("eq", "/checkout");
  });

  it("CHK-03 A 9-digit phone number is rejected", () => {
    cy.addToCartApi(P.mouse);
    cy.visit("/checkout");
    fillShipping({ phone: "090123456" });
    cy.tid("place-order").click();
    cy.tid("phone-error").should("have.text", "Phone must be 10 digits and start with 0").evidence("9 digits is rejected");
  });

  it("CHK-04 An address shorter than 10 characters is rejected", () => {
    cy.addToCartApi(P.mouse);
    cy.visit("/checkout");
    fillShipping({ address: "12 Le Loi" });
    cy.tid("place-order").click();
    cy.tid("address-error").should("have.text", "Address must be at least 10 characters").evidence("9 characters is rejected");
  });

  it("CHK-05 Paying by card is recorded on the order", () => {
    cy.addToCartApi(P.mouse);
    cy.visit("/checkout");
    fillShipping();
    cy.tid("payment-CARD").click().evidence("card selected");
    cy.tid("place-order").click();
    cy.tid("order-success").should("be.visible");
    cy.contains("p", "Card").should("be.visible").evidence("order paid by card");
    cy.tid("summary-total").should("have.text", "$29.99");
  });

  it("CHK-06 Checkout is blocked when the cart is empty", () => {
    cy.visit("/checkout");
    cy.tid("checkout-empty").should("contain.text", "Nothing to check out").evidence("nothing to check out");
    cy.tid("place-order").should("not.exist");
  });

  it("CHK-07 Buying the last units takes the product out of stock", () => {
    cy.addToCartApi(P.microphone, 3);
    cy.visit("/checkout");
    fillShipping();
    cy.tid("checkout-items").should("contain.text", "3 × Studio USB Microphone").evidence("buying all 3 units");
    cy.tid("place-order").click();
    cy.tid("order-success").should("be.visible");
    cy.visit(`/products/${P.microphone}`);
    cy.tid("stock-status").should("have.text", "Out of stock").evidence("product is now out of stock");
    cy.tid("detail-add").should("be.disabled");
  });
});

import { P } from "../support/commands";

const prices = () => cy.tid("product-price").then(($els) => [...$els].map((el) => Number(el.textContent!.replace("$", ""))));

describe("CAT - Browse the catalogue", () => {
  it("CAT-01 The catalogue lists all 12 products", () => {
    cy.visit("/products");
    cy.tid("product-card").should("have.length", 12);
    cy.tid("result-count").should("have.text", "12 products").evidence("12 products counted");
    cy.card(P.headphones).within(() => {
      cy.tid("product-name").should("have.text", "Aria Wireless Headphones");
      cy.tid("product-price").should("have.text", "$129.50");
    });
    cy.card(P.headphones).evidence("card shows name and price");
  });

  it("CAT-02 Searching by keyword returns only matching products", () => {
    cy.visit("/products");
    cy.tid("search-input").type("keyboard");
    cy.tid("search-btn").click();
    cy.tid("result-count").should("have.text", "2 products").evidence("2 results for keyboard");
    cy.tid("product-name").each(($n) => expect($n.text().toLowerCase()).to.contain("keyboard"));
    cy.tid("product-grid").evidence("every result contains the keyword");
  });

  it("CAT-03 A search with no match shows an empty state that can be cleared", () => {
    cy.visit("/products");
    cy.tid("search-input").type("zzzz{enter}");
    cy.tid("empty-results").should("contain.text", "No products match").evidence("empty state is shown");
    cy.tid("clear-search").click();
    cy.tid("product-card").should("have.length", 12);
    cy.tid("result-count").evidence("full list is back after clearing");
  });

  it("CAT-04 Filtering by category shows only that category", () => {
    cy.visit("/products");
    cy.tid("category-Audio").click().should("have.attr", "aria-pressed", "true").evidence("Audio filter selected");
    cy.tid("product-card").should("have.length", 3);
    cy.tid("product-category").each(($c) => expect($c.text()).to.eq("Audio"));
    cy.tid("product-grid").evidence("3 Audio products only");
  });

  it("CAT-05 Sorting by price, low to high", () => {
    cy.visit("/products");
    cy.tid("sort-select").select("price-asc").evidence("sort set to low to high");
    cy.card(P.keypad).should("exist");
    cy.tid("product-price").first().should("have.text", "$24.00");
    prices().then((list) => expect(list).to.deep.eq([...list].sort((a, b) => a - b)));
    cy.tid("product-grid").evidence("cheapest product first");
  });

  it("CAT-06 Sorting by price, high to low", () => {
    cy.visit("/products");
    cy.tid("sort-select").select("price-desc");
    cy.tid("product-price").first().should("have.text", "$349.00");
    prices().then((list) => expect(list).to.deep.eq([...list].sort((a, b) => b - a)));
    cy.tid("product-grid").evidence("most expensive product first");
  });

  it("CAT-07 The product page shows name, price, description and related items", () => {
    cy.visit("/products");
    cy.card(P.keyboard).find('[data-testid="product-name"]').click();
    cy.location("pathname").should("eq", `/products/${P.keyboard}`);
    cy.tid("detail-name").should("have.text", "Tactile 75 Mechanical Keyboard").evidence("product name");
    cy.tid("detail-price").should("have.text", "$79.00").evidence("product price");
    cy.tid("detail-description").should("contain.text", "Hot-swappable");
    cy.tid("stock-status").should("have.text", "In stock");
    cy.tid("related-card").should("have.length", 2);
    cy.tid("related-products").evidence("two related keyboards");
  });

  it("CAT-08 An out-of-stock product cannot be added to the cart", () => {
    cy.visit("/products");
    cy.card(P.keypad).within(() => {
      cy.tid("out-of-stock").should("be.visible");
      cy.tid("add-to-cart").should("not.exist");
    });
    cy.card(P.keypad).evidence("no add button on the card");
    cy.visit(`/products/${P.keypad}`);
    cy.tid("stock-status").should("have.text", "Out of stock").evidence("out of stock status");
    cy.tid("detail-add").should("be.disabled").and("have.text", "Unavailable").evidence("add button is disabled");
  });

  it("CAT-09 Quantity cannot go above what is left in stock", () => {
    cy.visit(`/products/${P.microphone}`);
    cy.tid("stock-status").should("have.text", "Only 3 left in stock").evidence("3 units left");
    cy.tid("qty-minus").should("be.disabled");
    cy.tid("qty-plus").click().click();
    cy.tid("qty-value").should("have.text", "3");
    cy.tid("qty-plus").should("be.disabled").evidence("plus is disabled at 3");
  });

  it("CAT-10 An unknown product id shows a not-found page", () => {
    cy.visit("/products/999");
    cy.tid("product-missing").should("contain.text", "Product not found").evidence("product not found");
  });

  it("CAT-11 A visitor who adds to cart is asked to sign in", () => {
    cy.visit("/products");
    cy.card(P.mouse).find('[data-testid="add-to-cart"]').evidence("visitor clicks add to cart").click();
    cy.location("pathname").should("eq", "/login");
    cy.tid("login-required").should("be.visible").evidence("redirected to sign in");
  });
});

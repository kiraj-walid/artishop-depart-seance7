const { expect } = require("chai");
const { calculerTotal, verifierQuantite } = require("../../src/panier");

// Exemple du cours (slide « Premier test unitaire ArtiShop »).
// Activité 4 : ajoutez un it par ligne de votre tableau de cas de test,
// et placez le panier commun dans un beforeEach.
describe("Panier – calculerTotal", () => {

  it("TC01- quantité 0 → erreur", () => {
    const tajines = { price: 250, quantity: 0 };
    expect(() => verifierQuantite(tajines.quantity, 12)).to.throw(RangeError, "La quantité doit être un entier positif");
  });
  it("TC02- quantité 1 → OK", () => {
    const tajines = { price: 250, quantity: 1 };
    expect(() => verifierQuantite(tajines.quantity, 12)).to.not.throw();
  });
  it("TC03- quantité 12 → OK", () => {
    const tajines = { price: 250, quantity: 12 };
    expect(() => verifierQuantite(tajines.quantity, 12)).to.not.throw();
  });
  it("TC04- quantité 13 → erreur", () => {
    const tajines = { price: 250, quantity: 13 };
    expect(() => verifierQuantite(tajines.quantity, 12)).to.throw(RangeError, "Stock insuffisant");
  });
  it("TC05- 2 tajines de Safi à 250 MAD, livraison Rabat → 500 + 35 = 535", () => {
    // Arrange : 2 tajines de Safi à 250 MAD
    const tajines = { price: 250, quantity: 2 };
    // Act
    const total = calculerTotal([tajines], { ville: "Rabat" });
    // Assert : 500 + 35
    expect(total).to.equal(535);
  });
  it("TC06- 4 tajines de Safi à 250 MAD, livraison Rabat → 1000 + 0 = 1000", () => {
    // Arrange : 4 tajines de Safi à 250 MAD
    const tajines = { price: 250, quantity: 4 };
    // Act
    const total = calculerTotal([tajines], { ville: "Rabat" });
    // Assert : 1000 + 0
    expect(total).to.equal(1000);
  });
  it("applique RAMADAN20 (−20 %)", () => {
    // Arrange : 2 tajines de Safi à 250 MAD
    const tajines = { price: 250, quantity: 2 };
    // Act
    const total = calculerTotal([tajines], { ville: "Rabat", codes: ["RAMADAN20"] });
    // Assert : 500 × 0,8 + 35
    expect(total).to.equal(435);
  });

  it("TC07- applique RAMADAN20 2fois (-20 %)", () => {
    // Arrange : 2 tajines de Safi à 250 MAD
    const tajines = { price: 250, quantity: 2 };
    // Act
    const total = calculerTotal([tajines], { ville: "Rabat", codes: ["RAMADAN20", "RAMADAN20"] });
    // Assert : 500 × 0,8 + 35
    expect(total).to.equal(435);
  });
  
});

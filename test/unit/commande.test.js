const { expect } = require("chai");
const sinon = require("sinon");
const { passerCommande } = require("../../src/commande");

// Activité 4, étape 3 : deux tests de passerCommande avec un stub Sinon
//   1. paiement accepté → statut "PAYEE", débit du bon montant
//   2. paiement refusé  → statut "REFUSEE"
// Signature : passerCommande(lignes, { ville, codes }, paiement)
describe("Commande – paiement simulé (stub)", () => {
  // À vous !
  it("paiement accepté → statut PAYEE, débit du bon montant", async () => {
    // Arrange : stub du service de paiement
    const paiementStub = { debiter: sinon.stub().resolves({ ok: true, id: "TX123" }) };
    const tajines = { price: 250, quantity: 2 };
    // Act
    const resultat = await passerCommande([tajines], { ville: "Rabat" }, paiementStub);
    // Assert : statut PAYEE, transaction TX123, total correct
    expect(resultat).to.deep.equal({ statut: "PAYEE", total: 535, transaction: "TX123" });
    // Assert : le stub a été appelé avec le bon montant
    expect(paiementStub.debiter.calledOnceWithExactly(535)).to.be.true;
  });
  
  it("paiement refusé → statut REFUSEE", async () => {
    // Arrange : stub du service de paiement
    const paiementStub = { debiter: sinon.stub().resolves({ ok: false }) };
    const tajines = { price: 250, quantity: 2 };
    // Act
    const resultat = await passerCommande([tajines], { ville: "Rabat" }, paiementStub);
    // Assert : statut REFUSEE, total correct
    expect(resultat).to.deep.equal({ statut: "REFUSEE", total: 535 });
    // Assert : le stub a été appelé avec le bon montant
    expect(paiementStub.debiter.calledOnceWithExactly(535)).to.be.true;
  });
});

// Exercice 2
console.log("Exercice 2");

let prix = "250";
let quantite = "3";
const tauxTVA = 0.20;

console.log(typeof prix);
console.log(typeof quantite);
console.log(typeof tauxTVA);

console.log(prix + quantite);
console.log(prix * quantite);

prix = Number(prix);
quantite = Number(quantite);

let montantHT = prix * quantite;
let montantTVA = montantHT * tauxTVA;
let montantTTC = montantHT + montantTVA;

console.log("HT :", montantHT);
console.log("TVA :", montantTVA);
console.log("TTC :", montantTTC);

// Exercice 3
console.log("Exercice 3");

let produit = {
    id: 1,
    nom: "Clavier",
    prix: 250,
    quantite: 2,
    categorie: "Informatique"
};

console.log(produit);

produit.prix = 280;
produit.disponible = true;
produit.description = null;

delete produit.categorie;

console.log(produit.marque);
console.log(produit);

// Exercice 4
console.log("Exercice 4");

let p1 = {
    nom: "Souris",
    prix: 150
};

let p2 = p1;
p2.prix = 200;

console.log(p1.prix);
console.log(p2.prix);

let p3 = {...p1};
p3.prix = 300;

console.log(p1);
console.log(p2);
console.log(p3);

console.log(p1 === p2);
console.log(p1 === p3);

// Exercice 5
console.log("Exercice 5");

let panier = [
    {id: 1, nom: "Clavier", prix: 250},
    {id: 2, nom: "Souris", prix: 150},
    {id: 3, nom: "Ecran", prix: 1800}
];

console.log(panier.length);
console.log(panier[0]);
console.log(panier[panier.length - 1]);

panier.push({id: 4, nom: "Casque", prix: 350});
panier.unshift({id: 5, nom: "Webcam", prix: 400});

panier.pop();
panier.shift();
panier.splice(1, 1);
panier.reverse();

let copiePanier = [...panier];

copiePanier[0].prix = 2000;

console.log(panier);
console.log(copiePanier);
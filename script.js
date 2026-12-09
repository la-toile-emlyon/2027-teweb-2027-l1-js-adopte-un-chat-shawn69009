const { createElement } = require("react");

const cats = [
  { name: "Billy", age: 3, isAdopted: false,
    picture: "https://placecats.com/300/300" },
  { name: "Lucky", age: 1, isAdopted: false,
    picture: "https://placecats.com/300/301" },
  { name: "Symba", age: 4, isAdopted: false,
    picture: "https://placecats.com/300/302" },
  { name: "Léo", age: 2, isAdopted: false,
    picture: "https://placecats.com/300/303" },
  { name: "Milo", age: 1, isAdopted: false,
    picture: "https://placecats.com/300/304" },
  { name: "Charly", age: 6, isAdopted: false,
    picture: "https://placecats.com/300/305" },
];

// Écris ton code sous cette ligne

console.log(`${cats.length} chats à adopter.`);

const cardsContainer = document.querySelector(".cards");
// console.log(cardsContainer); OK

const adoptedCount = document.querySelector("#adopted-count");
// console.log(adoptedCount); OK

function createCard(cat) {
  const card= document.createElement("figure");
  figure.classList.add("card");

  const cardImg= document.createElement("img");
  cardImg.classList.add("card-img");
  
}
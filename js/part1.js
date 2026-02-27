"use strict";
console.log("Hello");
/**
 * Returns a string of the count and Bet or Hold
 * @param {array} cards - an array of cards
 * @returns {string} - message
 */
function countCards(cards) {
  //use a forEach to iterate through array
  let counter = 0;
  cards.forEach((card) => {
    // console.log(typeof card);
    //evaluate the card and provide a value
    if (typeof card === "number") {
      if (card <= 6) {
        counter += 1;
        console.log("Add 1: ", card);
        console.log("Current count: ", counter);
      } else if (card < 10) {
        console.log("No change: ", card);
        console.log("Current count: ", counter);
      } else {
        counter -= 1;
        console.log("Subtract 1: ", card);
        console.log("Current count: ", counter);
      }
    } else {
      if (card === "J" || card === "Q" || card === "K" || card === "A") {
        counter -= 1;
        console.log("Subtract 1: ", card);
        console.log("Current count: ", counter);
      }
    }
  });
  if (counter > 0) {
    return `${counter} Bet`;
  } else {
    return `${counter} Hold`;
  }
}
let myArray = [5, 11];
let myNewArray = myArray.map((item) => item + 10);
console.log(myArray, myNewArray);

//uncomment following test code after implementing the function
console.log(countCards([2, 3, 7, "K", "A"]));
console.log(countCards([2, 3, 4, 5, 6]));
console.log(countCards([7, 8, 9]));
console.log(countCards([10, "J", "Q", "K", "A"]));
console.log(countCards([3, 7, "Q", 8, "A"]));
console.log(countCards([2, 2, 10]));
console.log(countCards([2, 9, "J", 2, 7]));
console.log(countCards([3, 2, "A", 10, "K"]));

// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;
const bill = Number(billText);
const leftover = bill % friends;
const eachShare = (bill - leftover) / friends;
console.log("total bill:", bill);
console.log("Each friend share:", eachShare);
console.log("Leftover:", leftover);
const isEvenFriends = (friends % 2) === 0;
console.log("isEvenFriends", isEvenFriends);
const canPay = wallet >= eachShare && bill > 0;
console.log("Enough money in wallet and bill > 0", canPay);
console.log('Number("ten") result:', Number("ten"));
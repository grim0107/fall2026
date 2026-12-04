// IT-102 JavaScript Arrays and For Loops Assignment
// Mini Store: Inventory Display
// Matt Grimm

// create variable, store an array containing products sold by store
// the array creates an ordered list of different items intead of just one string
const inventory = ["Milk", "Bread", "Eggs", "Rice", "Apples", "Butter"];

// initialize count of inventory
let inventoryCount = inventory.length

// print inventory
console.log(inventory.length, "Items in Store");
console.log("Store Inventory: ");

// display inventory using a for loop
// the for loop starts at 0 because 0 is for the first index place in the array
// when the for loop counter increases i = i+1 and it counts to the next inxex spot 
// then uses console.log to print inventory array indxex i item
// it stops counting when the index length gets to the last array index spot

for (let i = 0; i < inventory.length; i++) {
    console.log(inventory[i]);
}

/* 
Test Output:


6 Items in Store
Store Inventory: 
Milk
Bread
Eggs
Rice
Apples
Butter


*/

// ****************************************
// Matt Grimm
// IT 102
// JavaScript Loops Part 2 (While)
// ****************************************

// ****************************************
// initialize variables

// initial number of cartons available
let currentInventory = 3;

// refill to target number of cartons
let targetInventory = 10;

// init counter
let count = 0;

// init min order qty
// change from 1 to higher levels if milk vendor
// requires orders in higher quantities
let num = 1;

// init inventory added accumulator
let addInventory = 0;
// ****************************************


// ****************************************
// output
console.log('Current Inventory level is: ' + currentInventory);
console.log('Target Inventory level is: ' + targetInventory);

// restock if current inventory < target inventory
if (currentInventory < targetInventory) {
    console.log('Restocking Milk!')
    // do increase inventory while inventory is less than 10
    // exit loop when inventory reaches 10
    while (currentInventory < targetInventory) {
        // count += 1 (counter)
        // total = total += num (accumulator)
        
        // Increase the current inventory by min order qty
        currentInventory += num; // accumulator for sum of inventory 
        addInventory += num; // accumulator for total inventory added
        count += 1; // increases a counter for counting number of loops

        // Display the updated inventory using console.log()
        console.log(currentInventory)

        // repeats until the target inventory has been reached
    }

    console.log('Inventory Level was increased by: ' + addInventory);
    console.log('New Inventory level is: ' + currentInventory);
    console.log('Restocking Iterations: ' + count);
    console.log('Inventory restocking complete!');
} // close if

// else don't restock
else{
    console.log('Not Restocking Milk!')
} // close else 

// ****************************************    

/*
// ****************************************
// Testing
// ****************************************
Test 1
// initial number of cartons available
let currentInventory = 3;

// refill to target number of cartons
let targetInventory = 10;

output:
Current Inventory level is: 3
Target Inventory level is: 10
Restocking Milk!
4
5
6
7
8
9
10
Inventory Level was increased by: 7
New Inventory level is: 10
Restocking Iterations: 7
Inventory restocking complete!

****************************************
Test 2
// initial number of cartons available
let currentInventory = 5;

// refill to target number of cartons
let targetInventory = 10;

output:
Current Inventory level is: 5
Target Inventory level is: 10
Restocking Milk!
6
7
8
9
10
Inventory Level was increased by: 5
New Inventory level is: 10
Restocking Iterations: 5
Inventory restocking complete!

****************************************
Test 3
// initial number of cartons available
let currentInventory = 10;

// refill to target number of cartons
let targetInventory = 10;

output:
Current Inventory level is: 10
Target Inventory level is: 10
Not Restocking Milk!

// ****************************************
/*
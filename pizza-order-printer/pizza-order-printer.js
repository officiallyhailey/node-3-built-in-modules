/* -------------------------
🍕 Pizza Order Printer
----------------------------
Make a Node.js app that prints pizza orders to the console.

Check the README.md file for instructions.
------------------------- */

// import fs - file system
import fs from "fs/promises";
// const fs = require("fs/promises");

// Get user input from the command line
const command = process.argv[2];
const orderNum = process.argv[3];

async function printOrders() {
  const data = await fs.readFile("data.json", "utf8");
  const orders = JSON.parse(data);

  if (command === "getAllOrders") {
    orders.forEach((order) => console.log(order));
  } else if (command === "getOneOrder") {
    const order = orders[orderNum];
    if (!order) {
      console.log("Order not found. Please enter a valid order number.");
    } else {
      console.log(order);
    }
  }
}

printOrders();

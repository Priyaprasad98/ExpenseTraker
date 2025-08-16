//external module
const express = require("express");
const transactionRouter = express.Router();

//local module
const transactionController = require("../controllers/transactionController");


// Get all transactions
transactionRouter.get("/", transactionController.getTransaction);


// Get single transaction by ID
transactionRouter.get("/:id", transactionController.getSingleTransaction);

// Add transaction
transactionRouter.post("/", transactionController.postTransaction);


// Delete transaction
transactionRouter.delete("/:id", transactionController.deleteTransaction);


// Update transaction
transactionRouter.put("/:id", transactionController.updateTransaction);


module.exports = transactionRouter;
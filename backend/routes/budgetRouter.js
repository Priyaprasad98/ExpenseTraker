//external module
const express = require("express");
const budgetRouter = express.Router();

//local module
const budgetController = require("../controllers/budgetController");


budgetRouter.get("/", budgetController.getBudget);

budgetRouter.post("/", budgetController.postBudget);

budgetRouter.delete("/:id", budgetController.deleteBudget);

budgetRouter.put("/:id", budgetController.updateBudget);

budgetRouter.get("/:id", budgetController.getSingleBudget);

module.exports = budgetRouter;
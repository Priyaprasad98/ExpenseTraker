const mongoose = require("mongoose");

const budgetSchema = new mongoose.Schema({
    budgetCategory: {
      type: String,
      required: true
    },
    budgetAmount: {
      type: Number,
      required: true
    }
    
});

module.exports = mongoose.model("Budgets", budgetSchema);

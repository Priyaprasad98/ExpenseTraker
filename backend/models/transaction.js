const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
    date: { 
      type: Date, 
      default: Date.now,
      required: true
    },
    description: {
      type: String
    },
    category: {
      type: String,
      required: true
    },
    transactionType: { 
      type: String, 
      enum: ["Income", "Expense"],
      required: true
    },
    amount: {
      type: Number,
      required: true
    }
    
});

module.exports = mongoose.model("Transaction", transactionSchema);

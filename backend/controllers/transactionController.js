const Transaction = require("../models/transaction");

exports.postTransaction = async (req,res,next) => {
  console.log(req.body);
  try {
        const newTransaction = new Transaction(req.body);
        await newTransaction.save();
        res.status(201).json({ message: "Transaction added", transaction: newTransaction });
    } catch (err) {
      console.error("PostTransaction Error:", err);
        res.status(500).json({ error: err.message });
    }
};

exports.getTransaction = async (req,res,next) => {
   try {
        const transactions = await Transaction.find().sort({ date: -1 });
        const formatted = transactions.map(tx => ({
          ...tx._doc, // spread all other fields
          date: tx.date.toLocaleDateString("en-GB") // dd/mm/yyyy format //overwriting
        }));
        res.json(formatted);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getSingleTransaction = async (req,res,next) => {
   try {
        const { id } = req.params;
        const transaction = await Transaction.findById(id);
        if (!transaction) {
      return res.status(404).json({ error: "Transaction not found" });
    }
        const formatted = {
          ...transaction._doc, // spread all other fields
          date: transaction.date.toISOString().split("T")[0] // dd/mm/yyyy format //overwriting
        };
        res.json(formatted);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteTransaction = async (req,res,next) => {
    const id = req.params.id;
  try {
        const afterDeleteTransaction = await Transaction.findByIdAndDelete(id);
        res.status(201).json({ message: "Transaction deleted", transaction: afterDeleteTransaction });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateTransaction = async (req,res,next) => {
    const id = req.params.id;
    const {date, description, category, transactionType, amount} = req.body;
    console.log(req.params.id);
      try {
        const transaction = await Transaction.findById(id);
        if(!transaction) {
          return res.status(404).json({ error: "Transaction not found" });
        }
        transaction.date = date;
        transaction.description = description;
        transaction.category = category;
        transaction.transactionType = transactionType;
        transaction.amount = amount;
        await transaction.save();
        res.status(201).json({ message: "Transaction updated", transaction: transaction });
       } catch (err) {
          res.status(500).json({ error: err.message });
       }    
};

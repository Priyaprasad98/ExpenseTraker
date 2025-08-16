const Budget = require("../models/budgets");

exports.postBudget = async (req,res,next) => {
  console.log(req.body);
  try {
        const newBudget = new Budget(req.body);
        await newBudget.save();
        res.status(201).json({ message: "Budget added", budget: newBudget });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getBudget = async (req,res,next) => {
   try {
        const budgets = await Budget.find();
        res.json(budgets);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteBudget = async (req,res,next) => {
   try {
    const {id} = req.params;
    console.log(id);
        const afterDeleteBudget = await Budget.findByIdAndDelete(id);
        res.status(201).json({ message: "Budget deleted", budget: afterDeleteBudget });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getSingleBudget = async (req,res,next) => {
   try {
      const { id } = req.params;
      const budget = await Budget.findById(id);
      if (!budget) {
        return res.status(404).json({ error: "Budget not found" });
      }
      res.json(budget); 
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
};

exports.updateBudget = async (req,res,next) => {
    const {id} = req.params;
    const {budgetCategory, budgetAmount} = req.body;
    console.log(id);
      try {
        const budget = await Budget.findById(id);
        if(!budget) {
          return res.status(404).json({ error: "Budget not found" });
        }
        budget.budgetCategory = budgetCategory;
        budget.budgetAmount = budgetAmount;
        await budget.save();
        res.status(201).json({ message: "Transaction updated", budget: budget });
       } catch (err) {
          res.status(500).json({ error: err.message });
       }    
};
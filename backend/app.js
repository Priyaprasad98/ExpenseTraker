//global module
const path = require("path");

//external module
const express = require("express");
const cors = require("cors") ;
const mongoose = require("mongoose");
require('dotenv').config();
const DB_PATH = process.env.DB_PATH;

//local module
const transactionRouter = require("./routes/transactionRouter");
const budgetRouter = require("./routes/budgetRouter");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname,"..", "frontend")));
app.use(cors());

app.use((req,res,next) => {
  console.log(req.url,req.method);
  next();
});

app.use("/api/transactions", transactionRouter);

app.use("/api/budgets", budgetRouter);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "frontend", "index.html"));
});  
app.get("/transactions", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "frontend", "transactions.html"));
});
app.get("/budgets", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "frontend", "budgets.html"));
});
app.get("/add-transaction", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "frontend", "add-transaction.html"));
});
app.get("/edit-transaction/:id", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "frontend", "add-transaction.html"));
});
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});



const port = 3090;
mongoose.connect(DB_PATH).then(() => {
  app.listen(port,() => {
  console.log(`server is running on http://localhost:${port}`);
});
}).catch((err)=> {
  console.log("error while connecting to mongo:",err);
});
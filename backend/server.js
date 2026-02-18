const express = require("express");
const cors = require("cors");

const membersRoute = require("./routes/members");
const expensesRoute = require("./routes/expenses");
const debtsRoute = require("./routes/debts");
const transactionsRoute = require("./routes/transactions");
const resetRoute = require("./routes/reset");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/members", membersRoute);
app.use("/expenses", expensesRoute);
app.use("/debts", debtsRoute);
app.use("/transactions", transactionsRoute);
app.use("/reset", resetRoute);


app.listen(5000, () => {
  console.log("Server running on port 5000");
});

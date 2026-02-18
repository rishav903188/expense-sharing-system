import AddMember from "./components/AddMember";
import AddExpense from "./components/AddExpense";
import Dashboard from "./components/Dashboard";
import Transactions from "./components/Transactions";
import MemberFilter from "./components/MemberFilter";
import ResetButton from "./components/ResetButton";

function App() {
  return (
    <div className="container">
      <h1>Expense Sharing System</h1>
      <AddMember />
      <AddExpense />
      <Dashboard />
      <MemberFilter />
      <Transactions />
      <ResetButton />
    </div>
  );
}

export default App;

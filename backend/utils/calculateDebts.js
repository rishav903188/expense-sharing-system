function calculateDebts(members, expenses) {
  const balance = {};

  members.forEach((m) => (balance[m] = 0));

  expenses.forEach((exp) => {
    const share = exp.amount / members.length;

    members.forEach((member) => {
      if (member !== exp.paidBy) {
        balance[member] -= share;
        balance[exp.paidBy] += share;
      }
    });
  });

  const debts = [];

  const creditors = Object.keys(balance).filter((m) => balance[m] > 0);
  const debtors = Object.keys(balance).filter((m) => balance[m] < 0);

  debtors.forEach((debtor) => {
    creditors.forEach((creditor) => {
      if (balance[debtor] < 0 && balance[creditor] > 0) {
        const amount = Math.min(-balance[debtor], balance[creditor]);

        balance[debtor] += amount;
        balance[creditor] -= amount;

        debts.push({
          from: debtor,
          to: creditor,
          amount: amount.toFixed(2),
        });
      }
    });
  });

  return debts;
}

module.exports = calculateDebts;

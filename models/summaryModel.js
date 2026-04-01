const db = require('../db/database');
function getSummary() {
  const stmt = db.prepare(`
    SELECT
      COALESCE(SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END), 0) AS totalIncome,
      COALESCE(SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END), 0) AS totalExpense
    FROM records
  `);
  const result = stmt.get();
  return {
    totalIncome: result.totalIncome,
    totalExpense: result.totalExpense,
    netBalance: result.totalIncome - result.totalExpense,
  };
}

function getCategorySummary() {
  const stmt = db.prepare(`
    SELECT
      category,
      type,
      SUM(amount) AS total
    FROM records
    GROUP BY category, type
    ORDER BY category
  `);
  return stmt.all();
}


function getMonthlySummary() {
  const stmt = db.prepare(`
    SELECT
      SUBSTR(date, 1, 7) AS month,
      COALESCE(SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END), 0) AS totalIncome,
      COALESCE(SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END), 0) AS totalExpense
    FROM records
    GROUP BY SUBSTR(date, 1, 7)
    ORDER BY month DESC
  `);
  return stmt.all();
}

module.exports = { getSummary, getCategorySummary, getMonthlySummary };

import React, { useState, useEffect } from "react";

export function CategorySelect({ category }) {

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {

    const fetchTransactions = async () => {
      try {

        setLoading(true);
        setError(null);

        const response = await fetch(
          `http://localhost:3000/transactions?category=${category}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch transactions");
        }

        const data = await response.json();

        setTransactions(data);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();

  }, [category]);

  // Calculate total spent (negative amounts)
  const totalSpent = transactions
    .filter((t) => t.amount < 0)
    .reduce((sum, t) => sum + t.amount, 0);

  if (loading) return <p>Loading transactions...</p>;

  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <>
      <h3>Transactions</h3>

      {transactions.length === 0 && <p>No transactions found</p>}

      {transactions.map((t) => (
        <div key={t.id}>
          <p>Description: {t.description}</p>
          <p>Amount: {t.amount}</p>
          <p>Category: {t.category}</p>
          <p>Status: {t.status}</p>
          <hr />
        </div>
      ))}

      <h4>
        Total Spent ({category}): {totalSpent}
      </h4>
    </>
  );
}

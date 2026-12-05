import { useState } from "react";

import AddTransactionForm from "./components/AddTransactionForm/AddTransactionForm.jsx";
import { PlusIcon } from "./components/Icons/Icons.jsx";
import Modal from "./components/Modal/Modal.jsx";
import TransactionTable from "./components/TransactionTable/TransactionTable.jsx";
import { transactions as initialTransactions } from "./data/transactions.js";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const sortedTransactions = [...transactions].sort((a, b) =>
    b.date.localeCompare(a.date),
  );

  function openModal() {
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
  }

  function handleAddTransaction(formData) {
    const amount = Number(formData.amount);

    const newTransaction = {
      id: Date.now(),
      date: formData.date,
      description: formData.description,
      income: formData.type === "income" ? amount : null,
      expense: formData.type === "expense" ? amount : null,
    };

    setTransactions([...transactions, newTransaction]);
    closeModal();
  }

  function handleDeleteTransaction(id) {
    setTransactions(transactions.filter((item) => item.id !== id));
  }

  return (
    <div className="card">
      <div className="header">
        <h2 className="title">تراکنش‌ها</h2>

        <button className="add-button" onClick={openModal}>
          <PlusIcon />
          افزودن تراکنش
        </button>
      </div>

      <TransactionTable
        transactions={sortedTransactions}
        onDelete={handleDeleteTransaction}
      />

      {isModalOpen && (
        <Modal title="افزودن تراکنش" onClose={closeModal}>
          <AddTransactionForm
            onAdd={handleAddTransaction}
            onCancel={closeModal}
          />
        </Modal>
      )}
    </div>
  );
}

export default App;

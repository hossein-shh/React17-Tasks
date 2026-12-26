import { useState } from "react";

import AddTransactionForm from "../../components/AddTransactionForm/AddTransactionForm.jsx";
import { PlusIcon } from "../../components/Icons/Icons.jsx";
import Modal from "../../components/Modal/Modal.jsx";
import TransactionTable from "../../components/TransactionTable/TransactionTable.jsx";
import "./ExpensesPage.css";

function ExpensesPage() {
  // فقط وضعیت باز بودن مودال اینجا نگهداری می شود
  const [isModalOpen, setIsModalOpen] = useState(false);

  function openModal() {
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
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

      <TransactionTable />

      {isModalOpen && (
        <Modal title="افزودن تراکنش" onClose={closeModal}>
          <AddTransactionForm onClose={closeModal} />
        </Modal>
      )}
    </div>
  );
}

export default ExpensesPage;

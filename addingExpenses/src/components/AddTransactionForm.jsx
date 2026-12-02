import { useState } from "react";

import { CalendarIcon } from "./Icons.jsx";
import "./AddTransactionForm.css";

function AddTransactionForm({ onAdd, onCancel }) {
  const [formData, setFormData] = useState({
    date: "",
    amount: "",
    type: "income",
    description: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    onAdd(formData);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-row">
        <label htmlFor="date">تاریخ</label>

        <div className="date-field">
          <input
            id="date"
            name="date"
            type="text"
            placeholder="1404/06/31"
            pattern="\d{4}/\d{2}/\d{2}"
            title="تاریخ را به شکل 1404/06/01 وارد کنید"
            value={formData.date}
            onChange={handleChange}
            required
          />
          <CalendarIcon />
        </div>
      </div>

      <div className="form-row">
        <label htmlFor="amount">مبلغ (تومان)</label>

        <input
          id="amount"
          name="amount"
          type="number"
          min="1"
          value={formData.amount}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-row">
        <span>نوع تراکنش</span>

        <div className="radio-group">
          <label>
            <input
              type="radio"
              name="type"
              value="income"
              checked={formData.type === "income"}
              onChange={handleChange}
            />
            درآمد
          </label>

          <label>
            <input
              type="radio"
              name="type"
              value="expense"
              checked={formData.type === "expense"}
              onChange={handleChange}
            />
            هزینه
          </label>
        </div>
      </div>

      <div className="form-row">
        <label htmlFor="description">شرح</label>

        <input
          id="description"
          name="description"
          type="text"
          value={formData.description}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-actions">
        <button type="button" className="cancel-button" onClick={onCancel}>
          انصراف
        </button>

        <button type="submit" className="submit-button">
          ثبت
        </button>
      </div>
    </form>
  );
}

export default AddTransactionForm;

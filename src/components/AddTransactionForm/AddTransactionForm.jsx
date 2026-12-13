import { useState } from "react";

import {
  MAX_AMOUNT,
  MAX_DESCRIPTION_LENGTH,
  validateTransaction,
} from "../../utils/validateTransaction.js";
import { CalendarIcon } from "../Icons/Icons.jsx";
import "./AddTransactionForm.css";

function AddTransactionForm({ onAdd, onCancel }) {
  // مقدار فیلدهای فرم
  const [formData, setFormData] = useState({
    date: "",
    amount: "",
    type: "income",
    description: "",
  });
  // پیام خطای هر فیلد
  const [errors, setErrors] = useState({});

  // به‌روز کردن فیلد تغییرکرده و پاک کردن خطای همان فیلد
  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  }

  // اعتبارسنجی و ارسال فرم
  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateTransaction(formData);
    setErrors(validationErrors);

    // اگر خطایی وجود داشت، تراکنش ثبت نمی‌شود
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    // ارسال داده‌ها به والد
    onAdd({ ...formData, description: formData.description.trim() });
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-row">
        <label htmlFor="date">تاریخ</label>

        <div className="form-field">
          <div className="date-field">
            <input
              id="date"
              name="date"
              type="text"
              placeholder="1404/06/31"
              pattern="\d{4}/\d{2}/\d{2}"
              title="تاریخ را به شکل 1404/06/31 وارد کنید"
              value={formData.date}
              onChange={handleChange}
              aria-invalid={Boolean(errors.date)}
              required
            />
            <CalendarIcon />
          </div>

          {errors.date && <p className="form-error">{errors.date}</p>}
        </div>
      </div>

      <div className="form-row">
        <label htmlFor="amount">مبلغ (تومان)</label>

        <div className="form-field">
          <input
            id="amount"
            name="amount"
            type="number"
            min="1"
            max={MAX_AMOUNT}
            value={formData.amount}
            onChange={handleChange}
            aria-invalid={Boolean(errors.amount)}
            required
          />

          {errors.amount && <p className="form-error">{errors.amount}</p>}
        </div>
      </div>

      <div className="form-row">
        <span>نوع تراکنش</span>

        <div className="form-field">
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

          {errors.type && <p className="form-error">{errors.type}</p>}
        </div>
      </div>

      <div className="form-row">
        <label htmlFor="description">شرح</label>

        <div className="form-field">
          <input
            id="description"
            name="description"
            type="text"
            maxLength={MAX_DESCRIPTION_LENGTH}
            value={formData.description}
            onChange={handleChange}
            aria-invalid={Boolean(errors.description)}
            required
          />

          {errors.description && (
            <p className="form-error">{errors.description}</p>
          )}
        </div>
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

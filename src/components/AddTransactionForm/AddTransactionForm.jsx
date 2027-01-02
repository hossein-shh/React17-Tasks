import { useContext, useState } from "react";

import { TransactionContext } from "../../context/TransactionContext.js";
import { ADD_TRANSACTION } from "../../context/transactionReducer.js";
import {
  MAX_AMOUNT,
  validateTransaction,
} from "../../utils/validateTransaction.js";
import { CalendarIcon } from "../Icons/Icons.jsx";
import "./AddTransactionForm.css";

function AddTransactionForm({ onClose }) {
  // دسترسی مستقیم به dispatch
  const { dispatch } = useContext(TransactionContext);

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

    // ساخت تراکنش جدید و ارسال اکشن افزودن
    const amount = Number(formData.amount);

    dispatch({
      type: ADD_TRANSACTION,
      payload: {
        id: Date.now(),
        date: formData.date,
        description: formData.description.trim(),
        income: formData.type === "income" ? amount : null,
        expense: formData.type === "expense" ? amount : null,
      },
    });

    onClose();
  }

  return (
    // noValidate: اعتبارسنجی سفارشی فارسی به جای پیام‌های بومی مرورگر انجام شود
    <form onSubmit={handleSubmit} noValidate>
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
              aria-describedby={errors.date ? "date-error" : undefined}
              required
            />
            <CalendarIcon />
          </div>

          {errors.date && (
            <p id="date-error" className="form-error" role="alert">
              {errors.date}
            </p>
          )}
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
            aria-describedby={errors.amount ? "amount-error" : undefined}
            required
          />

          {errors.amount && (
            <p id="amount-error" className="form-error" role="alert">
              {errors.amount}
            </p>
          )}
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

          {errors.type && (
            <p id="type-error" className="form-error" role="alert">
              {errors.type}
            </p>
          )}
        </div>
      </div>

      <div className="form-row">
        <label htmlFor="description">شرح</label>

        <div className="form-field">
          <input
            id="description"
            name="description"
            type="text"
            value={formData.description}
            onChange={handleChange}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description ? "description-error" : undefined
            }
            required
          />

          {errors.description && (
            <p id="description-error" className="form-error" role="alert">
              {errors.description}
            </p>
          )}
        </div>
      </div>

      <div className="form-actions">
        <button type="button" className="cancel-button" onClick={onClose}>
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

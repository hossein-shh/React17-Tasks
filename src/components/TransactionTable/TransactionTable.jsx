import { useContext } from "react";

import { TransactionContext } from "../../context/TransactionContext.js";
import { DELETE_TRANSACTION } from "../../context/transactionReducer.js";
import { formatNumber } from "../../utils/formatNumber.js";
import { InfoIcon, TrashIcon } from "../Icons/Icons.jsx";
import "./TransactionTable.css";

function TransactionTable() {
  // دسترسی مستقیم به لیست تراکنش ها و dispatch
  const { state, dispatch } = useContext(TransactionContext);

  // مرتب سازی نزولی بر اساس تاریخ
  const transactions = [...state].sort((a, b) => b.date.localeCompare(a.date));

  // وضعیت وقتی تراکنشی وجود ندارد
  if (transactions.length === 0) {
    return (
      <div className="empty">
        <InfoIcon />
        <p>شما هنوز تراکنشی وارد نکرده‌اید</p>
      </div>
    );
  }

  return (
    <table>
      <thead>
        <tr>
          <th>تاریخ</th>
          <th>درآمد (تومان)</th>
          <th>هزینه (تومان)</th>
          <th>شرح</th>
          <th></th>
        </tr>
      </thead>

      <tbody>
        {transactions.map((item) => (
          <tr key={item.id}>
            <td className="date">{item.date}</td>

            <td className="income">
              {item.income ? (
                <span className="number">
                  +{formatNumber(item.income)}
                  <span className="unit"> تومان</span>
                </span>
              ) : null}
            </td>

            <td className="expense">
              {item.expense ? (
                <span className="number">
                  -{formatNumber(item.expense)}
                  <span className="unit"> تومان</span>
                </span>
              ) : null}
            </td>

            <td className="description">{item.description}</td>

            <td className="actions">
              <button
                className="delete-button"
                onClick={() =>
                  dispatch({ type: DELETE_TRANSACTION, payload: item.id })
                }
                aria-label="حذف"
              >
                <TrashIcon />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TransactionTable;

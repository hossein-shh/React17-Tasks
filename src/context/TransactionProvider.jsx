import { useEffect, useReducer } from "react";

import { loadTransactions, saveTransactions } from "../utils/storage.js";
import { TransactionContext } from "./TransactionContext.js";
import { transactionReducer } from "./transactionReducer.js";

function TransactionProvider({ children }) {
  // مقدار اولیه لیست از حافظه مرورگر خوانده می شود
  const [state, dispatch] = useReducer(
    transactionReducer,
    null,
    loadTransactions,
  );

  // ذخیره بعد تغییر لیست
  useEffect(() => {
    saveTransactions(state);
  }, [state]);

  return (
    <TransactionContext.Provider value={{ state, dispatch }}>
      {children}
    </TransactionContext.Provider>
  );
}

export default TransactionProvider;

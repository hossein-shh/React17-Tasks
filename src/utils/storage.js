import { isValidTransaction } from "./validateTransaction.js";

const STORAGE_KEY = "expenseTrackerData";

// خواندن تراکنش ها
export function loadTransactions() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed.filter(isValidTransaction) : [];
  } catch {
    return [];
  }
}

// ذخیره کل لیست
export function saveTransactions(transactions) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

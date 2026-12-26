// نوع اکشن‌هایی که reducer می‌شناسد
export const ADD_TRANSACTION = "ADD_TRANSACTION";
export const DELETE_TRANSACTION = "DELETE_TRANSACTION";
export const EDIT_TRANSACTION = "EDIT_TRANSACTION";

// state همان لیست تراکنش‌هاست
export function transactionReducer(state, action) {
  switch (action.type) {
    // payload: تراکنش جدید
    case ADD_TRANSACTION:
      return [...state, action.payload];

    // payload: شناسه تراکنش
    case DELETE_TRANSACTION:
      return state.filter((item) => item.id !== action.payload);

    // payload: تراکنش ویرایش شده (با همان id)
    case EDIT_TRANSACTION:
      return state.map((item) =>
        item.id === action.payload.id ? { ...item, ...action.payload } : item,
      );

    default:
      return state;
  }
}

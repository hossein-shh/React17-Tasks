import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router";

import Layout from "./components/Layout/Layout.jsx";
import TransactionProvider from "./context/TransactionProvider.jsx";
import DashboardPage from "./pages/DashboardPage/DashboardPage.jsx";
import ExpensesPage from "./pages/ExpensesPage/ExpensesPage.jsx";
import NotFoundPage from "./pages/NotFoundPage/NotFoundPage.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* لایوت ثابت (هدر) به عنوان والد صفحات */}
        <Route element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />

          {/* فقط صفحاتی که به داده تراکنش ها نیاز دارند داخل Provider هستند */}
          <Route
            element={
              <TransactionProvider>
                <Outlet />
              </TransactionProvider>
            }
          >
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/expenses" element={<ExpensesPage />} />
          </Route>

          {/* صفحه ۴۰۴ بیرون از پرووایدر است و به کانتکست دسترسی ندارد */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

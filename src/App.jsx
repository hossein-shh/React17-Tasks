import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router";

import Layout from "./components/Layout/Layout.jsx";
import TransactionProvider from "./context/TransactionProvider.jsx";
import ExpensesPage from "./pages/ExpensesPage/ExpensesPage.jsx";
import NotFoundPage from "./pages/NotFoundPage/NotFoundPage.jsx";

// داشبورد و کتابخانهٔ نمودارها فقط زمانی بارگذاری می‌شوند که به آن‌ها نیاز باشد
const DashboardPage = lazy(
  () => import("./pages/DashboardPage/DashboardPage.jsx"),
);

function DashboardFallback() {
  return (
    <div className="card page-loading" role="status">
      در حال بارگذاری داشبورد…
    </div>
  );
}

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
            <Route
              path="/dashboard"
              element={
                <Suspense fallback={<DashboardFallback />}>
                  <DashboardPage />
                </Suspense>
              }
            />
            <Route path="/expenses" element={<ExpensesPage />} />
          </Route>

          {/* صفحه ۴۰۴ بیرون از Provider است و به context دسترسی ندارد */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

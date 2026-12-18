import { BrowserRouter, Navigate, Route, Routes } from "react-router";

import Layout from "./components/Layout/Layout.jsx";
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
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/expenses" element={<ExpensesPage />} />

          {/* هر مسیر دیگری: صفحه ۴۰۴ (داخل لایوت، هدر نمایش داده می شود) */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

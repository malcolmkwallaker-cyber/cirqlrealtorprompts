import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import { FocusLayout } from "./components/layout/FocusLayout";
import { RequireAuth } from "./components/auth/RequireAuth";
import { useAuthStore } from "./store/authStore";

import LandingPage from "./pages/LandingPage";
import SkillsLibraryPage from "./pages/SkillsLibraryPage";
import SkillDetailPage from "./pages/SkillDetailPage";
import WorkflowPage from "./pages/WorkflowPage";
import DashboardPage from "./pages/DashboardPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import BrandWizardPage from "./pages/BrandWizardPage";
import CheckoutPage from "./pages/CheckoutPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  const hydrate = useAuthStore((s) => s.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/skills" element={<SkillsLibraryPage />} />
          <Route path="/skills/:slug" element={<SkillDetailPage />} />
          <Route
            path="/dashboard"
            element={
              <RequireAuth>
                <DashboardPage />
              </RequireAuth>
            }
          />
        </Route>

        <Route element={<FocusLayout />}>
          <Route path="/skills/:slug/run" element={<WorkflowPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route
            path="/brand-setup"
            element={
              <RequireAuth>
                <BrandWizardPage />
              </RequireAuth>
            }
          />
          <Route path="/checkout/:planId" element={<CheckoutPage />} />
        </Route>

        <Route element={<AppLayout />}>
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

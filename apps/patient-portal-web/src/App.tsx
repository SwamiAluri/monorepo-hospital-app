import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import { LoginPage } from "./pages/Login";
import { DashboardPage } from "./pages/Dashboard";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { SigninMainFlow } from "./components/flows/SigninMainFlow";
import { SignupPasswordFlow } from "./components/flows/SignupPasswordFlow";
import { ForgotPasswordFlow } from "./components/flows/ForgotPasswordFlow";
import { ResetPasswordFlow } from "./components/flows/ResetPasswordFlow";
import { SSOProvidersFlow } from "./components/flows/SSOProvidersFlow";

export const App: React.FC = () => {
  return (
    <div>
      <nav style={{ padding: 12, borderBottom: "1px solid #eee" }}>
        <Link to="/dashboard" style={{ marginRight: 12 }}>Dashboard</Link>
        <Link to="/login">Login</Link>
      </nav>

      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signin-flow" element={<SigninMainFlow />} />
        <Route path="/signup" element={<SignupPasswordFlow />} />
        <Route path="/forgot" element={<ForgotPasswordFlow />} />
        <Route path="/reset" element={<ResetPasswordFlow />} />
        <Route path="/sso" element={<SSOProvidersFlow />} />
        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/" element={<LoginPage />} />
      </Routes>
    </div>
  );
};

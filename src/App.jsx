import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { PermissionsProvider, usePermissions } from "./context/PermissionsContext";
import { FEATURE_PERM_MAP } from "./featurePermissionMap";
import Sidebar from "./components/sidebar";
import { CRMRoutes as CRM } from "./pages/CRM";
import { hasFeature, FEATURES } from "./planAccess";
import "./App.css";

function isAuthenticated() {
  return !!localStorage.getItem("manod_token");
}

function AccessDenied() {
  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", minHeight: "60vh", gap: 16,
    }}>
      <div style={{ fontSize: 64 }}>🔒</div>
      <h2>Access Denied</h2>
      <p>You don't have permission to view this page.</p>
    </div>
  );
}

function PrivateRoute({ children }) {
  if (!isAuthenticated()) return <Navigate to="/login" replace />;
  return children;
}
function FeatureRoute({ feature, children }) {
  return children;
}
function AppLayout() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <main style={{
        marginLeft: "260px",
        flex: 1,
        minHeight: "100vh",
        background: "#f0f4f1",
        padding: "24px 32px",
      }}>
        <Routes>
          <Route path="/"      element={<FeatureRoute feature={FEATURES.CRM}><CRM /></FeatureRoute>} />
          <Route path="/crm/*" element={<FeatureRoute feature={FEATURES.CRM}><CRM /></FeatureRoute>} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <PermissionsProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/*" element={<AppLayout />} />
        </Routes>
      </BrowserRouter>
    </PermissionsProvider>
  );
}

export default App;
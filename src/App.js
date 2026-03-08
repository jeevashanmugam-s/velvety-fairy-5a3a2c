import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "./components/layout/Navbar";
import HomePage from "./pages/HomePage";
import JobsPage from "./pages/JobsPage";
import JobDetailsPage from "./pages/JobDetailsPage";
import SavedJobsPage from "./pages/SavedJobsPage";
import ApplicationsPage from "./pages/ApplicationsPage";
import ProfilePage from "./pages/ProfilePage";
import ToastContainer from "./components/ui/ToastContainer";

function App() {
  const location = useLocation();
  const [routeLoading, setRouteLoading] = useState(false);

  useEffect(() => {
    setRouteLoading(true);
    const timer = setTimeout(() => setRouteLoading(false), 420);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  useEffect(() => {
    const titleMap = {
      "/": "HireSmart | Home",
      "/jobs": "HireSmart | Jobs",
      "/saved": "HireSmart | Saved Jobs",
      "/applications": "HireSmart | Applications",
      "/profile": "HireSmart | Profile"
    };

    const isJobDetails = location.pathname.startsWith("/jobs/");
    document.title = isJobDetails
      ? "HireSmart | Job Details"
      : titleMap[location.pathname] || "HireSmart | AI Job Portal";
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <div className={`route-loader ${routeLoading ? "active" : ""}`} aria-hidden="true" />
      <Navbar />
      <main className="page-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/jobs/:jobId" element={<JobDetailsPage />} />
          <Route path="/saved" element={<SavedJobsPage />} />
          <Route path="/applications" element={<ApplicationsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <ToastContainer />
    </div>
  );
}

export default App;

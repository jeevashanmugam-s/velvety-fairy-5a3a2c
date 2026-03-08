import { createContext, useContext, useEffect, useState } from "react";
import jobs from "../data/jobs";

const AppContext = createContext();

const SAVED_KEY = "hireSmartSavedJobs";
const APPLIED_KEY = "hireSmartAppliedJobs";

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    return fallback;
  }
}

export function AppProvider({ children }) {
  const [savedJobs, setSavedJobs] = useState(() => readStorage(SAVED_KEY, []));
  const [appliedJobs, setAppliedJobs] = useState(() => readStorage(APPLIED_KEY, []));
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    localStorage.setItem(SAVED_KEY, JSON.stringify(savedJobs));
  }, [savedJobs]);

  useEffect(() => {
    localStorage.setItem(APPLIED_KEY, JSON.stringify(appliedJobs));
  }, [appliedJobs]);

  const showToast = (message, type = "success") => {
    const id = Date.now() + Math.random();
    setToasts((current) => [...current, { id, message, type }]);
    setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 3200);
  };

  const isSaved = (jobId) => savedJobs.includes(jobId);

  const saveJob = (jobId) => {
    setSavedJobs((prev) => {
      if (prev.includes(jobId)) {
        showToast("Job removed from saved list", "info");
        return prev.filter((id) => id !== jobId);
      }
      showToast("Job saved successfully");
      return [...prev, jobId];
    });
  };

  const isApplied = (jobId) => appliedJobs.some((item) => item.jobId === jobId);

  const applyToJob = (jobId, applicant) => {
    const job = jobs.find((item) => item.id === jobId);
    if (!job) return;

    setAppliedJobs((prev) => {
      if (prev.some((item) => item.jobId === jobId)) {
        showToast("You already applied for this job", "info");
        return prev;
      }
      showToast("Application submitted");
      return [
        {
          jobId,
          title: job.title,
          company: job.company,
          location: job.location,
          status: "Applied",
          appliedAt: new Date().toISOString(),
          applicant
        },
        ...prev
      ];
    });
  };

  const updateApplicationStatus = (jobId, status) => {
    setAppliedJobs((prev) =>
      prev.map((application) =>
        application.jobId === jobId ? { ...application, status } : application
      )
    );
    showToast(`Application status updated to ${status}`, "info");
  };

  const removeToast = (toastId) => {
    setToasts((current) => current.filter((toast) => toast.id !== toastId));
  };

  const value = {
    savedJobs,
    appliedJobs,
    toasts,
    saveJob,
    isSaved,
    applyToJob,
    isApplied,
    updateApplicationStatus,
    removeToast
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  return useContext(AppContext);
}

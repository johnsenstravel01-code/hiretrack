
import { useState, useEffect } from "react";
import type { Application } from "../types/useApplications";

const STORAGE_KEY = "hiretrack_applications";

export default function useApplications() {
  const [applications, setApplications] = useState<Application[]>(() => {
    try {
      const savedApplications = localStorage.getItem(STORAGE_KEY);

      return savedApplications
        ? JSON.parse(savedApplications)
        : [];
    } catch {
      return [];
    }
  });

  // Save applications whenever state changes
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(applications)
    );
  }, [applications]);

  function addApplication(application: Application) {
    setApplications((previousApplications) => [
      ...previousApplications,
      application,
    ]);
  }

  function deleteApplication(id: number) {
    setApplications((previousApplications) =>
      previousApplications.filter(
        (application) => application.id !== id
      )
    );
  }

function updateApplication(updatedApplication: Application) {
  setApplications((previousApplications) =>
    previousApplications.map((application) =>
      application.id === updatedApplication.id
        ? updatedApplication
        : application
    )
  );
}


  return {
    applications,
    addApplication,
    deleteApplication,
    updateApplication,
  };
}

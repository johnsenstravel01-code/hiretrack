
import { useState } from "react";
import type { Application } from "../features/types/useApplications";

import PageContainer from "../components/layouts/PageContainer";

import ApplicationForm from "../features/applications/ApplicationForm";
import ApplicationStats from "../features/applications/ApplicationStats";
import ApplicationList from "../features/applications/ApplicationList";

import useApplications from "../features/hooks/application.types";

export default function DashboardPage() {
  const {
    applications,
    addApplication,
    deleteApplication,
    updateApplication,
  } = useApplications();

  const [editingApplication, setEditingApplication] =
    useState<Application | null>(null);

  const [showForm, setShowForm] = useState(false);

  const total = applications.length;

  const applied = applications.filter(
    (application) => application.status === "Applied"
  ).length;

  const interview = applications.filter(
    (application) => application.status === "Interview"
  ).length;

  const rejected = applications.filter(
    (application) => application.status === "Rejected"
  ).length;

  const selected = applications.filter(
    (application) => application.status === "Selected"
  ).length;

  return (
    <PageContainer>
      <div className="dashboard-page">

        <button
          className="add-application-toggle"
          onClick={() => {
            if (showForm) {
              setEditingApplication(null);
              setShowForm(false);
            } else {
              setShowForm(true);
            }
          }}
        >
          {showForm ? "✕ Close Form" : "+ Add Application"}
        </button>

        {showForm && (
          <ApplicationForm
            onAdd={(application) => {
              addApplication(application);
              setShowForm(false);
            }}
            editingApplication={editingApplication}
            onUpdate={(updatedApplication) => {
              updateApplication(updatedApplication);
              setEditingApplication(null);
              setShowForm(false);
            }}
            onCancelEdit={() => {
              setEditingApplication(null);
              setShowForm(false);
            }}
          />
        )}

        <ApplicationStats
          total={total}
          applied={applied}
          interview={interview}
          rejected={rejected}
          selected={selected}
        />

        <ApplicationList
          applications={applications}
          onDelete={deleteApplication}
          onEdit={(application) => {
            setEditingApplication(application);
            setShowForm(true);
          }}
          onStatusChange={(id, status) => {
            const application = applications.find(
              (item) => item.id === id
            );

            if (application) {
              updateApplication({ ...application, status });
            }
          }}
        />

      </div>
    </PageContainer>
  );
}

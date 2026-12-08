
import { useEffect, useState } from "react";
import type {
  Application,
  ApplicationStatus,
} from "../types/useApplications";

import Button from "../../components/common/Button";
import "../../styles/ApplicationForm.css";

interface ApplicationFormProps {
  onAdd: (application: Application) => void;
  editingApplication: Application | null;
  onUpdate: (application: Application) => void;
  onCancelEdit: () => void;
}

export default function ApplicationForm({
  onAdd,
  editingApplication,
  onUpdate,
  onCancelEdit,
}: ApplicationFormProps) {
  const [company, setCompany] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [jobLink, setJobLink] = useState("");
  const [appliedDate, setAppliedDate] = useState("");
  const [status, setStatus] =
    useState<ApplicationStatus>("Applied");

  useEffect(() => {
    if (editingApplication) {
      setCompany(editingApplication.company);
      setJobTitle(editingApplication.jobTitle);
      setJobLink(editingApplication.jobLink);
      setAppliedDate(editingApplication.appliedDate);
      setStatus(editingApplication.status);
    }
  }, [editingApplication]);

  function resetForm() {
    setCompany("");
    setJobTitle("");
    setJobLink("");
    setAppliedDate("");
    setStatus("Applied");
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (editingApplication) {
      onUpdate({
        id: editingApplication.id,
        company: company.trim(),
        jobTitle: jobTitle.trim(),
        jobLink: jobLink.trim(),
        appliedDate,
        status,
      });
    } else {
      onAdd({
        id: Date.now(),
        company: company.trim(),
        jobTitle: jobTitle.trim(),
        jobLink: jobLink.trim(),
        appliedDate,
        status,
      });
    }

    resetForm();
  }

  return (
    <section className="form-card">
      <h2>
        {editingApplication ? "Edit Application" : "Add New Application"}
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Company Name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Job Title"
          value={jobTitle}
          onChange={(e) => setJobTitle(e.target.value)}
          required
        />

        <input
          type="url"
          placeholder="Job Link"
          value={jobLink}
          onChange={(e) => setJobLink(e.target.value)}
        />

        <input
          type="date"
          value={appliedDate}
          onChange={(e) => setAppliedDate(e.target.value)}
          required
        />

        <select
          value={status}
          onChange={(e) =>
            setStatus(e.target.value as ApplicationStatus)
          }
        >
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Rejected">Rejected</option>
          <option value="Selected">Selected</option>
        </select>

        <Button type="submit">
          {editingApplication ? "Update Application" : "Add Application"}
        </Button>

        <Button
          type="button"
          variant="secondary"
          onClick={() => {
            resetForm();
            onCancelEdit();
          }}
        >
          Cancel
        </Button>
      </form>
    </section>
  );
}

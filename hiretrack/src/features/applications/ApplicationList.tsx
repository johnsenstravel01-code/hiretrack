
import { useState } from "react";
import type {
  Application,
  ApplicationStatus,
} from "../types/useApplications";

import ApplicationCard from "./ApplicationCard";
import "../../styles/ApplicationList.css";

interface ApplicationListProps {
  applications: Application[];
  onDelete: (id: number) => void;
  onEdit: (application: Application) => void;
  onStatusChange: (
    id: number,
    status: ApplicationStatus
  ) => void;
}

export default function ApplicationList({
  applications,
  onDelete,
  onEdit,
  onStatusChange,
}: ApplicationListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const filteredApplications = applications.filter((application) => {
    const matchesSearch =
      application.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      application.jobTitle.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      filterStatus === "All" ||
      application.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <section className="application-list">
      <div className="application-list-header">
        <div>
          <h2>Recent Applications</h2>
          <p>Track and manage your job applications</p>
        </div>

        <span className="application-count">
          {applications.length} Applications
        </span>
      </div>

      <div className="application-filters">
        <div className="list-search">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search company or job title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="All">All Applications</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Rejected">Rejected</option>
          <option value="Selected">Selected</option>
        </select>
      </div>

      {applications.length === 0 ? (
        <p className="empty-state">
          No applications yet. Add your first application!
        </p>
      ) : filteredApplications.length === 0 ? (
        <p className="empty-state">
          No matching applications found.
        </p>
      ) : (
        <div className="application-table-wrapper">
          <table className="application-table">
            <thead>
              <tr>
                <th>Company / Position</th>
                <th>Status</th>
                <th>Applied Date</th>
                <th>Job Link</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredApplications.map((application) => (
                <ApplicationCard
                  key={application.id}
                  application={application}
                  onDelete={onDelete}
                  onEdit={onEdit}
                  onStatusChange={onStatusChange}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}


import type {
  Application,
  ApplicationStatus,
} from "../types/useApplications";

import "../../styles/ApplicationCard.css";
import Button from "../../components/common/Button";

interface ApplicationCardProps {
  application: Application;
  onDelete: (id: number) => void;
  onEdit: (application: Application) => void;
  onStatusChange: (
    id: number,
    status: ApplicationStatus
  ) => void;
}

export default function ApplicationCard({
  application,
  onDelete,
  onEdit,
  onStatusChange,
}: ApplicationCardProps) {
  return (
    <tr className="application-row">
      <td>
        <div className="company-cell">
          <div className="company-logo">
            {application.company.charAt(0).toUpperCase()}
          </div>
          <div className="company-info">
            <h3>{application.company}</h3>
            <p>{application.jobTitle}</p>
          </div>
        </div>
      </td>

      <td>
        <select
          className={`application-status status-${application.status.toLowerCase()}`}
          value={application.status}
          onChange={(e) =>
            onStatusChange(
              application.id,
              e.target.value as ApplicationStatus
            )
          }
        >
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Rejected">Rejected</option>
          <option value="Selected">Selected</option>
        </select>
      </td>

      <td className="applied-date">
        {application.appliedDate}
      </td>

      <td>
        {application.jobLink ? (
          <a
            className="job-link"
            href={application.jobLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            View Job ↗
          </a>
        ) : (
          <span className="no-link">—</span>
        )}
      </td>

      <td>
        <div className="application-actions">
          <Button
            type="button"
            variant="secondary"
            onClick={() => onEdit(application)}
          >
            Edit
          </Button>

          <Button
            type="button"
            onClick={() => onDelete(application.id)}
            className="delete-button"
          >
            Delete
          </Button>
        </div>
      </td>
    </tr>
  );
}

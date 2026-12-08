
export type ApplicationStatus =
  | "Applied"
  | "Interview"
  | "Rejected"
  | "Selected";

export interface Application {
  id: number;
  company: string;
  jobTitle: string;
  jobLink: string;
  appliedDate: string;
  status: ApplicationStatus;
}

export type TimesheetStatus = "COMPLETED" | "INCOMPLETE" | "MISSING";

export interface Timesheet {
  id: number;
  week: number;
  dateRange: string;
  status: TimesheetStatus;
}
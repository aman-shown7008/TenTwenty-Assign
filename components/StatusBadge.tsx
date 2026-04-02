import { TimesheetStatus } from "@/types/timesheet";

export default function StatusBadge({ status }: { status: TimesheetStatus }) {
  const styles = {
    COMPLETED: "bg-green-100 text-black",
    INCOMPLETE: "bg-yellow-100 text-black",
    MISSING: "bg-pink-100 text-black",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status]}`}
    >
      {status}
    </span>
  );
}
import Navbar from "@/components/Navbar";
import TimesheetTable from "@/components/TimesheetTable";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="p-10">
        <TimesheetTable />
        <div className="text-center text-gray-500 mt-10">
          © 2024 tentwenty. All rights reserved.
        </div>
      </div>
    </div>
  );
}
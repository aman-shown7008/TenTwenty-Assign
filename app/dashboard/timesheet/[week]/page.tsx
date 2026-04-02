import Navbar from "@/components/Navbar";
import WeekTimesheet from "@/components/WeekTimesheet";

export default function WeekPage({
  params,
}: {
  params: { week: string };
}) {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="p-10">
        <WeekTimesheet week={params.week} />
      </div>
    </div>
  );
}
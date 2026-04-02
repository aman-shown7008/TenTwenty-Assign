"use client";

import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Timesheet, TimesheetStatus } from "@/types/timesheet";
import StatusBadge from "./StatusBadge";
import { useRouter } from "next/navigation";

export default function TimesheetTable() {
  const router = useRouter();

  const [data, setData] = useState<Timesheet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Filters
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [perPage, setPerPage] = useState(5);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchTimesheets();
  }, []);

  const fetchTimesheets = async () => {
    try {
      const res = await axios.get("/api/timesheets");
      setData(res.data);
    } catch (err) {
      setError("Failed to fetch timesheets");
    } finally {
      setLoading(false);
    }
  };

  // Filtered Data
  const filteredData = useMemo(() => {
    if (statusFilter === "ALL") return data;
    return data.filter((t) => t.status === statusFilter);
  }, [data, statusFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredData.length / perPage);

  const paginatedData = useMemo(() => {
    const start = (page - 1) * perPage;
    return filteredData.slice(start, start + perPage);
  }, [filteredData, page, perPage]);

  if (loading) return <p>Loading timesheets...</p>;
  if (error) return <p className="text-black">{error}</p>;

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-semibold mb-4">Your Timesheets</h2>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-4">
        <select
          className="border px-3 py-2 rounded w-full md:w-48"
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
        >
          <option value="ALL">Status</option>
          <option value="COMPLETED">Completed</option>
          <option value="INCOMPLETE">Incomplete</option>
          <option value="MISSING">Missing</option>
        </select>

        <select className="border px-3 py-2 rounded w-full md:w-48">
          <option>Date Range</option>
          <option>January 2024</option>
          <option>February 2024</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border rounded-lg overflow-hidden">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">Week #</th>
              <th className="p-3">Date</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((t) => (
              <tr key={t.id} className="border-t">
                <td className="p-3">{t.week}</td>
                <td className="p-3">{t.dateRange}</td>
                <td className="p-3">
                  <StatusBadge status={t.status as TimesheetStatus} />
                </td>
                <td className="p-3 text-right">
                  {t.status === "COMPLETED" && (
                    <button
                      className="text-black"
                      onClick={() =>
                        router.push(`/dashboard/timesheet/${t.week}`)
                      }
                    >
                      View
                    </button>
                  )}

                  {t.status === "INCOMPLETE" && (
                    <button
                      className="text-black"
                      onClick={() =>
                        router.push(`/dashboard/timesheet/${t.week}`)
                      }
                    >
                      Update
                    </button>
                  )}

                  {t.status === "MISSING" && (
                    <button
                      className="text-black"
                      onClick={() =>
                        router.push(`/dashboard/timesheet/${t.week}`)
                      }
                    >
                      Create
                    </button>
                  )}
                </td>
              </tr>
            ))}

            {paginatedData.length === 0 && (
              <tr>
                <td className="p-4 text-center text-black" colSpan={4}>
                  No timesheets found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-col md:flex-row justify-between items-center mt-4 gap-3">
        <select
          className="border px-2 py-1 rounded"
          value={perPage}
          onChange={(e) => {
            setPerPage(Number(e.target.value));
            setPage(1);
          }}
        >
          <option value={5}>5 per page</option>
          <option value={10}>10 per page</option>
          <option value={20}>20 per page</option>
        </select>

        <div className="flex gap-2 items-center">
          <button
            className="px-3 py-1 border rounded"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              className={`px-3 py-1 border rounded ${
                page === p ? "bg-blue-600 text-white" : ""
              }`}
              onClick={() => setPage(p)}
            >
              {p}
            </button>
          ))}

          <button
            className="px-3 py-1 border rounded"
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
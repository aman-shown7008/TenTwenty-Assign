"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import AddEntryModal from "./AddEntryModal";
import TaskMenu from "./TaskMenu";

export default function WeekTimesheet({ week }: { week: string }) {
  const [entries, setEntries] = useState<any[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState<any>(null);

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];

  useEffect(() => {
    fetchEntries();
  }, []);

  const fetchEntries = async () => {
    const res = await axios.get(`/api/entries?week=${week}`);
    setEntries(res.data);
  };

  const grouped = days.map((day) => ({
    day,
    tasks: entries.filter((e) => e.day === day),
  }));

  const totalHours = entries.reduce((sum, e) => sum + e.hours, 0);
  const progress = Math.min((totalHours / 40) * 100, 100);

  return (
    <>
      <div className="bg-white rounded-lg shadow p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-semibold">This week’s timesheet</h2>
            <p className="text-gray-500">Week {week}</p>
          </div>

          {/* Progress */}
          <div className="w-64">
            <div className="flex justify-between text-sm mb-1">
              <span>{totalHours}/40 hrs</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-gray-200 h-2 rounded">
              <div
                className="bg-orange-400 h-2 rounded transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Days */}
        <div className="space-y-6">
          {grouped.map((d) => (
            <div key={d.day}>
              <h3 className="font-semibold mb-2">{d.day}</h3>

              <div className="space-y-2">
                {d.tasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex justify-between items-center border rounded px-3 py-2 hover:bg-gray-50 transition"
                  >
                    <span>{task.description}</span>

                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-500">
                        {task.hours} hrs
                      </span>

                      <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                        {task.project}
                      </span>

                      <TaskMenu
                        task={task}
                        onEdit={(task: any) => {
                          setEditData(task);
                          setModalOpen(true);
                        }}
                        onDeleted={fetchEntries}
                      />
                    </div>
                  </div>
                ))}

                {/* Add new */}
                <button
                  onClick={() => {
                    setEditData(null);
                    setModalOpen(true);
                  }}
                  className="w-full border-2 border-dashed border-blue-400 text-blue-600 py-2 rounded hover:bg-blue-50 transition cursor-pointer"
                >
                  + Add new task
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <AddEntryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSaved={fetchEntries}
        editData={editData}
        week={week} 
      />
    </>
  );
}

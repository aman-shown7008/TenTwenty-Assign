"use client";

import axios from "axios";
import { useState } from "react";

export default function TaskMenu({ task, onEdit, onDeleted }: any) {
  const [open, setOpen] = useState(false);

  const deleteTask = async () => {
    await axios.delete("/api/entries", {
      data: { id: task.id },
    });
    onDeleted();
  };

  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)}>•••</button>

      {open && (
        <div className="absolute right-0 bg-white border rounded shadow w-24">
          <button
            className="block w-full text-left px-3 py-2 hover:bg-gray-100"
            onClick={() => {
              onEdit(task);
              setOpen(false);
            }}
          >
            Edit
          </button>
          <button
            className="block w-full text-left px-3 py-2 text-black hover:bg-gray-100"
            onClick={deleteTask}
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}
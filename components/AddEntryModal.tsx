"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  project: z.string().min(1, "Project is required"),
  workType: z.string().min(1, "Work type is required"),
  description: z.string().min(3, "Description is required"),
  hours: z.number().min(1).max(12),
  day: z.string().min(1, "Day is required"),
});

type FormData = z.infer<typeof schema>;

export default function AddEntryModal({
  isOpen,
  onClose,
  onSaved,
  editData,
  week,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSaved?: () => void;
  editData?: any;
  week: string;
}) {
  const [hours, setHours] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [toast, setToast] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      project: "",
      workType: "",
      description: "",
      hours: 1,
      day: "",
    },
  });

  useEffect(() => {
    if (editData) {
      reset(editData);
      setHours(editData.hours);
    } else {
      reset({
        project: "",
        workType: "",
        description: "",
        hours: 1,
        day: "",
      });
      setHours(1);
    }
  }, [editData, reset]);

  const onSubmit = async (data: FormData) => {
    try {
      setLoading(true);

      const payload = {
        ...data,
        week,
      };

      if (editData) {
        await axios.put("/api/entries", { ...payload, id: editData.id });
        setToast("Entry updated");
      } else {
        await axios.post("/api/entries", payload);
        setToast("Entry created");
      }

      onSaved?.();
      setTimeout(() => {
        onClose();
        setToast("");
      }, 800);
    } catch (err) {
      alert("Failed to save entry");
    } finally {
      setLoading(false);
    }
  };

  const deleteEntry = async () => {
    try {
      setLoading(true);
      await axios.delete("/api/entries", {
        data: { id: editData.id },
      });
      setToast("Entry deleted");
      onSaved?.();
      setTimeout(() => {
        onClose();
        setToast("");
      }, 800);
    } catch (err) {
      alert("Delete failed");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-md rounded-lg shadow-lg p-6 relative animate-fadeIn">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black cursor-pointer"
        >
          ✕
        </button>

        <h2 className="text-lg font-semibold mb-4">
          {editData ? "Edit Entry" : "Add New Entry"}
        </h2>

        {/* Toast */}
        {toast && (
          <div className="mb-3 p-2 bg-green-100 text-green-700 rounded text-sm">
            {toast}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Day */}
          <div>
            <label className="text-sm">Day *</label>
            <select
              {...register("day")}
              className="w-full border rounded px-3 py-2 mt-1"
            >
              <option value="">Select Day</option>
              <option value="Mon">Mon</option>
              <option value="Tue">Tue</option>
              <option value="Wed">Wed</option>
              <option value="Thu">Thu</option>
              <option value="Fri">Fri</option>
            </select>
            {errors.day && (
              <p className="text-red-500 text-sm">{errors.day.message}</p>
            )}
          </div>

          {/* Project */}
          <div>
            <label className="text-sm">Project *</label>
            <select
              {...register("project")}
              className="w-full border rounded px-3 py-2 mt-1"
            >
              <option value="">Select Project</option>
              <option value="Website">Website</option>
              <option value="Mobile App">Mobile App</option>
            </select>
            {errors.project && (
              <p className="text-red-500 text-sm">
                {errors.project.message}
              </p>
            )}
          </div>

          {/* Work Type */}
          <div>
            <label className="text-sm">Type of Work *</label>
            <select
              {...register("workType")}
              className="w-full border rounded px-3 py-2 mt-1"
            >
              <option value="">Select Work</option>
              <option value="Bug Fix">Bug Fix</option>
              <option value="Feature">Feature</option>
              <option value="Meeting">Meeting</option>
            </select>
            {errors.workType && (
              <p className="text-red-500 text-sm">
                {errors.workType.message}
              </p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="text-sm">Description *</label>
            <textarea
              {...register("description")}
              className="w-full border rounded px-3 py-2 mt-1"
              placeholder="Write task description..."
            />
            {errors.description && (
              <p className="text-red-500 text-sm">
                {errors.description.message}
              </p>
            )}
          </div>

          {/* Hours */}
          <div>
            <label className="text-sm">Hours</label>
            <div className="flex items-center gap-3 mt-1">
              <button
                type="button"
                className="px-3 py-1 border rounded cursor-pointer hover:bg-gray-100"
                onClick={() => {
                  if (hours > 1) {
                    setHours(hours - 1);
                    setValue("hours", hours - 1);
                  }
                }}
              >
                -
              </button>

              <span className="font-medium">{hours}</span>

              <button
                type="button"
                className="px-3 py-1 border rounded cursor-pointer hover:bg-gray-100"
                onClick={() => {
                  if (hours < 12) {
                    setHours(hours + 1);
                    setValue("hours", hours + 1);
                  }
                }}
              >
                +
              </button>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-2 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-4 py-2 rounded w-full cursor-pointer hover:bg-blue-700 transition"
            >
              {loading ? "Saving..." : "Save"}
            </button>

            {editData && (
              <button
                type="button"
                onClick={() => setShowDelete(true)}
                className="border px-4 py-2 rounded w-full text-red-500 cursor-pointer hover:bg-red-50 transition"
              >
                Delete
              </button>
            )}
          </div>
        </form>

        {/* Delete Confirm */}
        {showDelete && (
          <div className="absolute inset-0 bg-white flex flex-col items-center justify-center">
            <p className="mb-4">Are you sure you want to delete?</p>
            <div className="flex gap-3">
              <button
                onClick={deleteEntry}
                className="bg-red-500 text-white px-4 py-2 rounded cursor-pointer"
              >
                Yes Delete
              </button>
              <button
                onClick={() => setShowDelete(false)}
                className="border px-4 py-2 rounded cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
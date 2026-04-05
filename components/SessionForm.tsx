"use client";

import { useState } from "react";
import { CreateSessionInput } from "@/types/session";

interface Props {
  onSubmit: (data: CreateSessionInput) => Promise<void>;
}

export default function SessionForm({ onSubmit }: Props) {
  const [instrument, setInstrument] = useState("");
  const [duration, setDuration] = useState("");
  const [notes, setNotes] = useState("");
  const [goal, setGoal] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!instrument || !duration || !date) {
      setError("Instrument, duration and date are required.");
      return;
    }

    try {
      setLoading(true);
      await onSubmit({
        instrument,
        duration: Number(duration),
        notes,
        goal,
        date,
      });

      // Reset form
      setInstrument("");
      setDuration("");
      setNotes("");
      setGoal("");
      setDate(new Date().toISOString().split("T")[0]);
      setFile(null);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col gap-4">
      <h2 className="text-lg font-semibold text-gray-900">Log a Practice Session</h2>

      {error && (
        <div className="bg-red-50 text-red-600 text-sm px-4 py-2 rounded-lg">
          {error}
        </div>
      )}

      {/* Row 1 - Instrument + Date */}
      <div className="flex gap-4">
        <div className="flex flex-col gap-1 flex-1">
          <label className="text-sm text-gray-500">Instrument</label>
          <input
            type="text"
            placeholder="e.g. Guitar, Piano"
            value={instrument}
            onChange={(e) => setInstrument(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-500">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </div>
      </div>

      {/* Row 2 - Duration */}
      <div className="flex flex-col gap-1">
        <label className="text-sm text-gray-500">Duration (minutes)</label>
        <input
          type="number"
          placeholder="e.g. 45"
          value={duration}
          min={1}
          onChange={(e) => setDuration(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
      </div>

      {/* Row 3 - Goal */}
      <div className="flex flex-col gap-1">
        <label className="text-sm text-gray-500">Goal <span className="text-gray-300">(optional)</span></label>
        <input
          type="text"
          placeholder="e.g. Learn the chorus of Song X"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
      </div>

      {/* Row 4 - Notes */}
      <div className="flex flex-col gap-1">
        <label className="text-sm text-gray-500">Notes <span className="text-gray-300">(optional)</span></label>
        <textarea
          placeholder="What did you work on? How did it go?"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-none"
        />
      </div>

      {/* Row 5 - Sheet music upload */}
      <div className="flex flex-col gap-1">
        <label className="text-sm text-gray-500">Sheet Music <span className="text-gray-300">(optional — .txt files)</span></label>
        <input
          type="file"
          accept=".txt"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="text-sm text-gray-500 file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border file:border-gray-200 file:text-sm file:text-gray-600 file:bg-gray-50 hover:file:bg-gray-100"
        />
        {file && (
          <span className="text-xs text-indigo-500">{file.name} selected</span>
        )}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="bg-indigo-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50"
      >
        {loading ? "Saving..." : "Log Session"}
      </button>
    </form>
  );
}
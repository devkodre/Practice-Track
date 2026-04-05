"use client";

import { Session } from "@/types/session";

interface Props {
  session: Session;
  onDelete: (id: string) => void;
}

export default function SessionCard({ session, onDelete }: Props) {
  const hours = Math.floor(session.duration / 60);
  const minutes = session.duration % 60;
  const durationText = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col gap-3 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-lg">🎸</span>
          <span className="font-semibold text-gray-900">
            {session.instrument.charAt(0).toUpperCase() + session.instrument.slice(1)}
          </span>
        </div>
        <span className="text-sm text-gray-400">{session.date}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-500">Duration:</span>
        <span className="text-sm font-medium text-indigo-600">{durationText}</span>
      </div>
      {session.goal && (
        <div className="flex flex-col gap-1">
          <span className="text-xs text-gray-400 uppercase tracking-wide">Goal</span>
          <span className="text-sm text-gray-700">{session.goal}</span>
        </div>
      )}
      {session.notes && (
        <div className="flex flex-col gap-1">
          <span className="text-xs text-gray-400 uppercase tracking-wide">Notes</span>
          <span className="text-sm text-gray-700">{session.notes}</span>
        </div>
      )}
      {session.sheetMusic && (
        <div className="bg-gray-50 rounded-lg p-3">
          <span className="text-xs text-gray-400 uppercase tracking-wide">Sheet Music</span>
          {session.sheetMusicType === "image" ? (
            <img
              src={session.sheetMusic}
              alt={session.sheetMusicName || "Sheet music"}
              className="mt-2 w-full rounded-lg object-contain max-h-48"
            />
          ) : (
            <p className="text-sm text-gray-600 mt-1 line-clamp-3">{session.sheetMusic}</p>
          )}
        </div>
      )}
      <button
        onClick={() => onDelete(session.id)}
        className="self-end text-xs text-red-400 hover:text-red-600 transition-colors"
      >
        Delete session
      </button>
    </div>
  );
}
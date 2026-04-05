"use client";

import { Session } from "@/types/session";
import SessionCard from "./SessionCard";

interface Props {
  sessions: Session[];
  loading: boolean;
  onDelete: (id: string) => void;
}

export default function SessionList({ sessions, loading, onDelete }: Props) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <span className="text-gray-400 text-sm">Loading sessions...</span>
      </div>
    );
  }

  if (sessions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 gap-3 text-center">
        <span className="text-gray-900 font-bold text-2xl">Welcome to PracticeTrack!</span>
        <span className="text-gray-500 text-base">Fill out the form on the left to log your first session.</span>
        <span className="text-gray-500 text-base">Your total time, session count, and instruments will appear in the stats above.</span>

        <div className="flex flex-col items-center gap-2 mt-4">
          <span className="text-4xl">🎵</span>
          <span className="text-gray-500 text-sm font-medium">No practice sessions yet.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {sessions.map((session) => (
        <SessionCard
          key={session.id}
          session={session}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
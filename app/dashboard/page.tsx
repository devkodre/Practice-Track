"use client";

import { useAuth } from "@/hooks/useAuth";
import { useSessions } from "@/hooks/useSessions";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import SessionForm from "@/components/SessionForm";
import SessionList from "@/components/SessionList";

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const { sessions, loading, addSession, removeSession } = useSessions();
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [user, authLoading]);

  const totalMinutes = sessions.reduce((sum, s) => sum + s.duration, 0);
  const totalHours = Math.floor(totalMinutes / 60);
  const remainingMinutes = totalMinutes % 60;
  const totalSessions = sessions.length;
  const instruments = [...new Set(sessions.map((s) => s.instrument))];

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="text-gray-400 text-sm">Loading...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      {/* Stats cards */}
      <div className="border-b border-gray-200 bg-gray-50 px-8 py-4">
        <div className="max-w-6xl mx-auto grid grid-cols-3 gap-4">
          <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col gap-1">
            <span className="text-xs text-gray-400 uppercase tracking-wide">Total Time</span>
            <span className="text-2xl font-semibold text-gray-900">{totalHours}h {remainingMinutes}m</span>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col gap-1">
            <span className="text-xs text-gray-400 uppercase tracking-wide">Sessions</span>
            <span className="text-2xl font-semibold text-gray-900">{totalSessions}</span>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col gap-1">
            <span className="text-xs text-gray-400 uppercase tracking-wide">Instruments</span>
            <span className="text-2xl font-semibold text-gray-900">{instruments.length}</span>
            <span className="text-xs text-gray-400 truncate">{instruments.join(", ")}</span>
          </div>
        </div>
      </div>

      {/* Two column layout — 3/5 left, 2/5 right */}
      <div className="flex-1 max-w-6xl mx-auto w-full px-8 py-6 grid grid-cols-5 gap-8 h-[calc(100vh-200px)]">

        {/* Left — Log form (wider) */}
        <div className="col-span-3 flex flex-col gap-4 overflow-y-auto">
          <h2 className="text-lg font-semibold text-gray-900">Log a Session</h2>
          <SessionForm onSubmit={addSession} />
        </div>

        {/* Right — Sessions list (narrower) */}
        <div className="col-span-2 flex flex-col gap-4 overflow-y-auto">
          <h2 className="text-lg font-semibold text-gray-900">
            Your Sessions
            <span className="ml-2 text-sm font-normal text-gray-400">({totalSessions})</span>
          </h2>
          <SessionList
            sessions={sessions}
            loading={loading}
            onDelete={removeSession}
          />
        </div>

      </div>
    </div>
  );
}
"use client";

import { useState, useEffect } from "react";
import { Session, CreateSessionInput } from "@/types/session";
import { useAuth } from "./useAuth";

export function useSessions() {
  const { user } = useAuth();
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const headers = {
    "Content-Type": "application/json",
    "x-user-id": user?.uid || "",
  };

  useEffect(() => {
    if (!user) return;
    fetchSessions();
  }, [user]);

  const fetchSessions = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/sessions", { headers });
      const data = await res.json();
      setSessions(data.sessions || []);
    } catch (err) {
      setError("Failed to fetch sessions");
    } finally {
      setLoading(false);
    }
  };

  const addSession = async (input: CreateSessionInput) => {
    try {
      const res = await fetch("/api/sessions", {
        method: "POST",
        headers,
        body: JSON.stringify(input),
      });
      const data = await res.json();
      await fetchSessions();
      return data.session;
    } catch (err) {
      setError("Failed to create session");
    }
  };

  const editSession = async (id: string, input: Partial<CreateSessionInput>) => {
    try {
      await fetch(`/api/sessions/${id}`, {
        method: "PATCH",
        headers,
        body: JSON.stringify(input),
      });
      await fetchSessions();
    } catch (err) {
      setError("Failed to update session");
    }
  };

  const removeSession = async (id: string) => {
    try {
      await fetch(`/api/sessions/${id}`, {
        method: "DELETE",
        headers,
      });
      setSessions((prev) => prev.filter((s) => s.id !== id));
    } catch (err) {
      setError("Failed to delete session");
    }
  };

  const uploadSheetMusic = async (file: File, sessionId: string) => {
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("sessionId", sessionId);

      await fetch("/api/upload", {
        method: "POST",
        headers: { "x-user-id": user?.uid || "" },
        body: formData,
      });
      await fetchSessions();
    } catch (err) {
      setError("Failed to upload file");
    }
  };

  return {
    sessions,
    loading,
    error,
    addSession,
    editSession,
    removeSession,
    uploadSheetMusic,
  };
}
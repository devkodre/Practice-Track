import { db } from "./firebase";
import { CreateSessionInput, UpdateSessionInput } from "@/types/session";


export async function getSessions(userId: string) {
  const snapshot = await db
    .collection("sessions")
    .where("userId", "==", userId)
    .get();

  const sessions = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  return sessions.sort((a: any, b: any) =>
    b.date.localeCompare(a.date)
  );
}

export async function createSession(userId: string, data: CreateSessionInput) {
  const ref = await db.collection("sessions").add({
    userId,
    ...data,
    instrument: data.instrument.toLowerCase().trim(),
    createdAt: new Date().toISOString(),
  });

  return { id: ref.id };
}

export async function updateSession(sessionId: string, data: UpdateSessionInput) {
  await db.collection("sessions").doc(sessionId).update(data as any);
}

export async function deleteSession(sessionId: string) {
  await db.collection("sessions").doc(sessionId).delete();
}


export async function getStats(userId: string) {
  const snapshot = await db
    .collection("sessions")
    .where("userId", "==", userId)
    .get();

  const sessions = snapshot.docs.map((doc) => doc.data());

  const totalMinutes = sessions.reduce((sum, s) => sum + (s.duration || 0), 0);
  const totalSessions = sessions.length;
  const instruments = [...new Set(sessions.map((s) => s.instrument))];

  return {
    totalMinutes,
    totalSessions,
    instruments,
    totalHours: Math.floor(totalMinutes / 60),
  };
}
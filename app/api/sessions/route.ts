import { NextRequest, NextResponse } from "next/server";
import { getSessions, createSession } from "@/lib/db";
import { CreateSessionInput } from "@/types/session";

export async function GET(req: NextRequest) {
  try {
    const userId = req.headers.get("x-user-id");

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const sessions = await getSessions(userId);
    return NextResponse.json({ sessions });

  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch sessions" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const userId = req.headers.get("x-user-id");

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body: CreateSessionInput = await req.json();
    const { instrument, duration, notes, goal, date, sheetMusic } = body;

    if (!instrument || !duration || !date) {
      return NextResponse.json(
        { error: "Instrument, duration and date are required" },
        { status: 400 }
      );
    }

    const session = await createSession(userId, {
      instrument,
      duration,
      notes: notes || "",
      goal: goal || "",
      date,
      sheetMusic: sheetMusic || "",
    });

    return NextResponse.json({ session }, { status: 201 });

  } catch (error) {
    return NextResponse.json({ error: "Failed to create session" }, { status: 500 });
  }
}
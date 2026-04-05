import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/firebase";

export async function POST(req: NextRequest) {
  try {
    const userId = req.headers.get("x-user-id");

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get("file") as File;
    const sessionId = formData.get("sessionId") as string;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    // Read file contents as text
    const text = await file.text();

    // Store extracted text in Firestore on the session
    await db.collection("sessions").doc(sessionId).update({
      sheetMusic: text,
      sheetMusicName: file.name,
    });

    return NextResponse.json({ success: true, fileName: file.name });

  } catch (error) {
    return NextResponse.json({ error: "Failed to process file" }, { status: 500 });
  }
}
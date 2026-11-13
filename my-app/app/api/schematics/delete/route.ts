import { NextRequest, NextResponse } from "next/server";
import { UTApi } from "uploadthing/server";

export const runtime = "nodejs";

const utapi = new UTApi();

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { uid, fileKey } = body;

    if (!uid || typeof uid !== "string") {
      return NextResponse.json({ error: "UID is required" }, { status: 400 });
    }

    if (!fileKey || typeof fileKey !== "string") {
      return NextResponse.json(
        { error: "File key is required" },
        { status: 400 },
      );
    }

    // Delete file from UploadThing
    const result = await utapi.deleteFiles(fileKey);

    console.log("UploadThing deletion:", {
      uid,
      fileKey,
      result,
    });

    return NextResponse.json({
      success: true,
      deleted: fileKey,
      result,
    });
  } catch (error) {
    console.error("Schematic deletion error:", error);

    return NextResponse.json(
      { error: "Unable to delete schematic" },
      { status: 500 },
    );
  }
}

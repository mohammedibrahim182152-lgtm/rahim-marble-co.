import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { galleryImageSchema } from "@/lib/validations";
import { getAdminSession } from "@/lib/session";

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = galleryImageSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the form fields.", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const image = await prisma.galleryImage.create({ data: parsed.data });
  return NextResponse.json(image, { status: 201 });
}

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { quotationStatusSchema } from "@/lib/validations";
import { getAdminSession } from "@/lib/session";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const { id } = await params;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = quotationStatusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the submitted fields.", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  try {
    const quotation = await prisma.quotation.update({
      where: { id },
      data: { status: parsed.data.status, notes: parsed.data.notes || null },
    });
    return NextResponse.json(quotation);
  } catch {
    return NextResponse.json({ error: "Quotation not found." }, { status: 404 });
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const { id } = await params;

  try {
    await prisma.quotation.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Quotation not found." }, { status: 404 });
  }
}

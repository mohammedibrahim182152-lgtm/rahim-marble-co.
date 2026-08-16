import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { quotationSchema } from "@/lib/validations";
import { rateLimit, getClientKey } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const key = `quotation:${getClientKey(request)}`;
  const { ok } = rateLimit(key, 5, 60_000);
  if (!ok) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a minute." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = quotationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the form fields.", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  try {
    const quotation = await prisma.quotation.create({
      data: {
        name: parsed.data.name,
        phone: parsed.data.phone,
        email: parsed.data.email,
        product: parsed.data.product || null,
        quantity: parsed.data.quantity || null,
        projectType: parsed.data.projectType || null,
        location: parsed.data.location || null,
        message: parsed.data.message || null,
      },
    });
    return NextResponse.json({ id: quotation.id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}

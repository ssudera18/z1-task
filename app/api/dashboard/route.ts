import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {

  const leads = await prisma.leads.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return NextResponse.json(leads);
}
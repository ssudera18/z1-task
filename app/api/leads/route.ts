import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const accessToken = "YOUR_ACCESS_TOKEN";

  const response = await fetch(
    "https://api.hubapi.com/crm/v3/objects/contacts",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
          properties: {
            firstname: body.firstName,
            lastname: body.lastName,
            email: body.email,
            company: body.company,
          },
        }),
    }
  );

  const data = await response.json();

  return NextResponse.json(data);
}
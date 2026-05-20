import { NextResponse } from "next/server";

export async function GET() {

  const scopes =
    "crm.objects.contacts.write crm.objects.contacts.read";

  const authUrl =
    `https://app.hubspot.com/oauth/authorize` +
    `?client_id=${process.env.HUBSPOT_CLIENT_ID}` +
    `&redirect_uri=${encodeURIComponent(
      "http://localhost:3000/api/hubspot/callback"
    )}` +
    `&scope=${encodeURIComponent(scopes)}`;

  return NextResponse.redirect(authUrl);
}
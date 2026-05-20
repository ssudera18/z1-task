import { NextResponse } from "next/server";
import axios from "axios";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const code = searchParams.get("code");

    if (!code) {
      return NextResponse.json({
        error: "No code found",
      });
    }

    const response = await axios.post(
      "https://api.hubapi.com/oauth/v1/token",
      new URLSearchParams({
        grant_type: "authorization_code",
        client_id: process.env.HUBSPOT_CLIENT_ID!,
        client_secret: process.env.HUBSPOT_CLIENT_SECRET!,
        redirect_uri:
          "http://localhost:3000/api/hubspot/callback",
        code,
      }),
      {
        headers: {
          "Content-Type":
            "application/x-www-form-urlencoded",
        },
      }
    );

    return NextResponse.json(response.data);

  } catch (error: any) {

    return NextResponse.json(
      {
        error:
          error?.response?.data || "OAuth failed",
      },
      {
        status: 500,
      }
    );
  }
}
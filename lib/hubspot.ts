import axios from "axios";

export async function refreshHubspotToken() {
  try {
    const response = await axios.post(
      "https://api.hubapi.com/oauth/v1/token",
      new URLSearchParams({
        grant_type: "refresh_token",
        client_id: process.env.HUBSPOT_CLIENT_ID!,
        client_secret: process.env.HUBSPOT_CLIENT_SECRET!,
        refresh_token: process.env.HUBSPOT_REFRESH_TOKEN!,
      }),
      {
        headers: {
          "Content-Type":
            "application/x-www-form-urlencoded",
        },
      }
    );

    return response.data.access_token;

  } catch (error) {
    console.error("Token Refresh Error:", error);
    throw error;
  }
}
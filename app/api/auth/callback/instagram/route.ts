import { NextResponse } from "next/server";
import { saveInstagramAccount } from "@/lib/storage";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");

  if (!code) {
    return NextResponse.redirect(new URL("/dashboard?error=no_code", request.url));
  }

  try {
    const clientId = process.env.META_APP_ID?.trim() || "";
    const clientSecret = process.env.META_APP_SECRET?.trim() || "";
    const redirectUri = "https://insta-autodm.vercel.app/api/auth/callback/instagram";

    // 1. Exchange code for access token using Instagram API
    const tokenFormData = new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      grant_type: "authorization_code",
      redirect_uri: redirectUri,
      code: code
    });

    const tokenResponse = await fetch(`https://api.instagram.com/oauth/access_token`, {
      method: "POST",
      body: tokenFormData
    });
    const tokenData = await tokenResponse.json();

    if (!tokenResponse.ok) {
      console.error("Instagram token exchange failed:", tokenData);
      return NextResponse.redirect(new URL("/dashboard?error=auth_failed", request.url));
    }

    // Based on the docs, the response contains { access_token, user_id, permissions }
    // Or it might be inside an array: { data: [{ access_token, user_id }] }
    let accessToken = tokenData.access_token;
    let tokenUserId = tokenData.user_id;
    if (!accessToken && tokenData.data && tokenData.data.length > 0) {
      accessToken = tokenData.data[0].access_token;
      tokenUserId = tokenData.data[0].user_id;
    }

    console.log("1. Token exchanged successfully. Access Token received.");

    // 2. Get Instagram User ID and Username
    const igUserRes = await fetch(`https://graph.instagram.com/v25.0/me?fields=id,username&access_token=${accessToken}`);
    const igUserData = await igUserRes.json();
    console.log("2. Fetched Instagram user data:", igUserData);

    const instagramId = igUserData.id || tokenUserId?.toString() || "";
    const username = igUserData.username || "connected_user";

    if (instagramId) {
      console.log(`3. Found Instagram Account ID: ${instagramId}. Subscribing to webhooks...`);

      // 3. Subscribe Instagram User to webhooks
      const subscriptionUrl = `https://graph.instagram.com/v25.0/${instagramId}/subscribed_apps?subscribed_fields=comments,messages&access_token=${accessToken}`;

      const subscribeRes = await fetch(subscriptionUrl, {
        method: "POST" // Send as POST with query parameters as instructed
      });
      const subscribeData = await subscribeRes.json();
      console.log("4. Full Webhook subscription response:", JSON.stringify(subscribeData, null, 2));
    } else {
      console.log("3. No Instagram ID found to subscribe for webhooks.");
    }

    // Save InstagramAccount to JSON storage
    saveInstagramAccount({
      id: Math.random().toString(36).substring(7),
      userId: "dummy_user_id", // Mock logged-in user
      accessToken: accessToken,
      instagramId: instagramId || tokenData.user_id?.toString() || "",
      username: username,
      connectedAt: new Date().toISOString()
    });

    // Redirect to dashboard after successful connection
    return NextResponse.redirect(new URL("/dashboard?success=connected", request.url));

  } catch (error) {
    console.error("Error during Instagram auth callback:", error);
    return NextResponse.redirect(new URL("/dashboard?error=auth_failed", request.url));
  }
}

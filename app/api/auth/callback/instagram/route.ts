import { NextResponse } from "next/server";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const code = searchParams.get("code");

    if (!code) {
        return NextResponse.json({ error: "No code provided" }, { status: 400 });
    }

    // TODO: Exchange code for access token via https://api.instagram.com/oauth/access_token
    // Example dummy fetch configuration
    /*
    const tokenResponse = await fetch("https://api.instagram.com/oauth/access_token", {
      method: "POST",
      body: new URLSearchParams({
        client_id: process.env.META_APP_ID || "",
        client_secret: process.env.META_APP_SECRET || "",
        grant_type: "authorization_code",
        redirect_uri: `${process.env.NEXT_PUBLIC_URL}/api/auth/callback/instagram`,
        code,
      }),
    });
    const tokenData = await tokenResponse.json();
    */

    // TODO: Save InstagramAccount to database using Prisma
    /*
    await prisma.instagramAccount.create({
      data: { ... }
    });
    */

    // Redirect to dashboard after successful connection
    return NextResponse.redirect(new URL("/dashboard", request.url));
}

import { NextResponse } from "next/server";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const mode = searchParams.get("hub.mode");
    const token = searchParams.get("hub.verify_token");
    const challenge = searchParams.get("hub.challenge");

    if (mode === "subscribe" && token === process.env.INSTAGRAM_WEBHOOK_VERIFY_TOKEN) {
        console.log("Webhook verified successfully.");
        return new NextResponse(challenge, { status: 200 });
    }

    return new NextResponse("Forbidden", { status: 403 });
}

export async function POST(request: Request) {
    try {
        const payload = await request.json();

        // Check if the event is from a page/instagram subscription
        if (payload.object === "instagram") {
            for (const entry of payload.entry) {
                // Iterate over each messaging/changes event
                if (entry.changes) {
                    for (const change of entry.changes) {
                        // Check if it's a comment
                        if (change.field === "comments") {
                            const commentText = change.value.text?.trim().toLowerCase();
                            const commenterId = change.value.from?.id;

                            if (commentText && commenterId) {
                                console.log(`Received comment from ${commenterId}: "${commentText}"`);

                                // Hardcoded mock automation
                                // TODO: Replace with DB lookup for matching Automation keywords based on user's Instagram account
                                // const automation = await prisma.automation.findFirst({
                                //   where: { keyword: commentText, isActive: true },
                                // });
                                const mockAutomation = {
                                    keyword: "dm",
                                    replyMessage: "Thanks for commenting! Check your DMs 👋",
                                };

                                if (commentText === mockAutomation.keyword) {
                                    console.log(`Keyword matched! Sending DM to ${commenterId}...`);

                                    // Send DM via Graph API
                                    // TODO: Use dynamic Instagram access token from DB for the specific user
                                    const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;

                                    const response = await fetch(`https://graph.facebook.com/v18.0/me/messages`, {
                                        method: "POST",
                                        headers: {
                                            "Content-Type": "application/json",
                                            Authorization: `Bearer ${accessToken}`,
                                        },
                                        body: JSON.stringify({
                                            recipient: { id: commenterId },
                                            message: { text: mockAutomation.replyMessage },
                                        }),
                                    });

                                    if (response.ok) {
                                        console.log("✅ DM sent successfully");
                                        // TODO: Log success in database AutomationLog
                                    } else {
                                        const errorData = await response.json();
                                        console.error("❌ Failed to send DM:", errorData);
                                        // TODO: Log failure in database AutomationLog
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }

        return new NextResponse("EVENT_RECEIVED", { status: 200 });
    } catch (error) {
        console.error("Webhook processing error:", error);
        return new NextResponse("Error processing webhook", { status: 500 });
    }
}

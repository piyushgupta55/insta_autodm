import { NextResponse } from "next/server";
import { getAutomationByKeyword, saveLog, getInstagramAccount } from "@/lib/storage";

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
        console.log("Received webhook payload:", JSON.stringify(payload, null, 2));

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

                                const automation = getAutomationByKeyword(commentText);

                                if (automation) {
                                    console.log(`Keyword matched! Sending DM to ${commenterId}...`);

                                    // Send DM via Graph API
                                    const igAccount = getInstagramAccount(automation.userId);
                                    const accessToken = igAccount?.accessToken || process.env.INSTAGRAM_ACCESS_TOKEN;

                                    const response = await fetch(`https://graph.facebook.com/v18.0/me/messages`, {
                                        method: "POST",
                                        headers: {
                                            "Content-Type": "application/json",
                                            Authorization: `Bearer ${accessToken}`,
                                        },
                                        body: JSON.stringify({
                                            recipient: { id: commenterId },
                                            message: { text: automation.replyMessage },
                                        }),
                                    });

                                    if (response.ok) {
                                        console.log("✅ DM sent successfully");
                                        saveLog({
                                            id: Math.random().toString(36).substring(7),
                                            automationId: automation.id,
                                            commenterId,
                                            dmSentAt: new Date().toISOString(),
                                            success: true
                                        });
                                    } else {
                                        const errorData = await response.json();
                                        console.error("❌ Failed to send DM:", errorData);
                                        saveLog({
                                            id: Math.random().toString(36).substring(7),
                                            automationId: automation.id,
                                            commenterId,
                                            dmSentAt: new Date().toISOString(),
                                            success: false
                                        });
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

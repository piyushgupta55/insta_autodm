import { NextResponse } from "next/server";
import { getAutomations, saveAutomation } from "@/lib/storage";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function GET(_request: Request) {
    const userId = "dummy_user_id"; // Mock logged-in user
    const automations = getAutomations(userId);
    return NextResponse.json(automations, { status: 200 });
}

export async function POST(request: Request) {
    try {
        const { keyword, replyMessage } = await request.json();

        if (!keyword || !replyMessage) {
            return NextResponse.json(
                { error: "Keyword and reply message are required" },
                { status: 400 }
            );
        }

        const userId = "dummy_user_id"; // Mock logged-in user

        const newAutomation = {
            id: Math.random().toString(36).substring(7),
            userId,
            keyword: keyword.toLowerCase(),
            replyMessage,
            isActive: true,
            createdAt: new Date().toISOString()
        };

        saveAutomation(newAutomation);

        console.log("New Automation created:", { keyword, replyMessage });

        return NextResponse.json(newAutomation, { status: 201 });
    } catch (error) {
        console.error("Failed to create automation", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}

import { updateAutomation } from "@/lib/storage";

export async function PATCH(request: Request) {
    try {
        const { id, isActive } = await request.json();

        if (!id) {
            return NextResponse.json({ error: "ID is required" }, { status: 400 });
        }

        updateAutomation(id, { isActive });
        return NextResponse.json({ success: true }, { status: 200 });

    } catch (error) {
        console.error("Failed to update automation", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

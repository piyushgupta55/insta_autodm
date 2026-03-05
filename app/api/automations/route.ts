import { NextResponse } from "next/server";

export async function GET(request: Request) {
    // TODO: Fetch existing automations from Prisma DB for the logged-in user
    // const session = await auth();
    // const automations = await prisma.automation.findMany({ where: { userId: session.user.id } });

    const mockAutomations = [
        {
            id: "1",
            keyword: "dm",
            replyMessage: "Thanks for commenting! Check your DMs 👋",
            isActive: true,
        },
        {
            id: "2",
            keyword: "link",
            replyMessage: "Here is the link you asked for: https://example.com/link",
            isActive: false,
        },
    ];

    return NextResponse.json(mockAutomations, { status: 200 });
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

        // TODO: Save the new automation to Prisma DB for the logged-in user
        // const session = await auth();
        // const newAutomation = await prisma.automation.create({
        //   data: { keyword, replyMessage, userId: session.user.id }
        // });

        console.log("New Automation created:", { keyword, replyMessage });

        const newMockAutomation = {
            id: Math.random().toString(36).substring(7),
            keyword,
            replyMessage,
            isActive: true,
        };

        return NextResponse.json(newMockAutomation, { status: 201 });
    } catch (error) {
        console.error("Failed to create automation", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}

import { NextResponse } from "next/server";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function POST(_request: Request) {
    // TODO: Verify the signature of the webhook payload from Meta
    // const payload = await request.text();
    // const sig = request.headers.get("x-hub-signature");

    // TODO: Extract user info from the payload

    // TODO: Find and remove the InstagramAccount from our Prisma database
    // await prisma.instagramAccount.delete({ where: { instagramId: ... } });

    console.log("Deauthorize webhook received.");

    return new NextResponse("OK", { status: 200 });
}

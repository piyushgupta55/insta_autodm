import { NextResponse } from "next/server";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function POST(_request: Request) {
    // TODO: Verify the data deletion payload signature from Meta
    // const payload = await request.text();
    // const sig = request.headers.get("x-hub-signature");

    // TODO: Identify user to delete
    // const data = parseSignedRequest(payload);

    // TODO: Delete user data from Prisma database
    // await prisma.user.delete({ where: { id: data.user_id } });

    // Return exactly the JSON shape that Meta requires:
    return NextResponse.json(
        {
            url: `${process.env.NEXT_PUBLIC_URL}/data-deletion-status?id=123`, // TODO: make this dynamic
            confirmation_code: "123", // TODO: generate real unique code
        },
        { status: 200 }
    );
}

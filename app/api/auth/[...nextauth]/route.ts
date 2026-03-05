import NextAuth from "next-auth";

const { handlers: { GET, POST } } = NextAuth({
  providers: [
    {
      id: "instagram",
      name: "Instagram",
      type: "oauth",
      clientId: process.env.META_APP_ID,
      clientSecret: process.env.META_APP_SECRET,
      authorization: {
        url: "https://www.instagram.com/oauth/authorize",
        params: {
          scope: "instagram_business_basic,instagram_business_manage_messages,instagram_manage_comments",
        },
      },
      token: "https://api.instagram.com/oauth/access_token",
      userinfo: "https://graph.instagram.com/me?fields=id,username",
      profile(profile: any) {
        return {
          id: profile.id,
          name: profile.username,
        };
      },
    },
  ],
  // TODO: Add Prisma adapter here later when DB is ready
});

export { GET, POST };

import { getInstagramAccount } from "@/lib/storage";

export default async function DashboardPage() {
    const userId = "dummy_user_id"; // Mock logged-in user
    const connectedAccount = getInstagramAccount(userId) || null;

    const oauthUrl = "https://www.instagram.com/oauth/authorize?force_reauth=true&client_id=1582093546384968&redirect_uri=https://insta-autodm.vercel.app/api/auth/callback/instagram&response_type=code&scope=instagram_business_basic%2Cinstagram_business_manage_messages%2Cinstagram_business_manage_comments%2Cinstagram_business_content_publish%2Cinstagram_business_manage_insights";

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-neutral-100 p-8">
            <div className="w-full max-w-md bg-white rounded-xl shadow-lg border border-neutral-200 p-8">
                <h1 className="text-2xl font-bold text-center text-neutral-800 mb-6">
                    Insta AutoDM Dashboard
                </h1>

                {connectedAccount ? (
                    <div className="flex flex-col space-y-6">
                        <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
                            <div>
                                <p className="text-sm font-medium text-green-900">Instagram Connected</p>
                                <p className="text-xs text-green-700 mt-1">@{connectedAccount.username}</p>
                            </div>
                            <div className="bg-green-100 p-2 rounded-full">
                                <span className="text-green-600 font-bold">✓</span>
                            </div>
                        </div>

                        <button className="w-full px-4 py-2 font-semibold text-red-600 bg-red-50 hover:bg-red-100 transition-colors rounded-lg">
                            Disconnect Account
                        </button>
                    </div>
                ) : (
                    <div className="flex flex-col items-center text-center space-y-6">
                        <p className="text-sm text-neutral-600">
                            Connect your Instagram Professional account to start creating auto DMs and engaging with your audience automatically.
                        </p>

                        <a
                            href={oauthUrl}
                            className="w-full px-6 py-3 font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors rounded-lg shadow-sm"
                        >
                            Connect Instagram
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
}

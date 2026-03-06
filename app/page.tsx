import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center bg-gray-50 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl text-center space-y-8 py-12">
        <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight sm:text-6xl lg:text-7xl">
          AutoDM &mdash; <span className="text-indigo-600 block sm:inline">Instagram DM Automation</span>
        </h1>

        <p className="max-w-xl mx-auto text-xl text-gray-500 sm:text-2xl">
          Automatically send personalized Direct Messages to your followers when they comment a specific keyword on your posts.
        </p>

        <div className="mt-10 flex justify-center">
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium rounded-full text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 transform decoration-none"
          >
            Get Started &mdash; It&apos;s Free
            <svg
              className="ml-3 -mr-1 h-5 w-5"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </Link>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div>
              <div className="text-3xl mb-2">⚡️</div>
              <h3 className="text-lg font-semibold text-gray-900">Instant Replies</h3>
              <p className="mt-2 text-sm text-gray-500">Engage immediately at the peak of their interest.</p>
            </div>
            <div>
              <div className="text-3xl mb-2">🎯</div>
              <h3 className="text-lg font-semibold text-gray-900">Keyword Triggers</h3>
              <p className="mt-2 text-sm text-gray-500">Only trigger actions on specific chosen phrases.</p>
            </div>
            <div>
              <div className="text-3xl mb-2">📈</div>
              <h3 className="text-lg font-semibold text-gray-900">Boost Engagement</h3>
              <p className="mt-2 text-sm text-gray-500">Turn comments into valuable DM conversations instantly.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

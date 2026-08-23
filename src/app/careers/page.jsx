import Link from "next/link";
export default function ComingSoon() {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="text-center bg-white p-10 rounded-2xl shadow-lg max-w-lg">
          <h1 className="text-3xl font-bold text-blue-600">🚧 We're Working on This!</h1>
          <p className="text-gray-700 mt-4 text-lg">
            This page is under construction. We'll be back soon with something amazing! 🚀
          </p>
          <div className="mt-6 animate-bounce text-4xl">⏳</div>
          <p className="mt-4 text-gray-500">Thank you for your patience.</p>
          <Link href="/">
          <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition">
            Back to Home
          </button>
        </Link>
        </div>
      </div>
    );
  }
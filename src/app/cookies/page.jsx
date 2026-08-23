import Link from "next/link";
export default function Cookies() {
  return (
    <div className="min-h-screen bg-background text-gray-800 py-12 px-6 md:px-20">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Cookie Policy</h1>

        <p className="mb-4">
          This website uses cookies to ensure you get the best experience on our platform. Cookies help us analyze traffic, personalize content, and improve user experience.
        </p>

        <h2 className="text-xl font-semibold mt-8 mb-2">What Are Cookies?</h2>
        <p className="mb-4">
          Cookies are small text files stored on your device by your browser. They allow websites to remember your actions and preferences over time.
        </p>

        <h2 className="text-xl font-semibold mt-8 mb-2">Types of Cookies We Use</h2>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li><strong>Essential Cookies:</strong> Required for basic functionality of the site.</li>
          <li><strong>Analytics Cookies:</strong> Help us understand how users interact with the website.</li>
          <li><strong>Functional Cookies:</strong> Remember your preferences and enhance functionality.</li>
        </ul>

        <h2 className="text-xl font-semibold mt-8 mb-2">Managing Cookies</h2>
        <p className="mb-4">
          You can control and delete cookies through your browser settings. Note that disabling cookies may affect your experience.
        </p>

        <p className="text-sm text-gray-500 mt-12">
          Last updated: July 2025
        </p>
      </div>
    </div>
  );
}
'use client';

export default function LegalPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-6">Legal Policy</h1>

          <div className="bg-white rounded-xl shadow-md p-6 md:p-8 space-y-8">
            {/* Terms & Conditions */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">Terms & Conditions</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold">1.1 Acceptance of Terms</h3>
                  <p className="text-gray-500 mt-2">
                    By accessing and using Truetalk, you acknowledge that you have read, understood, and agree to comply
                    with these Terms & Conditions. Continued use constitutes acceptance of any changes.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold">1.2 User Eligibility</h3>
                  <ul className="list-disc pl-5 mt-2 space-y-2 text-gray-500">
                    <li>Users must be at least 18 years old (parental consent required for minors)</li>
                    <li>Counselors must be certified professionals with verified credentials</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold">1.3 Use of Services</h3>
                  <ul className="list-disc pl-5 mt-2 space-y-2 text-gray-500">
                    <li>Ethical and respectful communication required at all times</li>
                    <li>Strict prohibition of harassment, hate speech, or discrimination</li>
                    <li>Confidentiality of all counseling sessions</li>
                    <li>No misrepresentation of identity or false information</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold">1.4 Payments & Refunds</h3>
                  <ul className="list-disc pl-5 mt-2 space-y-2 text-gray-500">
                    <li>Full payment required before session booking</li>
                    <li>24-hour cancellation policy for refunds</li>
                    <li>50-50 revenue split between Truetalk and counselors</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Privacy Policy */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">Privacy Policy</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold">2.1 Data Collection & Usage</h3>
                  <ul className="list-disc pl-5 mt-2 space-y-2 text-gray-500">
                    <li>Collection of name, email, session history, and payment details</li>
                    <li>No third-party sharing without explicit consent</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold">2.2 Confidentiality</h3>
                  <p className="text-gray-500 mt-2">
                    All conversations protected under professional ethical guidelines.
                    Counselors prohibited from disclosure except in life-threatening situations.
                  </p>
                </div>
              </div>
            </section>

            {/* Counselor Agreement */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">Counselor Agreement</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold">3.1 Role & Responsibilities</h3>
                  <ul className="list-disc pl-5 mt-2 space-y-2 text-gray-500">
                    <li>Provide ethical, non-judgmental mental health support</li>
                    <li>Maintain strict confidentiality</li>
                    <li>Accurate representation of qualifications</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold">3.3 Non-Compete & Confidentiality</h3>
                  <p className="text-gray-500 mt-2">
                    Prohibition of client solicitation outside platform. Breach results in termination
                    and potential legal action.
                  </p>
                </div>
              </div>
            </section>

            {/* Restricted Content */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">Restricted Content Policy</h2>
              <ul className="list-disc pl-5 mt-2 space-y-2 text-gray-500">
                <li>Child Endangerment</li>
                <li>Inappropriate & Sexual Content</li>
                <li>Hate Speech & Harassment</li>
                <li>Violence & Dangerous Content</li>
                <li>Black Magic, Witchcraft & Tantrism</li>
              </ul>
            </section>

            {/* Liability Disclaimer */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">Liability Disclaimer</h2>
              <ol className="list-decimal pl-5 mt-2 space-y-4 text-gray-500">
                <li>No professional medical/psychological advice</li>
                <li>Independent counselor responsibilities</li>
                <li>No outcome guarantees</li>
                <li>Limited liability for platform services</li>
                <li>User responsibility for actions</li>
                <li>Arbitration and governing law provisions</li>
              </ol>
            </section>

            <p className="text-gray-500 mt-8 border-t pt-6">
              This document is subject to updates. Users are responsible for reviewing changes periodically.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
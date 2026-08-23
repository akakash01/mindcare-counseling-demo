import Head from "next/head";

export default function Terms() {
  return (
    <>
      <Head>
        <title>Terms & Conditions | TrueTalk</title>
        <meta
          name="description"
          content="TrueTalk - Professional Counseling Platform Terms & Conditions"
        />
      </Head>

      <div className="max-w-3xl mx-auto px-4 py-12 text-gray-800">
        <h1 className="text-3xl font-bold mb-6">Terms & Conditions</h1>

        <p className="mb-4">
          Welcome to TrueTalk. These terms govern your access to and use of our
          platform. By accessing or using our services, you agree to be bound by
          these terms.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">1. Service Nature</h2>
        <p className="mb-4">
          TrueTalk provides online counseling and mental well-being support. We
          do not offer medical, psychiatric, or emergency healthcare services.
          Counselors are not medical doctors.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">2. User Responsibilities</h2>
        <p className="mb-4">
          You agree to provide accurate information during registration and to
          use the platform responsibly. Misuse of services or harassment towards
          counselors or staff will result in account suspension.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">
          3. Payment, Refund & Cancellation
        </h2>
        <p className="mb-4">
          All payments are made in advance. Refunds are not provided for
          completed services. For cancellations made before appointments, refund
          eligibility depends on the specific counselor’s policy. Subscription
          fees are non-refundable once activated.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">
          4. Refund Policy (For Users)
        </h2>
        <p className="mb-2 font-semibold">TrueTalk follows a user-centric refund policy, with certain conditions:</p>

        <p className="mb-2 font-semibold">Full Refund:</p>
        <p className="mb-4">
          If the counselor cancels the session or fails to appear, users are
          entitled to a 100% refund or a free rescheduling.
        </p>

        <p className="mb-2 font-semibold">Partial Refund or Credit:</p>
        <p className="mb-4">
          If a session starts but ends prematurely due to technical failure on
          the counselor's side, a partial refund or credit for a new session may
          be granted.
        </p>

        <p className="mb-2 font-semibold">No Refund:</p>
        <ul className="list-disc list-inside mb-4">
          <li>If the user cancels a session less than 2 hours before the scheduled time.</li>
          <li>If the user fails to join the session or misses it without valid reason.</li>
        </ul>

        <h2 className="text-xl font-semibold mt-6 mb-2">
          5. Data Security & Privacy
        </h2>
        <p className="mb-4">
          We take reasonable measures to protect your data through encryption
          and secure storage. For detailed information, please refer to our{" "}
          <a href="/legal-policy" className="text-blue-500 underline">
            Privacy Policy
          </a>
          .
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">6. Liability</h2>
        <p className="mb-4">
          TrueTalk is not liable for any mental or emotional outcomes.
          Counseling is subjective and results vary. Users agree to use the
          services at their own discretion and responsibility.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">7. Compliance</h2>
        <p className="mb-4">
          You must comply with all applicable laws of India while using this
          platform.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">8. Changes to Terms</h2>
        <p className="mb-4">
          We may update these terms from time to time. Continued use of the
          platform implies acceptance of revised terms.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">9. Contact</h2>
        <p className="mb-4">
          For any concerns, please contact us at:
          <br /> 📧{" "}
          <a
            href="mailto:hemang@truetalk.co.in"
            className="text-blue-500 underline"
          >
            hemang@truetalk.co.in
          </a>
          <br /> 📍 India
        </p>

        <p className="mt-10 text-sm text-gray-500">Effective Date: July 2025</p>
      </div>
    </>
  );
}

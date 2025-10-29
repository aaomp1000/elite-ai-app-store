export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-white">Privacy Policy</h1>
          <div className="space-y-6 text-gray-300">
            <section>
              <h2 className="text-2xl font-bold text-white mt-8 mb-4">
                Information We Collect
              </h2>
              <p>
                We collect information you provide directly to us, such as when you create an
                account, submit a tool, or contact us. This may include your name, email
                address, and any other information you choose to provide.
              </p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-white mt-8 mb-4">
                How We Use Your Information
              </h2>
              <p>We use the information we collect to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Provide, maintain, and improve our services</li>
                <li>Process and manage tool submissions</li>
                <li>Send you technical notices and support messages</li>
                <li>Respond to your comments and questions</li>
              </ul>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-white mt-8 mb-4">
                Information Sharing
              </h2>
              <p>
                We do not sell, trade, or otherwise transfer your personal information to third
                parties without your consent, except as described in this policy.
              </p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-white mt-8 mb-4">Cookies</h2>
              <p>
                We use cookies and similar tracking technologies to track activity on our
                website and hold certain information. You can instruct your browser to refuse
                all cookies or to indicate when a cookie is being sent.
              </p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-white mt-8 mb-4">Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please{" "}
                <a href="/contact" className="text-blue-400 hover:underline">
                  contact us
                </a>
                .
              </p>
            </section>
            <p className="text-sm text-gray-400 mt-8">Last updated: {new Date().toLocaleDateString()}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-white">Terms of Use</h1>
          <div className="space-y-6 text-gray-300">
            <section>
              <h2 className="text-2xl font-bold text-white mt-8 mb-4">
                Acceptance of Terms
              </h2>
              <p>
                By accessing and using this website, you accept and agree to be bound by the
                terms and provision of this agreement.
              </p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-white mt-8 mb-4">Use License</h2>
              <p>
                Permission is granted to temporarily access the materials on our website for
                personal, non-commercial transitory viewing only. This is the grant of a
                license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose</li>
                <li>Attempt to reverse engineer any software contained on the website</li>
                <li>Remove any copyright or other proprietary notations</li>
              </ul>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-white mt-8 mb-4">Disclaimer</h2>
              <p>
                The materials on our website are provided on an 'as is' basis. We make no
                warranties, expressed or implied, and hereby disclaim and negate all other
                warranties including, without limitation, implied warranties or conditions of
                merchantability, fitness for a particular purpose, or non-infringement.
              </p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-white mt-8 mb-4">Limitations</h2>
              <p>
                In no event shall our company or its suppliers be liable for any damages
                (including, without limitation, damages for loss of data or profit, or due to
                business interruption) arising out of the use or inability to use the materials
                on our website.
              </p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-white mt-8 mb-4">Contact Us</h2>
              <p>
                If you have any questions about these Terms of Use, please{" "}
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

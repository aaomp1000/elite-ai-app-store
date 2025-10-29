export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-white">About Us</h1>
          <div className="space-y-6 text-gray-300">
            <p className="text-lg">
              Welcome to Elite AI App Store, your comprehensive resource for discovering
              the best AI-powered tools available today.
            </p>
            <p>
              Our mission is to help professionals, creators, and businesses find the perfect
              AI tools to enhance their workflows and unlock new possibilities. We curate and
              organize thousands of AI tools across various categories, making it easy for
              you to discover solutions that fit your needs.
            </p>
            <h2 className="text-2xl font-bold text-white mt-8">What We Do</h2>
            <p>
              We maintain an extensive directory of AI tools, each carefully reviewed and
              categorized. Our platform allows you to:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Browse tools by category, pricing, and features</li>
              <li>Read detailed descriptions, pros, and cons</li>
              <li>Access comprehensive FAQs for each tool</li>
              <li>Submit new tools to our directory</li>
              <li>Save your favorite tools for quick access</li>
            </ul>
            <h2 className="text-2xl font-bold text-white mt-8">Contact Us</h2>
            <p>
              Have questions or suggestions? Feel free to{" "}
              <a href="/contact" className="text-blue-400 hover:underline">
                contact us
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

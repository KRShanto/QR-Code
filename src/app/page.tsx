import QRCodeGenerator from "./components/QRCodeGenerator";

/**
 * Home Page Component
 *
 * The main page of the QR Code Generator application.
 * Displays the QR code generator interface with a clean, modern design.
 *
 * @returns JSX.Element - The home page with QR code generator
 */
export default function Home() {
  return (
    <>
      {/* SEO Content - Hidden but accessible to screen readers */}
      <div className="sr-only">
        <h1>Free QR Code Generator - Create QR Codes Instantly</h1>
        <p>
          Generate QR codes for free with our online QR code generator. Create
          QR codes for URLs, text, contact information, and more. Print and
          download QR codes in high quality. No registration required.
        </p>
        <h2>Features of our QR Code Generator:</h2>
        <ul>
          <li>Generate QR codes for any text or URL</li>
          <li>Print QR codes directly from your browser</li>
          <li>Download QR codes as PNG images</li>
          <li>No registration or signup required</li>
          <li>Completely free to use</li>
          <li>High-quality QR code generation</li>
          <li>Mobile-friendly interface</li>
        </ul>
        <h2>How to use our QR Code Generator:</h2>
        <ol>
          <li>
            Enter any text, URL, or contact information in the input field
          </li>
          <li>Click the "Generate" button to create your QR code</li>
          <li>Use the "Print" button to print the QR code</li>
          <li>Use the "Download" button to save as PNG image</li>
          <li>Use the "Clear" button to start over</li>
        </ol>
      </div>

      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
        <div className="container mx-auto px-4">
          <QRCodeGenerator />

          {/* Additional SEO Content */}
          <section className="mt-16 max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Why Choose Our QR Code Generator?
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">
                    🚀 Fast & Easy
                  </h3>
                  <p className="text-gray-600">
                    Generate QR codes in seconds with our simple, intuitive
                    interface. No complex settings or confusing options.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">
                    🖨️ Print Ready
                  </h3>
                  <p className="text-gray-600">
                    Print QR codes directly from your browser with our optimized
                    print layout. Perfect for business cards, flyers, and
                    posters.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">
                    📱 Mobile Friendly
                  </h3>
                  <p className="text-gray-600">
                    Works perfectly on all devices - desktop, tablet, and
                    mobile. Generate QR codes on the go.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">
                    🔒 Privacy First
                  </h3>
                  <p className="text-gray-600">
                    All QR code generation happens in your browser. We don't
                    store or track your data. Your privacy is protected.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="mt-16 max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Frequently Asked Questions
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">
                    What can I create QR codes for?
                  </h3>
                  <p className="text-gray-600">
                    You can create QR codes for URLs, text messages, contact
                    information, WiFi passwords, email addresses, phone numbers,
                    and any other text data.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">
                    Is this QR code generator free?
                  </h3>
                  <p className="text-gray-600">
                    Yes, our QR code generator is completely free to use. No
                    registration, no hidden fees, no limitations on the number
                    of QR codes you can generate.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">
                    Can I print the QR codes?
                  </h3>
                  <p className="text-gray-600">
                    Absolutely! You can print QR codes directly from your
                    browser using our built-in print functionality. The QR codes
                    are optimized for printing.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">
                    What file format do the downloads use?
                  </h3>
                  <p className="text-gray-600">
                    QR codes are downloaded as PNG images, which are compatible
                    with all devices and can be used in any application or
                    website.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-16 bg-gray-800 text-white py-8">
          <div className="container mx-auto px-4 text-center">
            <p className="text-sm">
              Created by{" "}
              <a
                href="https://www.krshanto.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 font-medium"
              >
                KR Shanto
              </a>{" "}
              • Free QR Code Generator • No Registration Required
            </p>
            <p className="text-xs mt-2 text-gray-400">
              Generate QR codes for URLs, text, contact info, and more. Print
              and download QR codes in high quality.
            </p>
          </div>
        </footer>
      </main>
    </>
  );
}

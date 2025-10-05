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
          <li>Click the &quot;Generate&quot; button to create your QR code</li>
          <li>Use the &quot;Print&quot; button to print the QR code</li>
          <li>Use the &quot;Download&quot; button to save as PNG image</li>
          <li>Use the &quot;Clear&quot; button to start over</li>
        </ol>
      </div>

      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
        <div className="container mx-auto px-4">
          <QRCodeGenerator />
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-600">
          <p className="text-sm">
            Created by{" "}
            <a
              href="https://www.levantit.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Levant IT Solution
            </a>{" "}
            • QR Code Generator
          </p>
        </footer>
      </main>
    </>
  );
}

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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="container mx-auto px-4">
        <QRCodeGenerator />

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-600">
          <p className="text-sm">
            Created by{" "}
            <a
              href="https://www.krshanto.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              KR Shanto
            </a>{" "}
            • QR Code Generator
          </p>
        </footer>
      </div>
    </div>
  );
}

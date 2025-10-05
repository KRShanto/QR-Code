"use client";

import { useState, useRef } from "react";
import QRCode from "qrcode";

/**
 * QRCodeGenerator Component
 *
 * A comprehensive QR code generator that allows users to:
 * - Input text or URLs to generate QR codes
 * - Display the generated QR code
 * - Print the QR code
 * - Download the QR code as an image
 *
 * @returns JSX.Element - The QR code generator interface
 */
export default function QRCodeGenerator() {
  const [inputText, setInputText] = useState("");
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");
  const qrCodeRef = useRef<HTMLDivElement>(null);

  /**
   * Generates a QR code from the input text
   * Uses the qrcode library to create a data URL
   */
  const generateQRCode = async () => {
    if (!inputText.trim()) {
      setError("Please enter some text or URL");
      return;
    }

    setIsGenerating(true);
    setError("");

    try {
      // Generate QR code with custom options for better quality
      const dataUrl = await QRCode.toDataURL(inputText, {
        width: 300,
        margin: 2,
        color: {
          dark: "#000000",
          light: "#FFFFFF",
        },
        errorCorrectionLevel: "M",
      });

      setQrCodeDataUrl(dataUrl);
    } catch (err) {
      setError("Failed to generate QR code. Please try again.");
      console.error("QR Code generation error:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  /**
   * Generates a new data URL that contains the original QR image
   * with a simple text watermark appended at the bottom.
   */
  const generateWatermarkedDataUrl = (
    baseDataUrl: string,
    watermarkText: string
  ): Promise<string> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        try {
          const paddingY = 16; // space for the watermark
          const canvas = document.createElement("canvas");
          canvas.width = img.width;
          canvas.height = img.height + paddingY;

          const ctx = canvas.getContext("2d");
          if (!ctx) {
            reject(new Error("Canvas not supported"));
            return;
          }

          // Draw white background
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          // Draw original QR image
          ctx.drawImage(img, 0, 0);

          // Draw watermark text at the bottom center
          ctx.fillStyle = "#9CA3AF"; // Tailwind gray-400
          ctx.textBaseline = "middle";
          const fontSize = Math.max(10, Math.round(canvas.width * 0.04));
          ctx.font = `${fontSize}px Arial, sans-serif`;
          ctx.textAlign = "center";
          ctx.fillText(
            watermarkText,
            canvas.width / 2,
            img.height + paddingY / 2
          );

          resolve(canvas.toDataURL("image/png"));
        } catch (e) {
          reject(e);
        }
      };
      img.onerror = reject;
      img.src = baseDataUrl;
    });
  };

  /**
   * Handles the print functionality
   * Uses the current window to print the QR code
   */
  const handlePrint = () => {
    if (!qrCodeDataUrl) return;

    // Create a temporary print container
    const printContainer = document.createElement("div");
    printContainer.innerHTML = `
      <div style="
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: 100vh;
        margin: 0;
        font-family: Arial, sans-serif;
        text-align: center;
        padding: 0;
      ">
        <div style="margin: 0;">
          <img src="${qrCodeDataUrl}" alt="QR Code" style="max-width: 100%; height: auto;" />
        </div>
        <div style="margin-top: 10px; font-size: 12px; color: #000; word-break: break-all;">
          Content: ${inputText}
        </div>
        <div style="position: fixed; bottom: 12px; left: 0; right: 0; text-align: center; font-size: 10px; color: #9CA3AF;">
          www.levantitsolution.com
        </div>
      </div>
    `;

    // Hide the main content temporarily
    const mainContent = document.querySelector(".max-w-2xl") as HTMLElement;
    if (mainContent) {
      mainContent.style.display = "none";
    }

    // Add print styles
    const printStyles = document.createElement("style");
    printStyles.textContent = `
      @media print {
        @page {
          margin: 0;
          size: A4;
        }
        body * {
          visibility: hidden;
        }
        .print-content, .print-content * {
          visibility: visible;
        }
        .print-content {
          position: absolute;
          left: 0;
          top: 0;
          width: 100%;
          height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        .print-content h1, .print-content h2, .print-content h3,
        .print-content .header, .print-content .footer,
        .print-content .navigation, .print-content .sidebar {
          display: none !important;
        }
      }
    `;
    document.head.appendChild(printStyles);

    // Add the print content to the body
    printContainer.className = "print-content";
    document.body.appendChild(printContainer);

    // Print
    window.print();

    // Clean up after printing
    setTimeout(() => {
      document.body.removeChild(printContainer);
      document.head.removeChild(printStyles);
      if (mainContent) {
        mainContent.style.display = "";
      }
    }, 100);
  };

  /**
   * Downloads the QR code as a PNG image
   */
  const downloadQRCode = () => {
    if (!qrCodeDataUrl) return;

    generateWatermarkedDataUrl(qrCodeDataUrl, "www.levantitsolution.com")
      .then((watermarked) => {
        const link = document.createElement("a");
        link.download = `qrcode-${Date.now()}.png`;
        link.href = watermarked;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      })
      .catch(() => {
        // Fallback to original image if watermarking fails
        const link = document.createElement("a");
        link.download = `qrcode-${Date.now()}.png`;
        link.href = qrCodeDataUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      });
  };

  /**
   * Clears the current QR code and input
   */
  const clearAll = () => {
    setInputText("");
    setQrCodeDataUrl("");
    setError("");
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          QR Code Generator
        </h1>
        <p className="text-gray-600">Generate QR codes for any text or URL</p>
      </div>

      {/* Input Section */}
      <div className="mb-6">
        <label
          htmlFor="qr-input"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Enter text or URL:
        </label>
        <div className="flex gap-2">
          <input
            id="qr-input"
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Enter any text or URL here..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-black"
            onKeyPress={(e) => e.key === "Enter" && generateQRCode()}
          />
          <button
            onClick={generateQRCode}
            disabled={isGenerating}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isGenerating ? "Generating..." : "Generate"}
          </button>
        </div>
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
      </div>

      {/* QR Code Display Section */}
      {qrCodeDataUrl && (
        <div className="text-center mb-6">
          <div className="bg-gray-50 p-6 rounded-lg border-2 border-dashed border-gray-200">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">
              Generated QR Code
            </h3>
            <div ref={qrCodeRef} className="flex justify-center mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={qrCodeDataUrl}
                alt="Generated QR Code"
                className="border border-gray-300 rounded-lg shadow-sm"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 justify-center">
              <button
                onClick={handlePrint}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                  />
                </svg>
                Print
              </button>

              <button
                onClick={downloadQRCode}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Download
              </button>

              <button
                onClick={clearAll}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors flex items-center gap-2"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
                Clear
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Usage Instructions */}
      <div className="mt-8 p-4 bg-blue-50 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-800 mb-2">
          How to use:
        </h3>
        <ul className="text-blue-700 text-sm space-y-1">
          <li>• Enter any text, URL, or contact information</li>
          <li>• Click &quot;Generate&quot; to create your QR code</li>
          <li>• Use &quot;Print&quot; to print the QR code</li>
          <li>• Use &quot;Download&quot; to save as PNG image</li>
          <li>• Use &quot;Clear&quot; to start over</li>
        </ul>
      </div>
    </div>
  );
}

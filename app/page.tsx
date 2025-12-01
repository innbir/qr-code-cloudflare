'use client';

import { FormEvent, useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';

export default function HomePage() {
  const [url, setUrl] = useState('');
  const [generatedUrl, setGeneratedUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmed = url.trim();
    if (!trimmed) {
      setError('Please enter a URL.');
      return;
    }

    // Add https:// if protocol is missing
    const normalized =
      /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

    try {
      // Validate URL
      new URL(normalized);
      setGeneratedUrl(normalized);
    } catch {
      setError('Please enter a valid URL.');
    }
  };

  const handleDownload = () => {
    const canvas = document.getElementById(
      'qr-code-canvas'
    ) as HTMLCanvasElement | null;

    if (!canvas) return;

    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = 'qr-code.png';
    link.click();
  };

  return (
    <main className="page">
      <div className="shell">
        <header className="page-header">
          <h1 className="page-title">QR Code Generator</h1>
          <p className="page-subtitle">
            Generate a QR code that redirects to any website. Minimal, fast,
            and easy to use.
          </p>
        </header>

        <section className="card">
          <form className="form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="url" className="label">
                Target URL
              </label>
              <input
                id="url"
                type="url"
                className={`input ${error ? 'input-error' : ''}`}
                placeholder="e.g. https://example.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
              {error && <p className="helper-text error-text">{error}</p>}
              <p className="helper-text">
                If you omit <code>https://</code>, it will be added for you.
              </p>
            </div>

            <div className="actions">
              <button type="submit" className="btn-primary">
                Generate QR code
              </button>
            </div>
          </form>

          {generatedUrl && (
            <div className="qr-section">
              <div className="qr-header">
                <h2 className="section-title">Preview</h2>
                <p className="section-subtitle">
                  Scan with your phone&apos;s camera to open the link.
                </p>
              </div>

              <div className="qr-card">
                <QRCodeCanvas
                  id="qr-code-canvas"
                  value={generatedUrl}
                  size={220}
                  level="H"
                  includeMargin={true}
                  bgColor="#ffffff"
                  fgColor="#161616"
                />

                <div className="qr-meta">
                  <span className="meta-label">URL</span>
                  <p className="meta-value" title={generatedUrl}>
                    {generatedUrl}
                  </p>
                </div>

                <button
                  type="button"
                  className="btn-secondary"
                  onClick={handleDownload}
                >
                  Download PNG
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
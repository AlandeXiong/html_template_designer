import React, { useState } from 'react';
import HtmlEditor from './components/HtmlEditor.jsx';
import PreviewPane from './components/PreviewPane.jsx';

const initialHtml = `
<table width="100%" cellpadding="0" cellspacing="0" border="0" style="font-family: Arial, sans-serif; background-color:#0b1a33; padding:24px;">
  <tr>
    <td align="center">
      <table width="600" cellpadding="0" cellspacing="0" border="0" style="background-color:#ffffff; border-radius:8px; overflow:hidden;">
        <tr>
          <td style="padding:24px; background:linear-gradient(135deg, #0b3c70, #102a43); color:#ffffff;">
            <h1 style="margin:0; font-size:24px;">Welcome to the enterprise email template</h1>
            <p style="margin:8px 0 0; font-size:14px; opacity:.9;">This is a sample HTML email content area for POC testing.</p>
          </td>
        </tr>
        <tr>
          <td style="padding:24px; color:#102a43; font-size:14px; line-height:1.6;">
            <p>Hello,</p>
            <p>This is the main body area of the email. You can edit the HTML content on the left and preview it in real time on the right.</p>
            <p style="margin:16px 0; padding:12px 16px; background-color:#f0f4ff; border-radius:4px; border-left:4px solid #1d4ed8;">
              Tip: use the toolbar buttons at the top of the editor to quickly insert images or text blocks.
            </p>
            <p>Best regards,<br />Design Team</p>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
`.trim();

export default function App() {
  const [html, setHtml] = useState(initialHtml);
  const [viewMode, setViewMode] = useState('source'); // 'source' | 'preview'

  return (
    <div className="app-root">
      <header className="app-header">
        <div className="app-logo">HTML Designer POC</div>
        <div className="app-subtitle">Enterprise Email Template Visual Editor · React POC</div>
      </header>

      <main className="app-main">
        <section className="pane pane-single" aria-label="Editor and preview">
          <div className="view-toggle-bar" aria-label="Source and preview toggle">
            <button
              type="button"
              className={`view-toggle-btn ${viewMode === 'source' ? 'view-toggle-btn-active' : ''}`}
              onClick={() => setViewMode('source')}
            >
              Source
            </button>
            <button
              type="button"
              className={`view-toggle-btn ${viewMode === 'preview' ? 'view-toggle-btn-active' : ''}`}
              onClick={() => setViewMode('preview')}
            >
              Preview
            </button>
          </div>

          {viewMode === 'preview' ? (
            <PreviewPane html={html} />
          ) : (
            <HtmlEditor value={html} onChange={setHtml} />
          )}
        </section>
      </main>

      <footer className="app-footer">
        <span>POC sample · for front-end prototype/demo use only</span>
      </footer>
    </div>
  );
}



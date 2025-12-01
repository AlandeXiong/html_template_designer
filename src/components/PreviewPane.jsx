import React from 'react';

/**
 * Preview panel component (right side).
 *
 * Responsibilities:
 * - Render the HTML string passed from the left editor in real time.
 * - Display email HTML inside a constrained-width container to simulate an email client.
 */
export default function PreviewPane({ html }) {
  return (
    <div className="preview-container">
      <div className="preview-header">
        <div>
          <h2 className="preview-title">Live Preview</h2>
          <p className="preview-desc">Email client-style preview on the right</p>
        </div>
      </div>

      <div className="preview-device-tabs">
        <span className="device-tag device-tag-active">Desktop</span>
        <span className="device-tag">Mobile view follows browser width</span>
      </div>

      <div className="preview-viewport">
        <div
          className="preview-content"
          // Used only for POC purposes; in production, always sanitize/whitelist incoming HTML.
          dangerouslySetInnerHTML={{ __html: html || '' }}
        />
      </div>
    </div>
  );
}



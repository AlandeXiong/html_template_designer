import React, { useMemo } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

/**
 * Rich text HTML editor component (left side), implemented with pure React (no jQuery).
 *
 * Notes:
 * - Uses ReactQuill to provide WYSIWYG editing (text formatting, lists, links, images).
 * - Images are stored as <img> tags in HTML, suitable for email template HTML fragments.
 *
 * Props:
 * - value: string current HTML content
 * - onChange: (html: string) => void, called whenever the editor content changes
 */
export default function HtmlEditor({ value, onChange }) {
  const modules = useMemo(
    () => ({
      toolbar: [
        [{ header: [1, 2, 3, false] }],
        ['bold', 'italic', 'underline'],
        [{ list: 'ordered' }, { list: 'bullet' }],
        ['link', 'image'],
        ['clean']
      ]
    }),
    []
  );

  const formats = useMemo(
    () => [
      'header',
      'bold',
      'italic',
      'underline',
      'list',
      'bullet',
      'link',
      'image'
    ],
    []
  );

  return (
    <div className="editor-container">
      <div className="editor-header">
        <div>
              <h2 className="editor-title">HTML Template Editor</h2>
              <p className="editor-desc">React-based rich text editor for email content (no jQuery)</p>
        </div>
      </div>

          <div className="editor-toolbar" aria-label="Editor toolbar">
            <span className="device-tag device-tag-active">WYSIWYG visual editing</span>
      </div>

      <div className="editor-textarea quill-wrapper">
        <ReactQuill
          theme="snow"
          value={value}
          onChange={onChange}
          modules={modules}
          formats={formats}
              placeholder="Edit email HTML content here (supports rich text and images)..."
        />
      </div>
    </div>
  );
}




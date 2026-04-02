// hooks/useVerificationTags.js
// Add this hook once in your landing page App.jsx
// It fetches enabled tags and injects them into header / body / footer

import { useEffect } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function useVerificationTags() {
  useEffect(() => {
    const injectTags = async () => {
      try {
        const res = await fetch(`${API_URL}/api/tags/enabled`);
        const data = await res.json();

        if (!data.success || !data.tags?.length) return;

        data.tags.forEach((tag) => {
          if (!tag.tag_content) return;

          // Avoid injecting duplicates
          // Remove old tag if placement changed
const existingId = `vtag-${tag.platform}`;
const existing = document.getElementById(existingId);
if (existing) existing.remove();
          // Create a wrapper div to parse the tag HTML
          const wrapper = document.createElement('div');
          wrapper.innerHTML = tag.tag_content.trim();
          const el = wrapper.firstChild;
          if (!el) return;
          el.id = existingId;

          if (tag.placement === 'header') {
            // Inject into <head>
            document.head.appendChild(el);
          } else if (tag.placement === 'body') {
            // Inject at top of <body>
            document.body.insertBefore(el, document.body.firstChild);
          } else if (tag.placement === 'footer') {
            // Inject at bottom of <body>
            document.body.appendChild(el);
          }
        });
      } catch (err) {
        console.warn('⚠️ Could not load verification tags:', err.message);
      }
    };

    injectTags();
  }, []);
}
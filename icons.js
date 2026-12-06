(() => {
  "use strict";

  const PATHS = {
    shield: `
      <path d="M12 2.5L4.5 5.6v5.7c0 4.9 3.2 9.4 7.5 10.7 4.3-1.3 7.5-5.8 7.5-10.7V5.6L12 2.5z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>
      <path d="M9.3 11.8l1.9 1.9 3.7-3.9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    target: `
      <circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="1.9"/>
      <circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <circle cx="12" cy="12" r="1.8" fill="currentColor"/>
    `,
    bolt: `
      <path d="M13.2 2.5L5.5 13h5.7l-1 8.5L18.5 11h-5.8l.5-8.5z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>
    `,
    timer: `
      <path d="M9.5 2.5h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <circle cx="12" cy="13.2" r="7.8" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="1.9"/>
      <path d="M12 9.2v4.3l2.8 1.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    rocket: `
      <path d="M14.5 3.5c3.2.2 5.8 2.8 6 6-1.4 3.4-4 6-7.4 7.4l-4.5-4.5C10 9 12.6 6.4 14.5 3.5z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>
      <circle cx="14.5" cy="9.5" r="1.6" fill="currentColor"/>
      <path d="M8.6 12.4l-3.4.5 2.1 2.1M11.6 15.4l-.5 3.4-2.1-2.1M6 18l-2.5 2.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    arrowRight: `
      <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    soundOn: `
      <path d="M11 5L6.5 8.8H3.5v6.4h3L11 19V5z" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>
      <path d="M15.2 8.6a4.8 4.8 0 010 6.8M18 6a8.4 8.4 0 010 12" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
    `,
    soundOff: `
      <path d="M11 5L6.5 8.8H3.5v6.4h3L11 19V5z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>
      <path d="M15.5 9.5l5 5M20.5 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
    settings: `
      <circle cx="12" cy="12" r="3" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="1.9"/>
      <path d="M12 2.8v2.1M12 19.1v2.1M4.9 4.9l1.5 1.5M17.6 17.6l1.5 1.5M2.8 12h2.1M19.1 12h2.1M4.9 19.1l1.5-1.5M17.6 6.4l1.5-1.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
    lock: `
      <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.9"/>
      <path d="M8 10.5V7.5a4 4 0 018 0v3" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
      <circle cx="12" cy="15.5" r="1.3" fill="currentColor"/>
    `,
    unlock: `
      <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="1.9"/>
      <path d="M8 10.5V7.5a4 4 0 017.6-1.7" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
      <circle cx="12" cy="15.5" r="1.3" fill="currentColor"/>
    `,
    play: `
      <polygon points="7,5 19,12 7,19" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>
    `,
    stop: `
      <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" fill-opacity="0.25" stroke="currentColor" stroke-width="1.9"/>
    `,
    doc: `
      <path d="M7 3.5h7l4 4v13a1.5 1.5 0 01-1.5 1.5h-9.5A1.5 1.5 0 015.5 20.5V5A1.5 1.5 0 017 3.5z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>
      <path d="M9 11h6M9 14.5h6M9 18h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
    `,
    upload: `
      <path d="M12 15.5V4.5M7.5 9L12 4.5 16.5 9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M4.5 15.5v3a2 2 0 002 2h11a2 2 0 002-2v-3" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
    `,
    radio: `
      <rect x="3.5" y="8" width="17" height="12" rx="2.5" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="1.9"/>
      <path d="M7.5 8l8-4.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
      <circle cx="8.5" cy="14" r="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M13.5 12h4M13.5 15.5h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
    `,
    eye: `
      <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>
      <circle cx="12" cy="12" r="2.6" fill="currentColor"/>
    `,
    headphones: `
      <path d="M4.5 13.5V12a7.5 7.5 0 0115 0v1.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <rect x="3.5" y="13" width="3.8" height="6.2" rx="1.6" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.8"/>
      <rect x="16.7" y="13" width="3.8" height="6.2" rx="1.6" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.8"/>
    `,
    hand: `
      <path d="M7.5 11.5V6.5a1.2 1.2 0 012.4 0v4.5M9.9 10.5V4.8a1.2 1.2 0 012.4 0v5.7M12.3 10.5V5.5a1.2 1.2 0 012.4 0v5.5M14.7 11.5V8a1.2 1.2 0 012.4 0v6.5c0 3.4-2.3 6-5.6 6h-1.2c-2.2 0-4.1-1.3-5-3.4l-1.5-3.4a1.2 1.2 0 012.1-1.1l1.6 2.1" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    refresh: `
      <path d="M4.5 11a7.5 7.5 0 0112.9-5.2L19.5 8M19.5 3.5V8H15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M19.5 13a7.5 7.5 0 01-12.9 5.2L4.5 16M4.5 20.5V16H9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    key: `
      <circle cx="8" cy="14" r="4" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="1.9"/>
      <path d="M11 11.2l8.5-7.7M16.5 6.2l2.5 2.5M14 8.5l2.2 2.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    `,
    trophy: `
      <path d="M7 4.5h10v5a5 5 0 01-10 0v-5z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.9"/>
      <path d="M7 6H4.2a1.7 1.7 0 00-1.7 1.8c0 2 1.5 3.5 3.8 3.7M17 6h2.8a1.7 1.7 0 011.7 1.8c0 2-1.5 3.5-3.8 3.7M12 14.5v4.5M8 19.5h8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
    `,
    chart: `
      <path d="M4 19.5h16" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
      <rect x="6" y="12" width="3" height="7.5" rx="1" fill="currentColor" fill-opacity="0.35" stroke="currentColor" stroke-width="1.6"/>
      <rect x="10.8" y="8" width="3" height="11.5" rx="1" fill="currentColor" fill-opacity="0.35" stroke="currentColor" stroke-width="1.6"/>
      <rect x="15.6" y="4.5" width="3" height="15" rx="1" fill="currentColor" fill-opacity="0.35" stroke="currentColor" stroke-width="1.6"/>
    `,
    download: `
      <path d="M12 4v11M7.5 10.5L12 15l4.5-4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M4.5 16.5v2.5a1.5 1.5 0 001.5 1.5h12a1.5 1.5 0 001.5-1.5v-2.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
    `,
    print: `
      <path d="M7 8V4h10v4" fill="none" stroke="currentColor" stroke-width="1.9"/>
      <rect x="3.5" y="8" width="17" height="8" rx="2" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="1.9"/>
      <rect x="7" y="13.5" width="10" height="6.5" rx="1" fill="#0f172a" stroke="currentColor" stroke-width="1.9"/>
    `,
    check: `
      <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    close: `
      <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
    `
  };

  window.getIcon = function getIcon(name, className = "") {
    const body = PATHS[name] || "";
    return `<svg class="ui-icon ${className}" viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
  };
})();

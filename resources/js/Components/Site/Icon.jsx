// Ikon garis sederhana (24x24). Nama harus sama dengan key di app/Support/IconOptions.php
// dan key ikon media sosial di SocialLinkController.
const PATHS = {
    'badge-check': (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="M8.5 12.5l2.5 2.5 4.5-5" />
        </>
    ),
    wallet: (
        <>
            <path d="M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
            <path d="M3 7l2-3h12v3" />
            <circle cx="16.5" cy="13.5" r="1" />
        </>
    ),
    'map-pin': (
        <>
            <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
            <circle cx="12" cy="10" r="2.5" />
        </>
    ),
    headset: (
        <>
            <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
            <rect x="3" y="14" width="4" height="6" rx="1.5" />
            <rect x="17" y="14" width="4" height="6" rx="1.5" />
            <path d="M19 20a4 4 0 0 1-4 2h-2" />
        </>
    ),
    home: (
        <>
            <path d="M3 11l9-8 9 8" />
            <path d="M5 10v10h14V10" />
            <path d="M10 20v-6h4v6" />
        </>
    ),
    'building-2': (
        <>
            <rect x="5" y="3" width="10" height="18" rx="1" />
            <path d="M15 9h4v12h-4" />
            <path d="M9 7h2M9 11h2M9 15h2" />
        </>
    ),
    trees: (
        <>
            <path d="M12 3l5 8h-3l4 6H6l4-6H7l5-8z" />
            <path d="M12 17v4" />
        </>
    ),
    'shield-check': (
        <>
            <path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3z" />
            <path d="M9 12l2 2 4-4" />
        </>
    ),
    users: (
        <>
            <circle cx="9" cy="8" r="3.5" />
            <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
            <path d="M16 4.5a3.5 3.5 0 0 1 0 7" />
            <path d="M18 14.5a6.5 6.5 0 0 1 3.5 5.5" />
        </>
    ),
    star: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z" />,
    clock: (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
        </>
    ),
    'credit-card': (
        <>
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M3 10h18M7 15h3" />
        </>
    ),
    'messages-square': <path d="M4 5h16v11H9l-5 4V5z" />,
    'file-text': (
        <>
            <path d="M6 3h8l4 4v14H6V3z" />
            <path d="M14 3v4h4M9 12h6M9 16h6" />
        </>
    ),
    landmark: (
        <>
            <path d="M3 9l9-5 9 5H3z" />
            <path d="M5 9v9M9.5 9v9M14.5 9v9M19 9v9" />
            <path d="M3 21h18" />
        </>
    ),
    'key-round': (
        <>
            <circle cx="8" cy="15" r="4" />
            <path d="M11 12l9-9" />
            <path d="M16 7l3 3" />
        </>
    ),
    instagram: (
        <>
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="0.8" />
        </>
    ),
    facebook: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />,
    youtube: (
        <>
            <rect x="2.5" y="6" width="19" height="12" rx="3.5" />
            <path d="M10.5 9.5l4 2.5-4 2.5v-5z" />
        </>
    ),
    'music-2': (
        <>
            <circle cx="8" cy="18" r="3" />
            <path d="M11 18V4l9 3" />
        </>
    ),
    linkedin: (
        <>
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <path d="M8 10v7M8 7v.01M12 17v-7M12 13a3 3 0 0 1 6 0v4" />
        </>
    ),
    twitter: <path d="M4 4l16 16M20 4L4 20" />,
    'arrow-right': <path d="M5 12h14M13 6l6 6-6 6" />,
    bed: (
        <>
            <path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5" />
            <circle cx="7" cy="11" r="1.5" />
        </>
    ),
    bath: (
        <>
            <path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3z" />
            <path d="M6 12V6a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2" />
        </>
    ),
    tag: (
        <>
            <path d="M3 12V4h8l10 10-8 8L3 12z" />
            <circle cx="7.5" cy="8.5" r="1" />
        </>
    ),
    calendar: (
        <>
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M3 10h18M8 3v4M16 3v4" />
        </>
    ),
    'message-circle': <path d="M4 20l1.5-4.5A8.5 8.5 0 1 1 9 19L4 20z" />,
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    x: <path d="M6 6l12 12M18 6L6 18" />,
    mail: (
        <>
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M3 7l9 6 9-6" />
        </>
    ),
    phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
    eye: (
        <>
            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z" />
            <circle cx="12" cy="12" r="3" />
        </>
    ),
    target: (
        <>
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="5" />
            <circle cx="12" cy="12" r="1" />
        </>
    ),
    'chevron-down': <path d="M6 9l6 6 6-6" />,
};

export default function Icon({ name, className = 'h-5 w-5', strokeWidth = 1.8 }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden="true"
        >
            {PATHS[name] ?? PATHS.star}
        </svg>
    );
}

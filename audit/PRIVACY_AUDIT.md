# Kariyol — Privacy Audit Summary

This brief audit is superseded by the detailed [privacy, cookie, and tracking audit](PRIVACY_COOKIE_AUDIT.md). In particular, `next-themes` uses browser `localStorage` for the theme preference; the app also stores CVs and settings in IndexedDB. AI requests can send consented CV content to Google Gemini through Kariyol's server-side API, and AI rate limiting temporarily uses the request IP in server memory.

The detailed report covers storage, network flows, legal considerations, user-facing disclosures, validation, and remaining risks. This is a technical review, not legal advice.

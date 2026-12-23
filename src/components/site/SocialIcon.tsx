import type { socials } from "@/data/socials";

type SocialId = (typeof socials)[number]["id"];

export function SocialIcon({ id }: { id: SocialId }) {
  switch (id) {
    case "github":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
          <path
            fill="currentColor"
            d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.05 10.05 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"
          />
        </svg>
      );
    case "twitch":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
          <path
            fill="currentColor"
            d="M4.3 2 2.5 5.7v14.1h4.6V22l3.2-2.2h3.7L21.5 13V2H4.3Zm15.3 10.1-2.8 2.8h-3.7l-2.8 2.3v-2.3H6.6V3.9h13v8.2ZM15.2 7.1h1.8v5.1h-1.8V7.1Zm-4.6 0h1.8v5.1h-1.8V7.1Z"
          />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
          <path
            fill="currentColor"
            d="M8.2 2h7.6A6.2 6.2 0 0 1 22 8.2v7.6A6.2 6.2 0 0 1 15.8 22H8.2A6.2 6.2 0 0 1 2 15.8V8.2A6.2 6.2 0 0 1 8.2 2Zm0 1.8A4.4 4.4 0 0 0 3.8 8.2v7.6a4.4 4.4 0 0 0 4.4 4.4h7.6a4.4 4.4 0 0 0 4.4-4.4V8.2a4.4 4.4 0 0 0-4.4-4.4H8.2Zm8.35 1.35a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3ZM12 7.1A4.9 4.9 0 1 1 7.1 12 4.9 4.9 0 0 1 12 7.1Zm0 1.8A3.1 3.1 0 1 0 15.1 12 3.1 3.1 0 0 0 12 8.9Z"
          />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
          <path
            fill="currentColor"
            d="M14.2 2h2.5c.2 1.7 1.2 3.2 2.7 4.1 1 .6 2.1.9 3.3.9v2.6a8.3 8.3 0 0 1-4.5-1.4v6.7A6.9 6.9 0 1 1 9.4 8.1v2.7a4.2 4.2 0 1 0 2.9 4V2Z"
          />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
          <path
            fill="currentColor"
            d="M14.7 10.4 22.1 2h-1.8l-6.4 7.3L8.8 2H2.5l7.8 11.1L2.5 22h1.8l6.8-7.7L15.2 22h6.3l-6.8-11.6Zm-2.4 2.7-.8-1.1L5.2 3.3h2.7l5.1 7.2.8 1.1 6.6 9.3h-2.7l-5.4-7.8Z"
          />
        </svg>
      );
    default: {
      const exhaustive: never = id;
      return exhaustive;
    }
  }
}

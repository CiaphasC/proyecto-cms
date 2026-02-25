import type { IconProps } from '../types';

export const Icons = {
  Nextjs: ({ size = 24, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm-2.433-12.724l5.353 7.514A8.067 8.067 0 0018.667 12c0-3.682-2.985-6.667-6.667-6.667-3.682 0-6.667 2.985-6.667 6.667 0 1.018.228 1.984.636 2.85l4.6-6.126z"
      />
    </svg>
  ),
  Vercel: ({ size = 24, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 3l10 17H2L12 3z" />
    </svg>
  ),
  Nodejs: ({ size = 24, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2.5L3.5 7.4v9.2L12 21.5l8.5-4.9V7.4L12 2.5zm0 1.9l6.8 3.9v7.4L12 19.6l-6.8-3.9V8.3L12 4.4zm-1.8 11.1c-.6 0-1.1-.2-1.5-.5V13c.4.3.9.5 1.5.5.5 0 .8-.2.8-.6 0-.3-.2-.5-.8-.7-1.1-.4-1.7-.8-1.7-1.6 0-.9.8-1.5 1.9-1.5.6 0 1.1.2 1.5.4v1.8c-.4-.2-.8-.4-1.3-.4-.5 0-.7.2-.7.5 0 .3.3.4.8.6 1.1.4 1.7.9 1.7 1.7 0 1-.8 1.6-2.2 1.6zm4.9.1c-1.2 0-2.1-.8-2.1-2.4v-4h1.5v3.8c0 .8.5 1.2 1.2 1.2s1.2-.4 1.2-1.2v-3.8h1.5v6.2h-1.4v-1c-.4.8-1 1.2-1.9 1.2z" />
    </svg>
  ),
  NestJS: ({ size = 24, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M11.996 22.868c-.012 0-.024 0-.035-.002a.855.855 0 01-.225-.054l-9.066-3.238a.86.86 0 01-.568-.823V7.27a.861.861 0 01.425-.747L11.593 1.25a.86.86 0 01.863-.021l9.066 5.253a.86.86 0 01.425.747v11.482a.86.86 0 01-.568.823l-9.066 3.238a.858.858 0 01-.317.096zM4.148 10.373l7.632 2.724a.86.86 0 00.58 0l7.63-2.724V8.406L12.062 5.59 4.148 8.406v1.967zm7.63 4.296l-7.63-2.724v5.405l7.63 2.726v-5.407zm1.16 5.407l7.63-2.726v-5.405l-7.63 2.724v5.407z" />
    </svg>
  ),
  TiDB: ({ size = 24, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2c-4.97 0-9 1.79-9 4s4.03 4 9 4 9-1.79 9-4-4.03-4-9-4Zm0 6.5c-3.8 0-7.1-1.12-8-2.61.9-1.49 4.2-2.61 8-2.61s7.1 1.12 8 2.61c-.9 1.49-4.2 2.61-8 2.61ZM3 9.47v2.53c0 2.21 4.03 4 9 4s9-1.79 9-4V9.47c-1.87 1.64-5.11 2.53-9 2.53S4.87 11.11 3 9.47ZM3 14.47v2.53c0 2.21 4.03 4 9 4s9-1.79 9-4v-2.53c-1.87 1.64-5.11 2.53-9 2.53s-6.13-.89-8-2.53Z" />
    </svg>
  ),
  Cloudflare: ({ size = 24, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M19.46 9.4c-1-3.61-4.22-6.24-8.03-6.24-3.32 0-6.19 1.94-7.46 4.8A5.996 5.996 0 000 13.91c0 3.31 2.69 6 6 6h12.5c3.04 0 5.5-2.46 5.5-5.5 0-2.85-2.18-5.2-4.97-5.46a7.99 7.99 0 00-.57-.05V9.4z" />
    </svg>
  ),
  Docker: ({ size = 24, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.186v1.887c0 .102.083.185.185.185m-2.812 0h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.186v1.887c0 .102.082.185.185.185m0-2.816h2.118a.186.186 0 00.186-.186V6.19a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.886c0 .102.082.186.185.186m-2.812 2.816h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186H8.359a.185.185 0 00-.185.186v1.887c0 .102.082.185.185.185m0-2.816h2.118a.186.186 0 00.186-.186V6.19a.186.186 0 00-.186-.185H8.359a.185.185 0 00-.185.185v1.886c0 .102.082.186.185.186m0-2.816h2.118a.186.186 0 00.186-.186v-1.886a.186.186 0 00-.186-.186H8.359a.185.185 0 00-.185.186v1.886c0 .102.082.186.185.186m-2.812 5.632h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186H5.547a.185.185 0 00-.185.186v1.887c0 .102.082.185.185.185m-2.812 0h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186H2.735a.185.185 0 00-.185.186v1.887c0 .102.082.185.185.185m20.252-1.745c-.096-.134-.236-.216-.402-.216h-3.411v3.315c0 1.258-.89 2.766-2.288 3.51-1.398.745-3.336.936-5.594.496-2.257-.44-4.093-1.636-4.996-3.23-.903-1.595-1.127-3.456-.546-4.996l-1.077-.28c-.808 2.091-.39 4.607.95 6.726 1.34 2.118 3.805 3.655 6.764 4.09 2.96.435 5.867-.091 7.822-1.385 1.956-1.293 3.036-3.425 3.036-5.52v-2.31l.035-.008c.174-.038.309-.142.368-.284.059-.143.03-.306-.078-.423l-.584-.789z" />
    </svg>
  ),
  Postgres: ({ size = 24, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm1.758-15.549H8.444v9.646h2.15V13.56h3.164c2.197 0 3.83-1.34 3.83-3.555 0-2.203-1.633-3.554-3.83-3.554zm0 5.176h-3.164v-3.24h3.164c1.076 0 1.68.618 1.68 1.62 0 1.014-.604 1.62-1.68 1.62z" />
    </svg>
  ),
  Redis: ({ size = 24, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M15.42 16.735c-1.312 1.328-3.535 1.623-6.14.737-.367-.123-.66-.46-.74-.842l-.4-1.9c-.1-.475.148-.962.585-1.144 1.134-.472 2.502-.68 3.876-.566 2.053.17 3.528 1.168 3.865 2.122.1.28.004.595-.197.802-.27.276-.554.54-.849.791zm-7.66-3.84c-1.07-.366-1.748-.965-1.92-1.6-.1-.375.02-.77.302-1.025.295-.27.597-.52 8.35-7.14.39-.336.96-.285 1.302.115l1.623 1.895c.31.36.262.906-.11 1.205-6.55 5.25-7.39 5.86-7.88 5.92-.32.04-.64.01-.95-.08L6.87 10.98c-.3-.1-.5-.385-.54-.705L6.15 9.04c-.06-.412.16-.818.536-1.002.83-.41 1.89-.57 2.97-.45 2.21.25 3.83 1.5 3.87 3 .02.68-.3 1.35-1 1.86-.33.25-.83.21-1.12-.08-.28-.29-.31-.73-.08-1.05.28-.4.32-.73.1-.96-.45-.48-1.63-1-3.05-.85-1.06.1-1.7.4-1.8.63-.03.1.04.22.25.32l1.6.62c1.78.7 2.37 2.15 1.52 3.5-.7 1.12-2.34 1.76-4.25 1.76H7.76z" />
    </svg>
  ),
  Nginx: ({ size = 24, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12.003 1.5l10.5 6.062v12.124l-10.5 6.063-10.5-6.063V7.562l10.5-6.062zm-7.614 7.723v6.791l4.02-6.505h2.15v6.52H8.441v-6.52l-4.052 6.52zm8.01 6.52V8.95h2.11v6.793l-4.02 6.504h-2.15v-6.52h2.11v6.52z" />
    </svg>
  ),
  WordPress: ({ size = 24, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-.62 16.51c-.13-.17-.24-.34-.35-.53L7 11.23c-.34-.63-.53-1.35-.53-2.12 0-2.3 1.76-4.18 4.02-4.39v13.79zm1.24 0V4.71c2.27.21 4.03 2.09 4.03 4.39 0 .76-.19 1.48-.52 2.1l-4.04 6.78c-.11.19-.22.36-.35.53z" />
    </svg>
  ),
  Meta: ({ size = 24, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M22.43 11.23a8.87 8.87 0 0 0-4-3.79 7 7 0 0 0-6.19.4L11 8.59a4.87 4.87 0 0 1-2.92-1c-.55-.42-.87-1-.93-1.63a1.9 1.9 0 0 1 1-1.8 3.84 3.84 0 0 1 2.37-.48 4 4 0 0 1 2.74 1.34A6.87 6.87 0 0 0 18.52 7a8.91 8.91 0 0 0 4-3.79 7 7 0 0 0-1.8-8.86l.66-.5a8.86 8.86 0 0 1 2.5 11 11.2 11.2 0 0 1-8.24 5.92A10 10 0 0 1 4 19.34a8.88 8.88 0 0 1-1.89-6.38 8.8 8.8 0 0 1 3.51-6 8.71 8.71 0 0 1 6.5-1.57l-.37 1.13A7.54 7.54 0 0 0 6.64 7.62a7.66 7.66 0 0 0-3 5 7.66 7.66 0 0 0 1.63 5.51 8.88 8.88 0 0 0 10.39.81 10.15 10.15 0 0 0 6.77-7.71z" />
    </svg>
  ),
  GA4: ({ size = 24, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.25 4.5h-3a.75.75 0 0 0-.75.75v13.5c0 .414.336.75.75.75h3a.75.75 0 0 0 .75-.75V5.25a.75.75 0 0 0-.75-.75zm-6.75 4.5h-3a.75.75 0 0 0-.75.75v9c0 .414.336.75.75.75h3a.75.75 0 0 0 .75-.75v-9a.75.75 0 0 0-.75-.75zm-6.75 4.5h-3a.75.75 0 0 0-.75.75v4.5c0 .414.336.75.75.75h3a.75.75 0 0 0 .75-.75v-4.5a.75.75 0 0 0-.75-.75z" />
    </svg>
  ),
  Stripe: ({ size = 24, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M13.976 10.518c0-1.428-1.135-2.227-2.903-2.227-2.33 0-4.225.86-5.594 2.015l1.635 3.036c1.173-.913 2.613-1.391 3.865-1.391.803 0 1.258.204 1.258.629 0 .506-.52.705-1.611.989-2.955.776-5.362 1.554-5.362 4.417 0 2.502 1.838 4.043 4.606 4.043 2.213 0 3.992-.724 5.344-1.921l-1.341-3.238c-1.121.944-2.457 1.481-3.666 1.481-.88 0-1.378-.246-1.378-.68 0-.585.67-1.025 1.751-1.311 2.917-.762 5.397-1.571 5.397-4.444V10.52z" />
    </svg>
  ),
  Gateway: ({ size = 24, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2L2 7l10 5 10-5-10-5zm0 7.5l-5.5-2.75L12 4l5.5 2.75L12 9.5zm-8 1l-2 1 10 5 10-5-2-1-8 4-8-4zm0 4.5l-2 1 10 5 10-5-2-1-8 4-8-4z" />
    </svg>
  ),
  N8N: ({ size = 24, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M24 8.243v7.514c0 1.258-.672 2.413-1.782 3.013l-6.425 3.49a3.468 3.468 0 0 1-3.32-.016l-6.26-3.48A3.483 3.483 0 0 1 4.417 15.75V8.242c0-1.259.673-2.414 1.783-3.014l6.425-3.49a3.468 3.468 0 0 1 3.32.016l6.26 3.48c1.116.602 1.795 1.764 1.795 3.023V8.243zm-13.684.288L6.44 11.2a.584.584 0 0 0-.294.502v4.88c0 .245.132.47.348.583l4.312 2.25c.214.112.472.106.677-.015l3.876-2.268a.584.584 0 0 0 .294-.502v-4.88c0-.245-.132-.47-.348-.583l-4.312-2.25a.573.573 0 0 0-.677.015z" />
    </svg>
  ),
  Database: ({ size = 24, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2C7.581 2 4 4.015 4 6.5s3.581 4.5 8 4.5 8-2.015 8-4.5S16.419 2 12 2zM4 10.5v1c0 2.485 3.581 4.5 8 4.5s8-2.015 8-4.5v-1c0 2.485-3.581 4.5-8 4.5S4 12.985 4 10.5zm0 4.5v1c0 2.485 3.581 4.5 8 4.5s8-2.015 8-4.5v-1c0 2.485-3.581 4.5-8 4.5s-8-2.015-8-4.5z" />
    </svg>
  ),
  Map: ({ size = 18, className = '' }: IconProps) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
      <line x1="9" y1="3" x2="9" y2="18" />
      <line x1="15" y1="6" x2="15" y2="21" />
    </svg>
  ),
  List: ({ size = 18, className = '' }: IconProps) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="8" y1="6" x2="21" y2="6" />
      <line x1="8" y1="12" x2="21" y2="12" />
      <line x1="8" y1="18" x2="21" y2="18" />
      <line x1="3" y1="6" x2="3.01" y2="6" />
      <line x1="3" y1="12" x2="3.01" y2="12" />
      <line x1="3" y1="18" x2="3.01" y2="18" />
    </svg>
  ),
  Zap: ({ size = 18, className = '' }: IconProps) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  Code: ({ size = 18, className = '' }: IconProps) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  Calendar: ({ size = 18, className = '' }: IconProps) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  ),
  Search: ({ size = 18, className = '' }: IconProps) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
};

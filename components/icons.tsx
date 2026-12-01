import type { ReactNode } from "react";

const paths = {
  home: (
    <>
      <path d="m3 10 9-7 9 7v10H3Z" />
      <path d="M9 20v-7h6v7" />
    </>
  ),
  steps: (
    <>
      <circle cx="5" cy="6" r="2" />
      <circle cx="19" cy="18" r="2" />
      <path d="M7 6h8a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h8" />
    </>
  ),
  case: (
    <>
      <rect x="2" y="7" width="20" height="14" rx="3" />
      <path d="M8 7V4h8v3M2 12q10 6 20 0" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <ellipse cx="12" cy="12" rx="3.8" ry="8.5" />
      <path d="M3.5 12h17" />
    </>
  ),
  down: <path d="m7 10 5 5 5-5" />,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  diagonal: <path d="M6 18 18 6M7 6h11v11" />,
  up: <path d="M12 20V4m-6 6 6-6 6 6" />,
  moon: (
    <path d="M20.2 14.5a8.5 8.5 0 0 1-10.7-10.7A8.6 8.6 0 1 0 20.2 14.5Z" />
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
    </>
  ),
  monitor: (
    <>
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M8 21h8m-4-4v4" />
    </>
  ),
  web: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="3" />
      <path d="M2 9h20m-13 4-2 2 2 2m5-4 2 2-2 2" />
    </>
  ),
  mobile: (
    <>
      <rect x="6" y="2" width="12" height="20" rx="3" />
      <path d="M10 5h4m-3 14h2" />
    </>
  ),
  data: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0" />
    </>
  ),
  quality: (
    <>
      <path d="m12 2 8 3v7c0 5-4 8-8 10-4-2-8-5-8-10V5Z" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),
  plus: <path d="M5 12h14M12 5v14" />,
  minus: <path d="M5 12h14" />,
} satisfies Record<string, ReactNode>;

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

export function Mark() {
  return (
    <svg
      className="size-9 shrink-0 motion-safe:transition-transform motion-safe:duration-(--motion-brand) motion-safe:group-hover:-translate-y-0.5 phone:size-[30px]"
      aria-hidden="true"
      viewBox="0 0 36 36"
      fill="none"
    >
      <path d="m4 19 14 8 14-8v6l-14 8-14-8Z" className="fill-mark-base" />
      <path d="m4 11 14 8 14-8v6l-14 8-14-8Z" className="fill-mark-middle" />
      <path d="m4 9 14-8 14 8-14 8Z" className="fill-mark-top" />
    </svg>
  );
}

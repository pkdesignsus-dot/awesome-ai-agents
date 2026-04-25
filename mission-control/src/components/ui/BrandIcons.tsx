import type { SVGProps } from "react";

const I = (props: SVGProps<SVGSVGElement>, path: React.ReactNode) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {path}
  </svg>
);

export const GithubIcon = (props: SVGProps<SVGSVGElement>) =>
  I(
    props,
    <>
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3" />
      <path d="M15 22v-4a3.4 3.4 0 0 0-1-2.6c3 0 6-1.7 6-6.2A4.7 4.7 0 0 0 19 5.5a4.4 4.4 0 0 0-.1-3.3s-1-.3-3.3 1.2a11 11 0 0 0-6 0C7.3 1.9 6.3 2.2 6.3 2.2A4.4 4.4 0 0 0 6.2 5.5 4.7 4.7 0 0 0 5 8.6c0 4.5 3 6.2 6 6.2A3.5 3.5 0 0 0 10 17.8V22" />
    </>,
  );

export const LinearIcon = (props: SVGProps<SVGSVGElement>) =>
  I(
    props,
    <>
      <path d="M3 14L10 21" />
      <path d="M3 9L15 21" />
      <path d="M5 5L19 19" />
      <path d="M9 3L21 15" />
      <path d="M14 3L21 10" />
    </>,
  );

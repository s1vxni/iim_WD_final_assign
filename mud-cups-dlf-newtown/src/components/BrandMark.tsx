interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = "" }: BrandMarkProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Minimalist Mud Cup ceramic silhouette */}
        <path
          d="M5.5 9.5H19.5V16C19.5 19.866 16.366 23 12.5 23C8.63401 23 5.5 19.866 5.5 16V9.5Z"
          stroke="#C89B6E"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M19.5 11.5H21.25C22.7688 11.5 24 12.7312 24 14.25C24 15.7688 22.7688 17 21.25 17H19.5"
          stroke="#C89B6E"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M9.5 5.75C9.5 4.75 10.25 4 10.25 3"
          stroke="#E2B887"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M13 5.75C13 4.75 13.75 4 13.75 3"
          stroke="#E2B887"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M16.5 5.75C16.5 4.75 17.25 4 17.25 3"
          stroke="#E2B887"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-display text-xl font-semibold tracking-tight text-[#F5EFE6]">
        Mud Cups
      </span>
    </span>
  );
}

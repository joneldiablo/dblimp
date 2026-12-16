import React from "react";

export const BW_COLORS = [
  { id: "primary", label: "Primary" },
  { id: "accent", label: "Accent" },
  { id: "secondary", label: "Secondary" },
  { id: "success", label: "Success" },
  { id: "info", label: "Info" },
  { id: "warning", label: "Warning" },
  { id: "danger", label: "Danger" },
  { id: "inverse", label: "Inverse" },
] as const;

export function GallerySection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="bw-section"
      data-testid={`bw-section-${id}`}
    >
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export function Demo({
  children,
  className = "",
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`bw-demo ${className}`.trim()} {...rest}>
      {children}
    </div>
  );
}

const ICON_PATHS: Record<string, React.ReactNode> = {
  search: (
    <>
      <circle cx="7" cy="7" r="4.5" />
      <path d="m10.5 10.5 4 4" />
    </>
  ),
  mail: (
    <>
      <rect x="1.5" y="3" width="13" height="10" rx="1.5" />
      <path d="m2 4.5 6 4 6-4" />
    </>
  ),
  person: (
    <>
      <circle cx="8" cy="5" r="2.5" />
      <path d="M3 14c.6-2.5 2.5-4 5-4s4.4 1.5 5 4" />
    </>
  ),
  calendar: (
    <>
      <rect x="2" y="3" width="12" height="10.5" rx="2" />
      <path d="M5 1.5v3M11 1.5v3M2 6.5h12" />
    </>
  ),
  close: <path d="m4 4 8 8M12 4l-8 8" />,
  chevron: <path d="m2 5 6 6 6-6" />,
};

export function GalleryIcon({
  name,
  size = 16,
  className = "",
}: {
  name: keyof typeof ICON_PATHS;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {ICON_PATHS[name]}
    </svg>
  );
}

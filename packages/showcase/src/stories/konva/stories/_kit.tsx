import type { ReactNode } from "react";

export interface KonvaStoryFrameProps {
  testId: string;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function KonvaStoryFrame({
  testId,
  title,
  description,
  children,
  footer,
}: KonvaStoryFrameProps) {
  return (
    <div data-testid={testId} className="p-3">
      <h5 className="mb-1">{title}</h5>
      {description ? (
        <p className="small text-muted mb-2">{description}</p>
      ) : null}
      <div
        className="border rounded p-2"
        style={{ display: "inline-block", maxWidth: "100%", overflow: "auto" }}
      >
        {children}
      </div>
      {footer ? <div className="mt-2">{footer}</div> : null}
    </div>
  );
}

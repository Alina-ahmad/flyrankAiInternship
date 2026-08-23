import { useState } from "react";

interface DisclosureProps {
  summary: string;
  children: React.ReactNode;
}

export function Disclosure({ summary, children }: DisclosureProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const contentId = "disclosure-content";

  return (
    <div>
      <button
        aria-expanded={isExpanded}
        aria-controls={contentId}
        onClick={() => setIsExpanded((prev) => !prev)}
        style={{ display: "flex", alignItems: "center", gap: 6 }}
      >
        <span style={{ transform: isExpanded ? "rotate(90deg)" : "rotate(0deg)" }}>
          ▶
        </span>
        {summary}
      </button>

      <div id={contentId} hidden={!isExpanded}>
        {children}
      </div>
    </div>
  );
}

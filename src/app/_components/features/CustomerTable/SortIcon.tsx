import { IconChevronDown, IconChevronUp, IconSelector } from "@tabler/icons-react";

type SortIconProps = {
  direction: "asc" | "desc" | null;
};

export function SortIcon({ direction }: SortIconProps) {
  const iconProps = { size: 14, stroke: 2, "aria-hidden": true, style: { flexShrink: 0 } } as const;

  if (direction === "asc") return <IconChevronUp {...iconProps} />;
  if (direction === "desc") return <IconChevronDown {...iconProps} />;
  return <IconSelector {...iconProps} style={{ flexShrink: 0, opacity: 0.45 }} />;
}

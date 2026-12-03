import type { StaffMember } from "@/server/customers/get-customers";
import { Badge, Group, Text, VisuallyHidden } from "@mantine/core";
import { EmptyValue } from "../../common/EmptyValue";

const VISIBLE_STAFF = 2;

export function StaffList({ staff }: { staff: StaffMember[] }) {
  if (staff.length === 0) return <EmptyValue>None</EmptyValue>;

  const visible = staff.slice(0, VISIBLE_STAFF);
  const hiddenCount = staff.length - visible.length;

  return (
    <Group gap={6} wrap="nowrap" title={staff.map((member) => member.name).join(", ")} style={{ width: "max-content" }}>
      {visible.map((member) => (
        <Badge
          key={member.id}
          variant="default"
          radius="sm"
          tt="none"
          fw={500}
          style={{ flexShrink: 0, overflow: "visible" }}
        >
          {member.name}
        </Badge>
      ))}
      {hiddenCount > 0 && (
        <>
          <Text span size="xs" c="dimmed" aria-hidden="true" style={{ whiteSpace: "nowrap" }}>
            +{hiddenCount} more
          </Text>
          <VisuallyHidden>
            {`and ${staff
              .slice(VISIBLE_STAFF)
              .map((member) => member.name)
              .join(", ")}`}
          </VisuallyHidden>
        </>
      )}
    </Group>
  );
}

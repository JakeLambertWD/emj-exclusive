import { Group, NativeSelect, Paper } from "@mantine/core";
import { Suspense } from "react";
import { CustomerFilters } from "./CustomerFilters";

export function CustomerFiltersContainer() {
  return (
    <Paper withBorder radius="md" p="md" component="section" aria-label="Filters">
      <Suspense
        fallback={
          <Group align="flex-end" gap="md">
            <NativeSelect label="Product category" data={["All categories"]} w={220} disabled />
            <NativeSelect label="Staff member" data={["All staff"]} w={220} disabled />
          </Group>
        }
      >
        <CustomerFilters />
      </Suspense>
    </Paper>
  );
}

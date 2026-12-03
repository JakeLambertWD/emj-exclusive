import type { SearchParams } from "@/utils/pagination";
import { Group, Text, Title } from "@mantine/core";
import { Suspense } from "react";
import { StatCards } from "./StatCards";
import { StatCardsSkeleton } from "./StatCardsSkeleton";

export function StatCardsContainer({ searchParams }: { searchParams: Promise<SearchParams> }) {
  return (
    <section aria-labelledby="summary-heading">
      <Group justify="space-between" align="baseline" mb="sm" gap="xs">
        <Title order={2} size="h4" id="summary-heading">
          Summary
        </Title>
        <Text size="sm" c="dimmed">
          All matching customers, full completed deal history
        </Text>
      </Group>

      <Suspense fallback={<StatCardsSkeleton />}>
        <StatCards searchParams={searchParams} />
      </Suspense>
    </section>
  );
}

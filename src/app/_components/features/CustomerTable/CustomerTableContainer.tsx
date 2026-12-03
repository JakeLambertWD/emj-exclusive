import type { SearchParams } from "@/utils/pagination";
import { Title } from "@mantine/core";
import { Suspense } from "react";
import { CustomerTable } from "./CustomerTable";
import { CustomerTableSkeleton } from "./CustomerTableSkeleton";

export function CustomerTableContainer({ searchParams }: { searchParams: Promise<SearchParams> }) {
  return (
    <section aria-labelledby="table-heading">
      <Title order={2} size="h4" id="table-heading" mb="sm">
        Customer table
      </Title>

      <Suspense fallback={<CustomerTableSkeleton />}>
        <CustomerTable searchParams={searchParams} />
      </Suspense>
    </section>
  );
}

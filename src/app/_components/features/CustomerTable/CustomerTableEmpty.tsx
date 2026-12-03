import { Paper, Stack, Text, ThemeIcon, Title } from "@mantine/core";
import { IconDatabaseOff, IconFilterOff } from "@tabler/icons-react";
import { ClearFiltersButton } from "./ClearFiltersButton";

type CustomerTableEmptyProps = {
  hasFilters: boolean;
};

export function CustomerTableEmpty({ hasFilters }: CustomerTableEmptyProps) {
  return (
    <Paper withBorder radius="md" p="xl">
      <Stack align="center" gap="sm" ta="center" role="status">
        <ThemeIcon variant="light" color="gray" size={48} radius="xl">
          {hasFilters ? <IconFilterOff size={24} aria-hidden /> : <IconDatabaseOff size={24} aria-hidden />}
        </ThemeIcon>
        <Title order={3} size="h5">
          {hasFilters ? "No customers match these filters" : "No customers yet"}
        </Title>
        <Text size="sm" c="dimmed" maw={420}>
          {hasFilters
            ? "No customer has a completed deal that matches everything selected. Try a different category or staff member, or clear them to see everyone."
            : "There are no customer records in the database. Check that the assessment data has loaded."}
        </Text>
        {hasFilters && <ClearFiltersButton />}
      </Stack>
    </Paper>
  );
}

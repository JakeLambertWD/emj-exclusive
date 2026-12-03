"use client";

import { Button, Container, Paper, Stack, Text, ThemeIcon, Title } from "@mantine/core";
import { IconAlertTriangle } from "@tabler/icons-react";
import { useEffect } from "react";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  const digest = (error as { digest?: string } | null)?.digest;

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container size="sm" py="xl">
      <Paper withBorder radius="md" p="xl">
        <Stack align="center" gap="sm" ta="center" role="alert">
          <ThemeIcon variant="light" color="red" size={48} radius="xl">
            <IconAlertTriangle size={24} aria-hidden />
          </ThemeIcon>
          <Title order={2} size="h4">
            We couldn&apos;t load customers
          </Title>
          <Text size="sm" c="dimmed" maw={420}>
            Something went wrong while fetching the data. Please try again in a moment.
          </Text>
          <Button onClick={() => retry()}>Try again</Button>
          {digest && (
            <Text size="xs" c="dimmed">
              Reference: {digest}
            </Text>
          )}
        </Stack>
      </Paper>
    </Container>
  );
}

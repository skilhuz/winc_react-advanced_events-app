import { HStack, Badge } from "@chakra-ui/react";
import { useEvents } from "../hooks/useEvents";

// Receives event's categoryIds + shows the real category NAMES (from context)
export const CategoryTags = ({ categoryIds }) => {
  const { categories } = useEvents();

  const names = (categoryIds ?? [])
    .map((id) => categories.find((category) => category.id === id)?.name)
    .filter(Boolean);

  return (
    <HStack gap={2} wrap="wrap" marginX={-1.5}>
      {names.map((name) => (
        <Badge
          key={name}
          borderWidth={1.5}
          borderColor="colorPalette.400"
          borderRadius={16}
          textTransform="capitalize"
          padding={1.5}
          marginTop={1.5}
        >
          {name}
        </Badge>
      ))}
    </HStack>
  );
};

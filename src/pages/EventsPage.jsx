import { useState } from "react";
import {
  Box,
  Alert,
  Checkbox,
  Heading,
  Input,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import { EventCard } from "../components/EventCard";
import { EventCardSkeleton } from "../components/EventCardSkeleton";
import { useEvents } from "../hooks/useEvents";
import { ColorModeButton } from "../components/ui/color-mode";

export const EventsPage = () => {
  const { events, categories, loading, error } = useEvents();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategoryIds, setSelectedCategoryIds] = useState([]);

  const toggleCategory = (categoryId, checked) => {
    setSelectedCategoryIds((previous) =>
      checked
        ? [...previous, categoryId]
        : previous.filter((id) => id !== categoryId),
    );
  };

  //Sets up color theme system for event cards
  const cardPalettes = ["purple", "pink", "green", "orange", "blue"];

  const visibleEvents = events.filter((event) => {
    const matchesSearch = (event.title ?? "")
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase());

    const matchesCategory =
      selectedCategoryIds.length === 0 ||
      (event.categoryIds ?? []).some((id) => selectedCategoryIds.includes(id));

    return matchesSearch && matchesCategory;
  });

  if (error) {
    return (
      <Alert.Root status="error">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>Could not load events</Alert.Title>
          <Alert.Description>
            Are you running JSON server on port 3000?
          </Alert.Description>
        </Alert.Content>
      </Alert.Root>
    );
  }

  return (
    <Stack
      minHeight="100vh"
      background="bg"
      color="fg"
      gap={8}
      borderRadius={32}
      paddingX={{ base: 4, md: 8 }}
      paddingY={{ base: 6, md: 10 }}
    >
      <Box maxWidth="1200px" width="100%" mx="auto">
        <Stack gap={6}>
          <Stack
            direction={{ base: "column", md: "row" }}
            justify="space-between"
            align="center"
          >
            <Box>
              <Heading fontFamily="heading" fontWeight="700" size="2xl">
                Upcoming events
              </Heading>
              <Text fontFamily="body" color="fg.muted" mt={2}>
                Discover events and connect with the community.
              </Text>
            </Box>
            <ColorModeButton aria-label="Switch between light and dark mode" />
          </Stack>

          <SimpleGrid columns={{ base: 1, md: 2 }} gap={6} alignItems="start">
            <Input
              type="search"
              placeholder="Search events..."
              background="bg.panel"
              maxWidth={{ base: "100%", md: "580px" }}
              borderColor="border"
              _focusVisible={{
                borderColor: "purple.500",
                boxShadow: "0 0 0 1px var(--chakra-colors-purple-500)",
              }}
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
            <Box
              background="bg.panel"
              borderWidth="1px"
              borderColor="border"
              borderRadius="xl"
              padding={4}
            >
              <Text fontWeight="medium" marginBottom={3}>
                Categories:
              </Text>
              <Stack>
                {categories.map((category) => (
                  <Checkbox.Root
                    key={category.id}
                    checked={selectedCategoryIds.includes(category.id)}
                    onCheckedChange={(details) =>
                      toggleCategory(category.id, details.checked)
                    }
                  >
                    <Checkbox.HiddenInput />
                    <Checkbox.Control />
                    <Checkbox.Label textTransform="capitalize">
                      {category.name}
                    </Checkbox.Label>
                  </Checkbox.Root>
                ))}
              </Stack>
            </Box>
          </SimpleGrid>

          {loading ? (
            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={6}>
              {[1, 2, 3, 4, 5, 6].map((number) => (
                <EventCardSkeleton key={number} />
              ))}
            </SimpleGrid>
          ) : visibleEvents.length === 0 ? (
            <Text>No events found.</Text>
          ) : (
            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={6}>
              {visibleEvents.map((event, index) => (
                <EventCard
                  key={event.id}
                  event={event}
                  //Each new card automatically shuffles through the color list from cardPalettes and picks from remaining colors
                  // So if card is added or deleted, the remaining cards have their colors shuffled again to follow where list is currently.
                  // No need to manually adjust color per card was the idea.
                  palette={cardPalettes[index % cardPalettes.length]}
                />
              ))}
            </SimpleGrid>
          )}
        </Stack>
      </Box>
    </Stack>
  );
};

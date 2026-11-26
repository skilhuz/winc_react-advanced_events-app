import {
  HStack,
  Heading,
  Stack,
  Text,
  Image,
  Box,
  SimpleGrid,
} from "@chakra-ui/react";
import { ColorModeButton } from "../components/ui/color-mode";
import danceLessons from "../assets/dance-lessons.jpg";
import holidayParty from "../assets/holiday-party.jpg";
import neighborhoodMarket from "../assets/neighborhood-market.jpg";

export const AboutPage = () => {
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
      <HStack>
        <Heading as="h1" size="2xl" marginX="auto">
          About Winc Events
        </Heading>
        <ColorModeButton aria-label="Switch between light and dark mode" />
      </HStack>
      <Stack>
        <Box marginBottom={4}>
          <Text paddingBottom={4}>
            Humans thrive on connection. So Winc Events was made to help you
            seek or create upcoming events to build stronger networks with your
            local community. Search and filter events by category or add your
            own events to the list.
          </Text>
          <Heading as="h2" paddingBlock={4}>
            💻 Developer? See what Winc Events is built on
          </Heading>
          <Text paddingBottom={4}>
            Winc Events was built with React, React Router, React Hook Form,
            Chakra UI, and talks to a JSON server back-end.
          </Text>
          <Text>To run Winc Events, use local host server port 3000 👍</Text>
        </Box>
        <SimpleGrid columns={{ base: 1, md: 3 }} gap={6}>
          <Image
            src={danceLessons}
            alt="Group of random people step-dancing"
            width="100%"
            height="250px"
            objectFit="cover"
            borderRadius="xl"
          />
          <Image
            src={holidayParty}
            alt="Small holiday party at table"
            width="100%"
            height="250px"
            objectFit="cover"
            borderRadius="xl"
          />
          <Image
            src={neighborhoodMarket}
            alt="Neighborhood market with various covered stalls"
            width="100%"
            height="250px"
            objectFit="cover"
            borderRadius="xl"
          />
        </SimpleGrid>
      </Stack>
    </Stack>
  );
};

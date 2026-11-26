import { Link as RouterLink } from "react-router-dom";
import { Link, Card, Image, Text } from "@chakra-ui/react";
import { CategoryTags } from "./CategoryTags";
import { formatDateTime } from "../utils/dateTime";

//Card is router link
export const EventCard = ({ event, palette = "purple" }) => {
  return (
    <Link
      asChild
      display="block"
      height="100%"
      _hover={{ textDecoration: "none" }}
    >
      <RouterLink to={`/event/${event.id}`}>
        <Card.Root
          height="100%"
          overflow="hidden"
          colorPalette={palette}
          background="colorPalette.subtle"
          color="colorPalette.fg"
          borderWidth="1px"
          borderRadius={16}
          borderColor="colorPalette.muted"
          transition="transform 0.2s, box-shadow 0.2s"
          _hover={{
            shadow: "lg",
            transform: "translateY(-4px)",
          }}
        >
          <Image
            src={event.image}
            alt={event.title}
            height="180px"
            objectFit="cover"
          />
          <Card.Body gap={3}>
            <Card.Title fontFamily="heading" fontWeight="700" fontSize="xl">
              {event.title}
            </Card.Title>
            <Card.Description>{event.description}</Card.Description>
            <Text
              fontFamily="body"
              fontSize="sm"
              fontWeight="600"
              color="fg.muted"
              marginBottom={-2}
            >
              Starts: {formatDateTime(event.startTime)}
            </Text>
            <Text
              fontFamily="body"
              fontSize="sm"
              fontWeight="600"
              color="fg.muted"
            >
              Ends: {formatDateTime(event.endTime)}
            </Text>
            <CategoryTags categoryIds={event.categoryIds} />
          </Card.Body>
        </Card.Root>
      </RouterLink>
    </Link>
  );
};

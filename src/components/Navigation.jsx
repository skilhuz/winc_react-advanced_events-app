import { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { useEvents } from "../hooks/useEvents";
import { EventForm } from "./EventForm";
import { Modal } from "./Modal";
import { Box, Container, Flex, Heading, Link, Button } from "@chakra-ui/react";

export const Navigation = () => {
  const { addEvent } = useEvents();
  const [addModalOpen, setAddModalOpen] = useState(false);

  const handleAddEvent = async (eventData) => {
    const newEvent = await addEvent(eventData);

    // Close modal only when server accepts new event
    if (newEvent) {
      setAddModalOpen(false);
    }
  };

  return (
    <Box as="header" background="bg" borderBottomWidth="1px" shadow="xs">
      <Container maxWidth="6xl" marginBottom={2}>
        <Flex
          as="nav"
          aria-label="Main navigation"
          align="center"
          gap={{ base: 2, md: 6 }}
          paddingY={3}
          wrap="wrap"
        >
          <Box marginY={2}>
            <Heading
              fontFamily="heading"
              fontWeight="800"
              size="3xl"
              letterSpacing={-1.5}
              mr={{ base: 2, md: 4 }}
            >
              🗓️ Winc Events App
            </Heading>
          </Box>

          <Box gap={4} paddingTop={2} wrap="wrap">
            <Link asChild fontWeight="medium" marginX={2} align="center">
              <RouterLink to="/">Events</RouterLink>
            </Link>
            <Link asChild fontWeight="medium">
              <RouterLink to="/about">About</RouterLink>
            </Link>
          </Box>

          <Button
            ml="auto"
            colorPalette="purple"
            onClick={() => setAddModalOpen(true)}
          >
            Add Event
          </Button>
        </Flex>
      </Container>
      <Modal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        title="Add a new event"
      >
        <EventForm
          onSubmit={handleAddEvent}
          onCancel={() => setAddModalOpen(false)}
          submitLabel="Add event"
        />
      </Modal>
    </Box>
  );
};

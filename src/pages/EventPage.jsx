import { useState } from "react";
import { Link as RouterLink, useNavigate, useParams } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Heading,
  HStack,
  Image,
  Link,
  Skeleton,
  SkeletonText,
  Stack,
  Text,
} from "@chakra-ui/react";
import { CategoryTags } from "../components/CategoryTags";
import { EventForm, eventToFormValues } from "../components/EventForm";
import { Modal } from "../components/Modal";
import { useEvent } from "../hooks/useEvent";
import { useEvents } from "../hooks/useEvents";
import { formatDateTime } from "../utils/dateTime";

export const EventPage = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();

  const { event, setEvent, loading, error } = useEvent(eventId);
  const { updateEvent, deleteEvent } = useEvents();

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleEditEvent = async (eventData) => {
    const updatedEvent = await updateEvent(event.id, {
      ...event,
      ...eventData,
    });

    if (updatedEvent) {
      setEvent(updatedEvent);
      setEditModalOpen(false);
    }
  };

  const handleDeleteEvent = async () => {
    setDeleting(true);
    const deleted = await deleteEvent(event.id);
    setDeleting(false);

    if (deleted) {
      navigate("/");
    } else {
      setDeleteModalOpen(false);
    }
  };

  if (loading) {
    return (
      <Stack gap={4}>
        <Skeleton height="320px" />
        <Skeleton height="36px" width="50%" />
        <Skeleton height="20px" width="30%" />
        <SkeletonText noOfLines={3} />
      </Stack>
    );
  }

  if (error || !event) {
    return (
      <Stack gap={4} align="flex-start">
        <Alert.Root status="error">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>Could not load this event</Alert.Title>
            <Alert.Description>
              It may have been deleted or server is not running.
            </Alert.Description>
          </Alert.Content>
        </Alert.Root>
        <Link asChild>
          <RouterLink to="/">← Back to all events</RouterLink>
        </Link>
      </Stack>
    );
  }

  return (
    <Stack gap={5}>
      <Link asChild alignSelf="flex-start">
        <RouterLink to="/">← Back to all events</RouterLink>
      </Link>

      <Image
        src={event.image}
        alt={event.title}
        width="100%"
        objectFit="cover"
        borderRadius={16}
      />

      <Heading as="h1" fontWeight="700" size="2xl">
        {event.title}
      </Heading>

      <CategoryTags categoryIds={event.categoryIds} />

      <Text fontSize="lg">{event.description}</Text>

      <Box marginBottom={4}>
        <Text fontSize={18}>
          <Text as="span" fontWeight="bold">
            Location:{" "}
          </Text>
          {event.location}
        </Text>
        <Text fontSize={18}>
          <Text as="span" fontWeight="bold">
            Starts:{" "}
          </Text>
          {formatDateTime(event.startTime)}
        </Text>
        <Text fontSize={18}>
          <Text as="span" fontWeight="bold">
            Ends:{" "}
          </Text>
          {formatDateTime(event.endTime)}
        </Text>
      </Box>

      <HStack gap={3} marginBottom={4}>
        <Button colorPalette="purple" onClick={() => setEditModalOpen(true)}>
          Edit Event
        </Button>
        <Button
          colorPalette="red"
          variant="outline"
          onClick={() => setDeleteModalOpen(true)}
        >
          Delete Event
        </Button>
      </HStack>

      <Modal
        open={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        title="Edit event"
      >
        <EventForm
          defaultValues={eventToFormValues(event)}
          onSubmit={handleEditEvent}
          onCancel={() => setEditModalOpen(false)}
          submitLabel="Save changes"
        />
      </Modal>

      <Modal
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Do you want to delete this event?"
        footer={
          <>
            <Button variant="outline" onClick={() => setDeleteModalOpen(false)}>
              Keep this event.
            </Button>
            <Button
              colorPalette="red"
              loading={deleting}
              onClick={handleDeleteEvent}
            >
              Delete this event.
            </Button>
          </>
        }
      >
        <Text>Are you sure you want to delete {event.title}?</Text>
      </Modal>
    </Stack>
  );
};

import { Controller, useForm } from "react-hook-form";
import {
  Button,
  Checkbox,
  Field,
  Fieldset,
  HStack,
  Input,
  Stack,
  Textarea,
} from "@chakra-ui/react";
import { useEvents } from "../hooks/useEvents";
import { toInputValue, toIsoString } from "../utils/dateTime";

const emptyValues = {
  title: "",
  description: "",
  image: "",
  location: "",
  startTime: "",
  endTime: "",
  categoryIds: [],
};

export const eventToFormValues = (event) => ({
  title: event.title,
  description: event.description,
  image: event.image,
  location: event.location,
  startTime: toInputValue(event.startTime),
  endTime: toInputValue(event.endTime),
  categoryIds: event.categoryIds,
});

export const EventForm = ({
  defaultValues = emptyValues,
  onSubmit,
  onCancel,
  submitLabel,
}) => {
  const { categories } = useEvents();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues });

  // if all values true then proceed to submit
  const submit = (values) =>
    onSubmit({
      title: values.title.trim(),
      description: values.description.trim(),
      image: values.image.trim(),
      location: values.location.trim(),
      categoryIds: values.categoryIds,
      startTime: toIsoString(values.startTime),
      endTime: toIsoString(values.endTime),
    });

  return (
    <form onSubmit={handleSubmit(submit)} noValidate>
      <Stack gap={4}>
        <Field.Root required invalid={!!errors.title}>
          <Field.Label>
            Title <Field.RequiredIndicator />
          </Field.Label>
          <Input
            {...register("title", {
              required: "Title is required",
              validate: (value) => value.trim() !== "" || "Title is required",
            })}
          />
          <Field.ErrorText>{errors.title?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root required invalid={!!errors.description}>
          <Field.Label>
            Description <Field.RequiredIndicator />
          </Field.Label>
          <Textarea
            rows={3}
            {...register("description", {
              required: "Description is required",
              validate: (value) =>
                value.trim() !== "" || "Description is required",
            })}
          />
          <Field.ErrorText>{errors.description?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root required invalid={!!errors.image}>
          <Field.Label>
            Image URL <Field.RequiredIndicator />
          </Field.Label>
          <Input
            type="url"
            placeholder="https://..."
            {...register("image", {
              required: "An image URL is required",
              pattern: {
                value: /^https?:\/\/\S+$/i,
                message: "Enter a valid URL...",
              },
            })}
          />
          <Field.ErrorText>{errors.image?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root required invalid={!!errors.location}>
          <Field.Label>
            Location <Field.RequiredIndicator />
          </Field.Label>
          <Input
            {...register("location", {
              required: "Location is required",
              validate: (value) => value.trim() !== "" || "Location",
            })}
          />
          <Field.ErrorText>{errors.location?.message}</Field.ErrorText>
        </Field.Root>

        <Stack direction={{ base: "column", md: "row" }} gap={4}>
          <Field.Root required invalid={!!errors.startTime}>
            <Field.Label>
              Start time <Field.RequiredIndicator />
            </Field.Label>
            <Input
              type="datetime-local"
              {...register("startTime", {
                required: "A start tie is required",
              })}
            />
            <Field.ErrorText>{errors.startTime?.message}</Field.ErrorText>
          </Field.Root>

          <Field.Root required invalid={!!errors.endTime}>
            <Field.Label>
              End time <Field.RequiredIndicator />
            </Field.Label>
            <Input
              type="datetime-local"
              {...register("endTime", {
                required: "An end time is required",
                // Get field value from form values
                validate: (value, formValues) =>
                  new Date(value) > new Date(formValues.startTime) ||
                  "End time must be after the start time",
              })}
            />
            <Field.ErrorText>{errors.endTime?.message}</Field.ErrorText>
          </Field.Root>
        </Stack>

        <Controller
          name="categoryIds"
          control={control}
          rules={{
            validate: (value) =>
              value.length > 0 || "Select at least one category",
          }}
          render={({ field }) => (
            <Fieldset.Root invalid={!!errors.categoryIds}>
              <Fieldset.Legend>
                Categories (select at least one)
              </Fieldset.Legend>
              <HStack gap={4} wrap="wrap">
                {categories.map((category) => (
                  <Checkbox.Root
                    key={category.id}
                    checked={field.value.includes(category.id)}
                    onCheckedChange={(details) =>
                      field.onChange(
                        details.checked
                          ? [...field.value, category.id]
                          : field.value.filter((id) => id !== category.id),
                      )
                    }
                  >
                    <Checkbox.HiddenInput />
                    <Checkbox.Control />
                    <Checkbox.Label textTransform="capitalize">
                      {category.name}
                    </Checkbox.Label>
                  </Checkbox.Root>
                ))}
              </HStack>
              <Fieldset.ErrorText>
                {errors.categoryIds?.message}
              </Fieldset.ErrorText>
            </Fieldset.Root>
          )}
        />

        <HStack justify="flex-end" gap={2} paddingTop={2} paddingBottom={2}>
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" loading={isSubmitting}>
            {submitLabel}
          </Button>
        </HStack>
      </Stack>
    </form>
  );
};

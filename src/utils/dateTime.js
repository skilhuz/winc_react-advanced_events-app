const pad = (number) => String(number).padStart(2, "0");

// Formats local time input to year-month-day-hours-minutes
export const toInputValue = (isoString) => {
  const date = new Date(isoString);
  return (
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}` +
    `T${pad(date.getHours())}:${pad(date.getMinutes())}`
  );
};

// Formats returned input as string, i.e -> "21 Nov 2026, (current time)"
export const formatDateTime = (isoString) =>
  new Date(isoString).toLocaleString("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  });

export const toIsoString = (inputValue) => new Date(inputValue).toISOString();

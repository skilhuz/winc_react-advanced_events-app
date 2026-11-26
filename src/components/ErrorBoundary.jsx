import { Component } from "react";
import { Box, Heading, Button } from "@chakra-ui/react";

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("ErrorBoundary caught an error", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <Box textAlign="center" padding={8}>
          <Heading as="h1" marginBottom={4}>
            An error has occurred. Reload the page.
          </Heading>
          <Button onClick={() => window.location.assign("/")}>
            Back to the events
          </Button>
        </Box>
      );
    }
    return this.props.children;
  }
}

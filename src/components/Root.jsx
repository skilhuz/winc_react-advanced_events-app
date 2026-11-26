import { Outlet } from "react-router-dom";
import { Navigation } from "./Navigation";
import { Toaster } from "./ui/toaster";
import { Box, Container } from "@chakra-ui/react";

export const Root = () => {
  return (
    <Box minHeight="100vh" background="bg.subtle">
      <Navigation />
      <Container as="main" maxWidth="6xl" paddingY={{ base: 4, md: 8 }}>
        <Outlet />
      </Container>
      <Toaster />
    </Box>
  );
};

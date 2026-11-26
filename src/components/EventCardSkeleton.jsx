import { Card, Skeleton, SkeletonText } from "@chakra-ui/react";

export const EventCardSkeleton = () => {
  return (
    <Card.Root>
      <Skeleton height="180px" />
      <Card.Body gap={3}>
        <Skeleton height="24px" width="60%" />
        <SkeletonText noOfLines={2} />
        <Skeleton height="16px" width="90%" />
        <Skeleton height="16px" width="60%" />
        <Skeleton height="20px" width="30%" />
      </Card.Body>
    </Card.Root>
  );
};

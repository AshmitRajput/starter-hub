import { createFileRoute } from "@tanstack/react-router";
import { Explore } from '@/components/groww/explore';
import { pageHead } from '@/lib/practice';
export const Route = createFileRoute("/")({
  head: () => pageHead('Explore stocks', 'Discover stocks and start your Groww Starter practice journey with ₹1,420.'),
  component: Explore,
});

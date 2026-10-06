import { createFileRoute } from '@tanstack/react-router';
import { WatchlistPage } from '@/components/groww/pages';
import { pageHead } from '@/lib/practice';
export const Route=createFileRoute('/watchlist')({head:()=>pageHead('Your watchlist','Track the stocks on your Groww Starter watchlist.'),component:WatchlistPage});

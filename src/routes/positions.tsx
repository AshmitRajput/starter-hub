import { createFileRoute } from '@tanstack/react-router';
import { PositionsPage } from '@/components/groww/pages';
import { pageHead } from '@/lib/practice';
export const Route=createFileRoute('/positions')({head:()=>pageHead('Positions','View open positions in your starter account.'),component:PositionsPage});

import { createFileRoute } from '@tanstack/react-router';
import { OrdersPage } from '@/components/groww/pages';
import { pageHead } from '@/lib/practice';
export const Route=createFileRoute('/orders')({head:()=>pageHead('Practice orders','Review your simulated stock purchases and sales.'),component:OrdersPage});

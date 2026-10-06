import { createFileRoute } from '@tanstack/react-router';
import { HoldingsPage } from '@/components/groww/pages';
import { pageHead } from '@/lib/practice';
export const Route=createFileRoute('/holdings')({head:()=>pageHead('Your practice holdings','Follow your small investments and portfolio returns.'),component:HoldingsPage});

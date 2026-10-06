import { createFileRoute } from '@tanstack/react-router';
import { ProfilePage } from '@/components/groww/pages';
import { pageHead } from '@/lib/practice';
export const Route=createFileRoute('/profile')({head:()=>pageHead('Your account','Manage your Groww Starter practice account.'),component:ProfilePage});

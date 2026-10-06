import { createFileRoute } from '@tanstack/react-router';
import { IpoPage } from '@/components/groww/pages';
import { pageHead } from '@/lib/practice';
export const Route=createFileRoute('/ipo')({head:()=>pageHead('IPO','Explore and simulate IPO applications.'),component:IpoPage});

import { createFileRoute } from '@tanstack/react-router';
import { ProductPage } from '@/components/groww/products';
import { pageHead } from '@/lib/practice';
export const Route=createFileRoute('/loans')({head:()=>pageHead('Loans','Explore sample loan limits and try a mock Groww application.'),component:()=> <ProductPage product="loans"/>});
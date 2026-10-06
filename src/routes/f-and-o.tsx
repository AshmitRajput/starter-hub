import { createFileRoute } from '@tanstack/react-router';
import { ProductPage } from '@/components/groww/products';
import { pageHead } from '@/lib/practice';
export const Route=createFileRoute('/f-and-o')({head:()=>pageHead('F&O','Explore fictional contracts with sample prices in the Groww demo.'),component:()=> <ProductPage product="contracts"/>});
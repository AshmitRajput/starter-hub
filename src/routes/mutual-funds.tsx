import { createFileRoute } from '@tanstack/react-router';
import { ProductPage } from '@/components/groww/products';
import { pageHead } from '@/lib/practice';
export const Route=createFileRoute('/mutual-funds')({head:()=>pageHead('Mutual Funds','Browse fictional funds and try a simulated monthly SIP in Groww.'),component:()=> <ProductPage product="funds"/>});
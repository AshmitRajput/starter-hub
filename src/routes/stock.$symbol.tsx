import { createFileRoute,notFound } from '@tanstack/react-router';
import { stocks,pageHead } from '@/lib/practice';
import { StockDetail } from '@/components/groww/pages';
export const Route=createFileRoute('/stock/$symbol')({loader:({params})=>{const stock=stocks.find(s=>s.symbol===params.symbol);if(!stock)throw notFound();return stock;},head:({loaderData})=>pageHead(loaderData?.name??'Stock unavailable','Explore stock prices and place simulated practice trades.'),component:StockPage});
function StockPage(){const stock=Route.useLoaderData();return <StockDetail stock={stock}/>;}

export const DEFAULT_PIN = '1234';
export const INITIAL_BALANCE = 1420;
export const STARTER_DAYS_LEFT = 18;
export const SIP_AMOUNT = 100;
export type Stock = { symbol: string; name: string; price: number; change: number; logo: string };
export const stocks: Stock[] = [
 {symbol:'NIFTYBEES',name:'Nippon India Nifty 50 ETF',price:271.42,change:0.84,logo:'N'},
 {symbol:'TATASTEEL',name:'Tata Steel',price:156.28,change:3.42,logo:'T'},
 {symbol:'BEL',name:'Bharat Electronics',price:289.65,change:2.76,logo:'B'},
 {symbol:'RELIANCE',name:'Reliance Industries',price:1284.30,change:1.24,logo:'R'},
 {symbol:'HDFCBANK',name:'HDFC Bank',price:1726.80,change:-0.62,logo:'H'},
 {symbol:'INFY',name:'Infosys',price:1812.45,change:-1.18,logo:'i'},
 {symbol:'ITC',name:'ITC',price:432.60,change:1.62,logo:'ITC'},
];
export type Holding = {symbol:string;quantity:number; invested:number};
export function executeTrade(balance:number, holdings:Holding[], stock:Stock, quantity:number, side:'buy'|'sell') {
 if (!Number.isInteger(quantity) || quantity < 1) throw new Error('Enter a whole number of shares');
 const existing = holdings.find(h=>h.symbol===stock.symbol);
 const cost = Math.round(stock.price*quantity*100)/100;
 if (side==='buy' && cost>balance) throw new Error('Not enough practice balance');
 if (side==='sell' && (!existing || existing.quantity<quantity)) throw new Error('Not enough shares to sell');
 const next = holdings.filter(h=>h.symbol!==stock.symbol);
 const count = (existing?.quantity??0)+(side==='buy'?quantity:-quantity);
 const invested = side==='buy' ? (existing?.invested??0)+cost : (existing?.invested??0)*(count/(existing?.quantity??1));
 if(count>0) next.push({symbol:stock.symbol,quantity:count,invested});
 return {balance:Math.round((balance+(side==='buy'?-cost:cost))*100)/100,holdings:next};
}
export const money=(value:number)=>'₹'+value.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
export const pageHead=(title:string,description:string)=>({meta:[{title:`${title} · Groww Starter`},{name:'description',content:description},{property:'og:title',content:`${title} · Groww Starter`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]});

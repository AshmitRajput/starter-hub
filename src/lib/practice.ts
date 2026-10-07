export const DEFAULT_PIN = '1234';
export const INITIAL_BALANCE = 1420;
export const STARTER_DAYS_LEFT = 18;
export const SIP_AMOUNT = 100;
export const GROWW_MONEY_BALANCE = 10000;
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
export type PracticeInstrument = { id:string; name:string; kind:string; price:number; description:string; logo:string };
export type PracticeHolding = { id:string; name:string; kind:string; units:number; invested:number; averagePrice:number; currentPrice:number; previousPrice:number; logo:string };
export const practiceInstruments:PracticeInstrument[] = [
 {id:'market-basket',name:'Sample Market Basket ETF',kind:'Index ETF',price:248.4,description:'Tracks a broad sample of large companies.',logo:'MB'},
 {id:'motors',name:'Sample Motors Ltd',kind:'Large company',price:412.75,description:'A fictional vehicle manufacturer.',logo:'SM'},
 {id:'consumer',name:'Sample Consumer Ltd',kind:'Large company',price:186.2,description:'A fictional everyday-products company.',logo:'SC'},
 {id:'technology',name:'Sample Technology Ltd',kind:'Large company',price:327.5,description:'A fictional business technology company.',logo:'ST'},
 {id:'liquid',name:'Sample Liquid Fund',kind:'Liquid fund',price:105.35,description:'A sample fund holding short-term instruments.',logo:'LF'},
 {id:'gold',name:'Sample Gold ETF',kind:'Gold ETF',price:72.8,description:'Tracks a fictional sample gold price.',logo:'GE'},
  {id:'mid-index',name:'Sample Midcap Index Fund',kind:'Index fund',price:164.25,description:'A sample basket of medium-sized companies.',logo:'MI'},
  {id:'global-index',name:'Sample Global Index Fund',kind:'Index fund',price:218.6,description:'A fictional basket of overseas companies.',logo:'GI'},
  {id:'gold-fund',name:'Sample Gold Fund',kind:'Gold fund',price:93.4,description:'Follows a sample gold market.',logo:'GF'},
  {id:'health',name:'Sample Health Ltd',kind:'Large company',price:263.2,description:'A fictional healthcare company.',logo:'SH'},
  {id:'energy',name:'Sample Energy Ltd',kind:'Large company',price:194.5,description:'A fictional energy supplier.',logo:'SE'},
  {id:'retail',name:'Sample Retail Ltd',kind:'Large company',price:142.8,description:'A fictional chain of shops.',logo:'SR'},
  {id:'telecom',name:'Sample Telecom Ltd',kind:'Large company',price:308.7,description:'A fictional communications company.',logo:'STC'},
  {id:'industry',name:'Sample Industry Ltd',kind:'Large company',price:376.15,description:'A fictional industrial equipment maker.',logo:'SI'},
  {id:'foods',name:'Sample Foods Ltd',kind:'Large company',price:128.6,description:'A fictional food producer.',logo:'SF'},
  {id:'finance',name:'Sample Finance Ltd',kind:'Large company',price:235.4,description:'A fictional financial services company.',logo:'SFL'},
];
export function practiceOrder(balance:number,holdings:PracticeHolding[],instrument:PracticeInstrument,amount:number){
 if(!Number.isFinite(amount)||amount<100||amount>5000)throw new Error('Enter an amount from ₹100 to ₹5,000');
 if(amount>balance)throw new Error('Not enough Groww Money');
 const units=amount/instrument.price,existing=holdings.find(h=>h.id===instrument.id),next=holdings.filter(h=>h.id!==instrument.id);
 const invested=(existing?.invested??0)+amount,totalUnits=(existing?.units??0)+units;
 next.push({id:instrument.id,name:instrument.name,kind:instrument.kind,units:totalUnits,invested,averagePrice:invested/totalUnits,currentPrice:existing?.currentPrice??instrument.price,previousPrice:existing?.previousPrice??instrument.price,logo:instrument.logo});
 return {balance:Math.round((balance-amount)*100)/100,holdings:next};
}
export const PRICE_TICK_MS=3000;
export type SamplePrice={price:number;previousPrice:number;base:number};
export type SampleMarket=Record<string,SamplePrice>;
export function initialMarket():SampleMarket{return Object.fromEntries([...stocks.map(s=>[s.symbol,{price:s.price,previousPrice:s.price/(1+s.change/100),base:s.price}] as const),...practiceInstruments.map(s=>[s.id,{price:s.price,previousPrice:s.price,base:s.price}] as const)]);}
export function tickMarket(market:SampleMarket,tick:number):SampleMarket{return Object.fromEntries(Object.entries(market).map(([id,value],index)=>{const seed=Math.sin((tick+1)*101+(index+1)*17)*43758.5453;const random=seed-Math.floor(seed);let direction=(index+tick)%2===0?1:-1;if(value.price>value.base*1.03)direction=-1;if(value.price<value.base*.97)direction=1;return [id,{...value,price:value.price*(1+direction*(.0005+random*.0025))}];}));}
export function starterProgress(hasGoal:boolean,holdings:PracticeHolding[],portfolioViewed:boolean,realHoldings:RealHolding[]){return [hasGoal,holdings.length>0,holdings.length>0&&portfolioViewed,realHoldings.length>0];}
export type BudgetSplit={needs:number;wants:number;invest:number};
export function rebalanceSplit(split:BudgetSplit,key:keyof BudgetSplit,value:number):BudgetSplit {
 const target=Math.max(0,Math.min(100,Math.round(value))),remaining=100-target;
 const others=(['needs','wants','invest'] as const).filter(item=>item!==key);
 const first=others[0],second=others[1];if(!first||!second)return split;
 const total=split[first]+split[second],firstValue=total?Math.round(remaining*split[first]/total):Math.round(remaining/2);
 return {...split,[key]:target,[first]:firstValue,[second]:remaining-firstValue};
}
export function monthlyInvestAmount(income:number,percent:number){return Math.max(100,Math.round((Number.isFinite(income)?income:0)*percent/100));}
export function practiceValue(holding:PracticeHolding){return holding.units*holding.currentPrice;}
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
export type RealFrequency='once'|'monthly';
export type RealHolding={id:string;name:string;logo:string;price:number;previousPrice?:number;units:number;invested:number;frequency:RealFrequency;day:number;monthlyAmount:number};
export function clampRealAmount(amount:number){return Math.min(5000,Math.max(100,Math.round(Number.isFinite(amount)?amount:100)));}
export function realOrder(holdings:RealHolding[],instrument:{id:string;name:string;logo:string;price:number},amount:number,frequency:RealFrequency,day:number):RealHolding[]{
 if(!Number.isFinite(amount)||amount<100||amount>5000)throw new Error('Enter an amount from ₹100 to ₹5,000');
 if(frequency==='monthly'&&(!Number.isInteger(day)||day<1||day>28))throw new Error('Choose a day from 1 to 28');
 const existing=holdings.find(h=>h.id===instrument.id),units=amount/instrument.price;
 const next:RealHolding={id:instrument.id,name:instrument.name,logo:instrument.logo,price:instrument.price,units:(existing?.units??0)+units,invested:(existing?.invested??0)+amount,frequency:frequency==='monthly'?'monthly':existing?.frequency??'once',day:frequency==='monthly'?day:existing?.day??day,monthlyAmount:frequency==='monthly'?amount:existing?.monthlyAmount??0};
 return [...holdings.filter(h=>h.id!==instrument.id),next];
}
export function nextMonthlyDate(day:number,today:Date){const thisMonth=new Date(today.getFullYear(),today.getMonth(),day);return today.getDate()<day?thisMonth:new Date(today.getFullYear(),today.getMonth()+1,day);}
export function ordinal(n:number){const s=n%100>=11&&n%100<=13?'th':({1:'st',2:'nd',3:'rd'} as Record<number,string>)[n%10]??'th';return `${n}${s}`;}

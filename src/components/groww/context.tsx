import { createContext, useContext, useState, useEffect, useRef, type ReactNode, type Context } from 'react';
import { GROWW_MONEY_BALANCE, INITIAL_BALANCE, practiceOrder, initialMarket, tickMarket, PRICE_TICK_MS, starterProgress, stocks as originalStocks, practiceInstruments as originalInstruments, type Holding, type PracticeHolding, type PracticeInstrument, type Stock, executeTrade, realOrder, type RealHolding, type RealFrequency } from '@/lib/practice';
export type RealDraft={id:string;name:string;logo:string;price:number;amount:number;frequency:RealFrequency;day:number};

export type Goal = 'Emergency cushion'|'New phone or gadget'|'A trip'|'Just getting started'|'Long-term wealth';
export type Horizon = 'within 1 year'|'1-3 years'|'3-5 years'|'5+ years';
export type JourneyScreen = 'hub'|'goal'|'income'|'practice-intro'|'practice-home'|'buy'|'status'|'portfolio'|'coming-next'|'real-order'|'real-pay'|'real-success';
type State = {
 unlocked:boolean; unlock:()=>void; lock:()=>void;
 balance:number; holdings:Holding[]; watchlist:string[]; toggleWatch:(symbol:string)=>void; trade:(stock:Stock,quantity:number,side:'buy'|'sell')=>void; orders:string[];
 journeyOpen:boolean; journeyScreen:JourneyScreen; openJourney:(screen?:JourneyScreen)=>void; closeJourney:()=>void; setJourneyScreen:(screen:JourneyScreen)=>void;
 goal:Goal|undefined; horizon:Horizon|undefined; income:number; incomeType:'fixed'|'varies'; investAmount:number; saveGoal:(data:{goal:Goal;horizon:Horizon;income:number;incomeType:'fixed'|'varies';investAmount:number})=>void;
 practiceBalance:number; practiceHoldings:PracticeHolding[]; selectedInstrument:PracticeInstrument|undefined; selectInstrument:(instrument:PracticeInstrument)=>void; placePracticeOrder:(amount:number)=>void; portfolioViewed:boolean; markPortfolioViewed:()=>void; stocks:Stock[]; practiceInstruments:PracticeInstrument[];
 completed:boolean[]; realHoldings:RealHolding[]; realSource:PracticeHolding|undefined; startRealOrder:(source?:PracticeHolding)=>void; realDraft:RealDraft|undefined; setRealDraft:(d:RealDraft)=>void; confirmRealOrder:()=>void; explainerOpen:boolean; setExplainerOpen:(v:boolean)=>void; raiseAnswer:'none'|'yes'|'no'; answerRaise:(yes:boolean)=>void; holdingsMode:'real'|'practice'; setHoldingsMode:(mode:'real'|'practice')=>void; resetDemo:()=>void;
};
// Keep one context identity across hot reloads so the provider and consumers never get out of sync.
const g=globalThis as unknown as {__practiceContext?:Context<State|null>};
const PracticeContext=g.__practiceContext??(g.__practiceContext=createContext<State|null>(null));

export function PracticeProvider({children}:{children:ReactNode}) {
 const [unlocked,setUnlocked]=useState(false),[balance,setBalance]=useState(INITIAL_BALANCE),[holdings,setHoldings]=useState<Holding[]>([]),[watchlist,setWatchlist]=useState(['TATASTEEL','RELIANCE','HDFCBANK','INFY','ITC']),[orders,setOrders]=useState<string[]>([]);
 const [journeyOpen,setJourneyOpen]=useState(false),[journeyScreen,setJourneyScreen]=useState<JourneyScreen>('hub');
 const [goal,setGoal]=useState<Goal>(),[horizon,setHorizon]=useState<Horizon>(),[income,setIncome]=useState(0),[incomeType,setIncomeType]=useState<'fixed'|'varies'>('fixed'),[investAmount,setInvestAmount]=useState(100);
 const [practiceBalance,setPracticeBalance]=useState(GROWW_MONEY_BALANCE),[practiceHoldings,setPracticeHoldings]=useState<PracticeHolding[]>([]),[selectedInstrument,setSelectedInstrument]=useState<PracticeInstrument>(),[portfolioViewed,setPortfolioViewed]=useState(false),[holdingsMode,setHoldingsMode]=useState<'real'|'practice'>('real');
 const [realHoldings,setRealHoldings]=useState<RealHolding[]>([]),[realSource,setRealSource]=useState<PracticeHolding>(),[realDraft,setRealDraft]=useState<RealDraft>(),[explainerOpen,setExplainerOpen]=useState(true),[raiseAnswer,setRaiseAnswer]=useState<'none'|'yes'|'no'>('none');
 const [market,setMarket]=useState(initialMarket);const tick=useRef(0);
 useEffect(()=>{const timer=window.setInterval(()=>{const step=tick.current++;setMarket(prev=>tickMarket(prev,step));},PRICE_TICK_MS);return()=>window.clearInterval(timer);},[]);
 const stocks=originalStocks.map(s=>{const p=market[s.symbol];return p?{...s,price:p.price,change:(p.price/p.previousPrice-1)*100}:s;});
 const practiceInstruments=originalInstruments.map(s=>({...s,price:market[s.id]?.price??s.price}));
 const pricedPracticeHoldings=practiceHoldings.map(h=>({...h,currentPrice:market[h.id]?.price??h.currentPrice,previousPrice:market[h.id]?.previousPrice??h.previousPrice}));
 const pricedRealHoldings=realHoldings.map(h=>({...h,price:market[h.id]?.price??h.price,previousPrice:market[h.id]?.previousPrice??h.price}));
 const startRealOrder=(source?:PracticeHolding)=>{setRealSource(source??pricedPracticeHoldings[0]);setJourneyScreen('real-order');setJourneyOpen(true);};
 const confirmRealOrder=()=>{if(!realDraft)throw new Error('No order');setRealHoldings(prev=>realOrder(prev,realDraft,realDraft.amount,realDraft.frequency,realDraft.day));};
 const answerRaise=(yes:boolean)=>{setRaiseAnswer(yes?'yes':'no');if(yes){setInvestAmount(a=>Math.min(5000,a+50));setRealHoldings(prev=>prev.map(h=>h.frequency==='monthly'?{...h,monthlyAmount:Math.min(5000,h.monthlyAmount+50)}:h));}};
 const trade=(stock:Stock,quantity:number,side:'buy'|'sell')=>{const next=executeTrade(balance,holdings,stock,quantity,side);setBalance(next.balance);setHoldings(next.holdings);setOrders(prev=>[`${side==='buy'?'Bought':'Sold'} ${quantity} ${stock.name}`, ...prev]);};
 const placePracticeOrder=(amount:number)=>{if(!selectedInstrument)throw new Error('Choose a practice investment');const next=practiceOrder(practiceBalance,practiceHoldings,{...selectedInstrument,price:market[selectedInstrument.id]?.price??selectedInstrument.price},amount);setPracticeBalance(next.balance);setPracticeHoldings(next.holdings);};
 const resetDemo=()=>{setUnlocked(false);setBalance(INITIAL_BALANCE);setHoldings([]);setWatchlist(['TATASTEEL','RELIANCE','HDFCBANK','INFY','ITC']);setOrders([]);setJourneyOpen(false);setJourneyScreen('hub');setGoal(undefined);setHorizon(undefined);setIncome(0);setIncomeType('fixed');setInvestAmount(100);setPracticeBalance(GROWW_MONEY_BALANCE);setPracticeHoldings([]);setSelectedInstrument(undefined);setPortfolioViewed(false);setMarket(initialMarket());tick.current=0;setHoldingsMode('real');setRealHoldings([]);setRealSource(undefined);setRealDraft(undefined);setExplainerOpen(true);setRaiseAnswer('none');};
 const completed=starterProgress(Boolean(goal&&horizon&&income),practiceHoldings,portfolioViewed,realHoldings);
 return <PracticeContext.Provider value={{unlocked,unlock:()=>setUnlocked(true),lock:()=>setUnlocked(false),balance,holdings,watchlist,toggleWatch:s=>setWatchlist(prev=>prev.includes(s)?prev.filter(x=>x!==s):[...prev,s]),trade,orders,journeyOpen,journeyScreen,openJourney:(screen='hub')=>{setJourneyScreen(screen);setJourneyOpen(true);},closeJourney:()=>setJourneyOpen(false),setJourneyScreen,goal,horizon,income,incomeType,investAmount,saveGoal:data=>{setGoal(data.goal);setHorizon(data.horizon);setIncome(data.income);setIncomeType(data.incomeType);setInvestAmount(data.investAmount);},practiceBalance,practiceHoldings:pricedPracticeHoldings,selectedInstrument,selectInstrument:setSelectedInstrument,placePracticeOrder,portfolioViewed,markPortfolioViewed:()=>{if(practiceHoldings.length)setPortfolioViewed(true);},stocks,practiceInstruments,completed,realHoldings:pricedRealHoldings,realSource:realSource?{...realSource,currentPrice:market[realSource.id]?.price??realSource.currentPrice}:undefined,startRealOrder,realDraft,setRealDraft,confirmRealOrder,explainerOpen,setExplainerOpen,raiseAnswer,answerRaise,holdingsMode,setHoldingsMode,resetDemo}}>{children}</PracticeContext.Provider>;
}
export function usePractice(){const state=useContext(PracticeContext);if(!state)throw new Error('Practice provider required');return state;}
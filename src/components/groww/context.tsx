import { createContext, useContext, useState, type ReactNode } from 'react';
import { INITIAL_BALANCE, type Holding, type Stock, executeTrade } from '@/lib/practice';
type State = { unlocked:boolean; unlock:()=>void; lock:()=>void;balance:number;holdings:Holding[];watchlist:string[];toggleWatch:(symbol:string)=>void;trade:(stock:Stock,quantity:number,side:'buy'|'sell')=>void; orders:string[];graduated:boolean;graduate:()=>void };
const PracticeContext=createContext<State|null>(null);
export function PracticeProvider({children}:{children:ReactNode}) {
 const [unlocked,setUnlocked]=useState(false),[balance,setBalance]=useState(INITIAL_BALANCE),[holdings,setHoldings]=useState<Holding[]>([]),[watchlist,setWatchlist]=useState(['TATASTEEL','RELIANCE','HDFCBANK','INFY','ITC']),[orders,setOrders]=useState<string[]>([]),[graduated,setGraduated]=useState(false);
 const trade=(stock:Stock,quantity:number,side:'buy'|'sell')=>{const next=executeTrade(balance,holdings,stock,quantity,side);setBalance(next.balance);setHoldings(next.holdings);setOrders(prev=>[`${side==='buy'?'Bought':'Sold'} ${quantity} ${stock.name}`, ...prev]);};
 return <PracticeContext.Provider value={{unlocked,unlock:()=>setUnlocked(true),lock:()=>setUnlocked(false),balance,holdings,watchlist,toggleWatch:s=>setWatchlist(prev=>prev.includes(s)?prev.filter(x=>x!==s):[...prev,s]),trade,orders,graduated,graduate:()=>setGraduated(true)}}>{children}</PracticeContext.Provider>;
}
export function usePractice(){const state=useContext(PracticeContext);if(!state)throw new Error('Practice provider required');return state;}

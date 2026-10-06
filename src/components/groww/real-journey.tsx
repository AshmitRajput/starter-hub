import { useEffect, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Check, Info, X, ChevronRight, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { money, clampRealAmount, nextMonthlyDate, ordinal, practiceValue, type PracticeHolding } from '@/lib/practice';
import { usePractice } from './context';

const fmtDate = (d: Date) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export function InvestForRealButton({ source }: { source?: PracticeHolding }) {
  const { startRealOrder } = usePractice();
  return <Button variant="outline" className="real-button" onClick={() => startRealOrder(source)}>Invest for real</Button>;
}

export function HowItWorks() {
  const { practiceHoldings, explainerOpen, setExplainerOpen } = usePractice();
  if (!practiceHoldings.length) return null;
  if (!explainerOpen) return <Button variant="link" className="how-link" onClick={() => setExplainerOpen(true)}><Info />How this works</Button>;
  const invested = practiceHoldings.reduce((s, h) => s + h.invested, 0);
  const target = practiceHoldings.length > 1 ? 'your practice investments' : practiceHoldings[0]?.name ?? 'your practice investments';
  return <div className="how-card"><div className="how-card-head"><strong>How this works</strong><Button variant="ghost" size="icon" aria-label="Dismiss how this works" onClick={() => setExplainerOpen(false)}><X /></Button></div>
    <p>You put {money(invested)} of practice money (not real) into {target} at its sample price. From here, you can watch how your investment moves up or down over time. Prices here are sample prices that move like a real market, so you can learn what investing feels like before using real money.</p></div>;
}

export function RealOrder() {
  const state = usePractice();
  const fallback=state.practiceInstruments[0];const source = state.realSource ?? state.practiceHoldings[0] ?? (fallback?{...fallback,currentPrice:fallback.price}:undefined);
  const [amount, setAmount] = useState(String(clampRealAmount(state.realDraft?.amount ?? state.investAmount)));
  const [frequency, setFrequency] = useState(state.realDraft?.frequency ?? 'monthly');
  const [day, setDay] = useState(state.realDraft?.day ?? 5);
  const [error, setError] = useState('');
  if (!source) return <><h1>Nothing to invest in yet</h1><p className="journey-lead">Buy a practice investment first.</p></>;
  const price = source.currentPrice, numeric = Number(amount);
  const proceed = () => {
    if (!Number.isFinite(numeric) || numeric < 100 || numeric > 5000) { setError('Enter an amount from ₹100 to ₹5,000'); return; }
    state.setRealDraft({ id: source.id, name: source.name, logo: source.logo, price, amount: numeric, frequency, day });
    state.setJourneyScreen('real-pay');
  };
  return <>
    <div className="real-header">Real money</div><p className="market-disclaimer">Demo only, no real payment · Sample prices</p>
    <h1>Invest in {source.name}</h1>
    <div className="order-preview"><span>Instrument</span><strong>{source.name}</strong><span>Price</span><strong>at {money(price)} now</strong></div>
    <label className="field-label" htmlFor="real-amount">Amount</label>
    <div className="money-input"><span>₹</span><input id="real-amount" inputMode="numeric" value={amount} onChange={e => { setAmount(e.target.value.replace(/\D/g, '')); setError(''); }} /></div>
    <p className="market-disclaimer">≈ {numeric > 0 ? (numeric / price).toFixed(4) : '0'} units · ₹100 to ₹5,000</p>
    <div className="segmented">{(['once', 'monthly'] as const).map(f => <Button key={f} variant="ghost" className={frequency === f ? 'selected' : ''} onClick={() => setFrequency(f)}>{f === 'once' ? 'One time' : 'Every month'}</Button>)}</div>
    {frequency === 'monthly' && <><label className="field-label" htmlFor="real-day">Day of the month</label>
      <select id="real-day" className="day-select" value={day} onChange={e => setDay(Number(e.target.value))}>{Array.from({ length: 28 }, (_, i) => i + 1).map(d => <option key={d} value={d}>{ordinal(d)}</option>)}</select>
      <p className="real-summary">{money(numeric || 0)} leaves your bank account on the {ordinal(day)} of each month. You can pause or stop anytime.</p></>}
    <p className="real-note">This starts a new real investment. Your practice money and practice gains don't carry over. Real money can go down as well as up.</p>
    {error && <p role="alert" className="negative text-xs">{error}</p>}
    <Button size="lg" className="w-full journey-primary" onClick={proceed}>Continue to payment<ChevronRight /></Button>
  </>;
}

export function RealPay() {
  const state = usePractice(); const d = state.realDraft;
  if (!d) return <RealOrder />;
  const monthly = d.frequency === 'monthly';
  return <div className="center-step">
    <div className="demo-tag">Demo only, no real payment</div>
    <div className="real-orb"><Smartphone /></div>
    <h1>{monthly ? 'UPI AutoPay' : 'UPI payment'}</h1>
    <div className="order-preview w-full"><span>Amount</span><strong>{money(d.amount)}</strong><span>Instrument</span><strong>{d.name}</strong>{monthly && <><span>Repeats</span><strong>{ordinal(d.day)} of each month</strong></>}<span>UPI ID</span><strong>ashmit@demo</strong></div>
    <p>{monthly ? 'Approving sets up a monthly mandate. In this demo, nothing is charged.' : 'Approving pays once. In this demo, nothing is charged.'}</p>
    <Button size="lg" className="w-full journey-primary" onClick={() => { state.confirmRealOrder(); state.setJourneyScreen('real-success'); }}>{monthly ? 'Approve AutoPay (demo)' : 'Pay (demo)'}</Button>
  </div>;
}

export function RealSuccess() {
  const state = usePractice(); const d = state.realDraft; const navigate = useNavigate();
  const [executed, setExecuted] = useState(false);
  useEffect(() => { const t = window.setTimeout(() => setExecuted(true), 2000); return () => window.clearTimeout(t); }, []);
  if (!d) return null;
  return <div className="center-step">
    <h1>Your first investment is placed.</h1>
    <div className="order-preview w-full"><span>Amount</span><strong>{money(d.amount)}</strong><span>Instrument</span><strong>{d.name}</strong>{d.frequency === 'monthly' && <><span>Next date</span><strong>{fmtDate(nextMonthlyDate(d.day, new Date()))}</strong></>}</div>
    <div className="order-stepper"><div className="complete"><Check />Placed<small>Your order has been received.</small></div><span /><div className={executed ? 'complete' : ''}>{executed ? <Check /> : <span className="status-dot" />}Executed<small>{executed ? 'Units were added to your real holdings.' : 'The order is being completed.'}</small></div></div>
    <Button size="lg" className="w-full journey-primary" disabled={!executed} onClick={() => { state.setHoldingsMode('real'); state.closeJourney(); navigate({ to: '/holdings' }); }}>View my holdings</Button>
  </div>;
}

export function MonthOneCard() {
  const state = usePractice();
  const items = [['Set a goal', state.completed[0]], ['Practised', state.completed[1] && state.completed[2]], ['First investment', state.completed[3]]] as const;
  return <>
    <Button variant="ghost" className="starter-banner month-card h-auto" onClick={() => state.openJourney()}>
      <span className="flex-1 text-left"><span className="month-counter block">Month 1</span>
        <span className="milestones">{items.map(([label, done]) => <span key={label} className={done ? 'done' : ''}>{done ? <Check size={14} /> : <span className="dot" />}{label}</span>)}</span>
        </span>
      <ChevronRight className="text-primary" />
    </Button>
    {state.completed[3] && state.raiseAnswer === 'none' && <div className="raise-card"><span>Want to raise your monthly amount by ₹50?</span><div><Button variant="outline" onClick={() => state.answerRaise(true)}>Yes</Button><Button variant="ghost" onClick={() => state.answerRaise(false)}>No</Button></div></div>}
    {state.raiseAnswer === 'yes' && <p className="market-disclaimer">Your monthly amount is now {money(state.investAmount)}.</p>}
  </>;
}

export const realValue = (h: { units: number; price: number }) => h.units * h.price;
export { practiceValue };

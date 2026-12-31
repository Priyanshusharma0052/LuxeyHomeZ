'use client';
import { useEffect, useState } from 'react';
import { inr, short } from '@/lib/data';

export default function Emi() {
  const [amt, setAmt] = useState(5000000), [rate, setRate] = useState(8.5), [yrs, setYrs] = useState(20);
  useEffect(() => { const l = +new URLSearchParams(location.search).get('loan'); if (l) setAmt(Math.min(50000000, Math.max(500000, l))); }, []);
  const r = rate / 1200, n = yrs * 12, m = (amt * r) / (1 - Math.pow(1 + r, -n));
  const range = (id, label, val, set, min, max, step) => (
    <><label htmlFor={id}>{label}</label><input type="range" id={id} value={val} min={min} max={max} step={step} onChange={(e) => set(+e.target.value)} /></>
  );
  return (
    <div className="emi">
      <div>
        {range('amt', `Loan amount: ${short(amt)}`, amt, setAmt, 500000, 50000000, 100000)}
        {range('rate', `Interest rate: ${rate.toFixed(2)}% a year`, rate, setRate, 6, 15, 0.05)}
        {range('yrs', `Tenure: ${yrs} years`, yrs, setYrs, 1, 30, 1)}
      </div>
      <div className="result" aria-live="polite">Monthly instalment<strong>{inr(m)}</strong><p>Total interest {short(m * n - amt)}. Total repaid {short(m * n)}.</p></div>
    </div>
  );
}

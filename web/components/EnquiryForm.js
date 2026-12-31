'use client';
import { useState } from 'react';
const API = process.env.NEXT_PUBLIC_API_BASE || '';

export default function EnquiryForm({ message = '' }) {
  const [state, setState] = useState({ busy: false, note: '', ok: false });
  async function send(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setState({ busy: true, note: '', ok: false });
    try {
      const res = await fetch(`${API}/api/enquiry.php`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || '');
      form.reset();
      setState({ busy: false, ok: true, note: 'Enquiry sent. We will call you back.' });
    } catch (err) {
      setState({ busy: false, ok: false, note: err.message && !(err instanceof SyntaxError) && !(err instanceof TypeError) ? err.message : 'Not sent. Please check your connection and try again.' });
    }
  }
  return (
    <form id="enquiry" onSubmit={send}>
      <div><label htmlFor="name">Your name</label><input id="name" name="name" required maxLength={80} autoComplete="name" /></div>
      <div><label htmlFor="phone">Phone number</label><input id="phone" name="phone" type="tel" required pattern="[0-9+ \-]{8,15}" autoComplete="tel" /></div>
      <div><label htmlFor="date">Preferred visit date (optional)</label><input id="date" name="date" type="date" /></div>
      <div><label htmlFor="message">What are you looking for?</label><textarea id="message" name="message" rows={3} maxLength={1000} defaultValue={message} /></div>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }} />
      <button className="btn" disabled={state.busy}>{state.busy ? 'Sending…' : 'Send enquiry'}</button>
      {state.note && <p role="status" style={{ color: state.ok ? '#1d7a4b' : '#b4233c' }}>{state.note}</p>}
    </form>
  );
}

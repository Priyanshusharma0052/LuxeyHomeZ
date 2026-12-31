'use client';
import { useEffect, useState } from 'react';
import { LIST } from '@/lib/data';
import EnquiryForm from './EnquiryForm';
export default function ContactForm() {
  const [msg, setMsg] = useState('');
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const ids = (q.get('visit') || '').split(',').map(Number);
    const names = LIST.filter((p) => ids.includes(p.id)).map((p) => p.name);
    if (names.length) setMsg(`I would like to visit: ${names.join(', ')}.`);
    else if (q.has('sell')) setMsg('I want to sell my property. Location, size and expected price: ');
  }, []);
  return <EnquiryForm key={msg} message={msg} />;
}

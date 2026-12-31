import Link from 'next/link';
export default function NotFound() {
  return <section><div className="wrap"><h2>Page not found</h2><p className="sub">That page doesn't exist.</p><Link className="btn" href="/">Go to the home page</Link></div></section>;
}

import { ProjectTiles } from '@/components/Parts';
export const metadata = { title: 'Projects' };
export default function Page() { return <section><div className="wrap"><h2>Current projects</h2><p className="sub">Townships and launches in Dehradun.</p><ProjectTiles /></div></section>; }

import Listing from '@/components/Listing';
import { CATS } from '@/lib/data';
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(CATS).map((category) => ({ category }));
export async function generateMetadata({ params }) { return { title: CATS[(await params).category][1] }; }
export default async function Page({ params }) { const { category } = await params; return <Listing key={category} category={category} />; }

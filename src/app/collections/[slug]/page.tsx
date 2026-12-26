import { Suspense } from "react";
import { notFound } from "next/navigation";
import { collections } from "@/lib/site";
import ShopClient from "@/components/shop-client";
export function generateStaticParams() { return collections.map((c) => ({ slug: c.slug })); }
export default function Collection({ params }: { params: { slug: string } }) {
  const c = collections.find((x) => x.slug === params.slug);
  if (!c) notFound();
  return <>
    <section className="relative">
      <img src={c!.img} alt={c!.name} className="w-full h-56 md:h-72 object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-deep/85 to-deep/20 flex items-center">
        <div className="max-w-7xl mx-auto px-4 w-full text-cream">
          <p className="text-goldl font-bold tracking-widest">{c!.en.toUpperCase()}</p>
          <h1 className="font-display font-black text-4xl md:text-6xl mt-1">{c!.name}</h1>
          <p className="mt-2 text-cream/85 text-lg">{c!.note}</p>
        </div>
      </div>
    </section>
    <section className="max-w-7xl mx-auto px-4 py-10"><Suspense><ShopClient fixedCollection={c!.slug} /></Suspense></section>
  </>;
}

"use client";
import Link from "next/link";
import { Product, products, bn, colName, site } from "@/lib/site";
import { useStore } from "@/lib/store";
import { Card } from "./ui";

export default function ProductClient({ p }: { p: Product }) {
  const { add, wish, toggleWish } = useStore();
  const related = products.filter((x) => x.collection === p.collection && x.slug !== p.slug).concat(products.filter((x) => x.collection !== p.collection)).slice(0, 4);
  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <p className="text-sm text-navy/60 mb-6"><Link href="/" className="hover:text-orange">হোম</Link> / <Link href={`/collections/${p.collection}`} className="hover:text-orange">{colName(p.collection)}</Link> / <span className="text-navy font-semibold">{p.name}</span></p>
      <div className="grid md:grid-cols-2 gap-10">
        <div className="relative rounded-[2rem] overflow-hidden shadow-xl ring-4 ring-gold/30">
          <img src={p.img} alt={p.name} className="w-full aspect-square object-cover" />
          <span className="absolute top-4 left-4 bg-orange text-white font-bold px-3 py-1.5 rounded-full">অফার মূল্য</span>
        </div>
        <div>
          <p className="text-gold font-bold">{colName(p.collection)}</p>
          <h1 className="font-display font-black text-3xl md:text-5xl text-navy mt-1 leading-tight">{p.name}</h1>
          <p className="mt-4 text-navy/75 text-lg">{p.desc}</p>
          <div className="flex items-baseline gap-3 mt-6">
            <span className="font-display font-black text-4xl text-navy">৳{bn(p.price)}</span>
            <span className="bg-sand text-gold font-bold px-3 py-1 rounded-full text-sm">অফার মূল্য</span>
          </div>
          <p className="text-sm text-navy/60 mt-2">চূড়ান্ত দাম ও স্টক অর্ডারের সময় WhatsApp-এ নিশ্চিত হবে। রঙ: {p.color} · সাইজ/কাপড়ের বিস্তারিত WhatsApp-এ জেনে নিন।</p>
          <div className="flex flex-wrap gap-3 mt-7">
            <button onClick={() => add(p.slug)} className="bg-orange text-white font-bold text-lg px-7 py-3.5 rounded-full hover:bg-navy transition shadow-lg shadow-orange/30">কার্টে দিন</button>
            <a href={site.wa(`আসসালামু আলাইকুম, এই থ্রিপিসটি অর্ডার করতে চাই: ${p.name} (অফার মূল্য ৳${p.price})`)} target="_blank" rel="noreferrer" className="bg-navy text-cream font-bold text-lg px-7 py-3.5 rounded-full hover:bg-deep transition">WhatsApp-এ অর্ডার</a>
            <button onClick={() => toggleWish(p.slug)} className={`w-[52px] h-[52px] rounded-full text-xl border-2 ${wish.includes(p.slug) ? "bg-orange text-white border-orange" : "border-navy text-navy"}`} aria-label="পছন্দ">♥</button>
          </div>
          <ul className="mt-8 space-y-2.5 text-navy/80 bg-white rounded-2xl border border-gold/30 p-5">
            <li>✓ নিরাপদ ক্যাশ অন ডেলিভারি</li>
            <li>✓ অফিসিয়াল WhatsApp: <b>{site.phone}</b></li>
            <li>✓ বিকাশ শুধু: <b>{site.bkash.join(" · ")}</b></li>
            <li>✓ পাইকারী অর্ডারও নেওয়া হয়</li>
          </ul>
        </div>
      </div>
      <h2 className="font-display font-black text-3xl text-navy mt-16 mb-7">আরও পছন্দ হতে পারে</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">{related.map((r) => <Card key={r.slug} p={r} />)}</div>
      <div className="md:hidden fixed bottom-[64px] inset-x-3 z-30 flex gap-2">
        <button onClick={() => add(p.slug)} className="flex-1 bg-orange text-white font-bold py-3.5 rounded-full shadow-xl">কার্টে দিন · ৳{bn(p.price)}</button>
      </div>
    </section>
  );
}

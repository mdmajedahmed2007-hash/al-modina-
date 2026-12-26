import Link from "next/link";
export default function NotFound() {
  return <section className="max-w-3xl mx-auto px-4 py-24 text-center">
    <p className="font-display font-black text-7xl text-gold">৪০৪</p>
    <h1 className="font-display font-black text-3xl text-navy mt-3">পেজটি পাওয়া যায়নি</h1>
    <p className="text-navy/70 mt-3">হয়তো লিংকটি বদলে গেছে। কালেকশন থেকে পছন্দের থ্রিপিস খুঁজে নিন।</p>
    <Link href="/shop" className="inline-block mt-7 bg-orange text-white font-bold px-7 py-3.5 rounded-full">শপে যান</Link>
  </section>;
}

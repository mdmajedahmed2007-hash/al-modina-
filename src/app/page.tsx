import Link from "next/link";
import { site, products, collections, bn } from "@/lib/site";
import { Card, Marquee, TrustBand } from "@/components/ui";

export default function Home() {
  const best = products.filter((p) => p.best);
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-cream">
        <div className="absolute inset-0 opacity-[.07] font-display font-black text-navy text-[26vw] leading-none whitespace-nowrap select-none pointer-events-none -translate-y-6">আল মদিনা</div>
        <div className="relative max-w-7xl mx-auto px-4 pt-10 pb-14 md:pt-16 md:pb-20 grid md:grid-cols-2 gap-10 items-center">
          <div className="fadeup">
            <p className="inline-block bg-navy text-goldl font-bold px-3.5 py-1.5 rounded-full text-sm">ফেসবুকে {site.followers} ফলোয়ারের আস্থা</p>
            <h1 className="font-display font-black text-navy text-5xl md:text-7xl leading-[1.08] mt-5">আপনার পছন্দ,<br /><span className="text-gold">আমাদের অঙ্গীকার</span></h1>
            <p className="text-lg md:text-xl text-navy/75 mt-5 max-w-lg">মানসম্মত থ্রিপিস ও ড্রেস কালেকশন — বিন হামিদ, গুলরঙ প্রিমিয়াম আর বাটিক। নিরাপদ ক্যাশ অন ডেলিভারি, অফার মূল্য মাত্র ৳৭৫০ থেকে।</p>
            <div className="flex flex-wrap gap-3 mt-7">
              <Link href="/shop" className="bg-orange text-white font-bold text-lg px-7 py-3.5 rounded-full hover:bg-navy transition shadow-lg shadow-orange/30">কালেকশন দেখুন</Link>
              <a href={site.wa("আসসালামু আলাইকুম, আল মদিনা থেকে থ্রিপিস অর্ডার করতে চাই।")} target="_blank" rel="noreferrer" className="bg-white border-2 border-navy text-navy font-bold text-lg px-7 py-3.5 rounded-full hover:bg-navy hover:text-cream transition">WhatsApp-এ অর্ডার</a>
            </div>
            <p className="mt-5 text-sm text-navy/60">অফিসিয়াল নম্বর: <b className="text-navy">{site.phone}</b> — অন্য নম্বরে বিকাশ পাঠাবেন না।</p>
          </div>
          <div className="relative fadeup">
            <div className="rounded-[2rem] overflow-hidden shadow-2xl ring-4 ring-gold/40 rotate-1">
              <img src="/images/cover.jpg" alt="আল মদিনা প্রিমিয়াম ড্রেস কালেকশন" className="w-full aspect-[16/10] object-cover" />
            </div>
            <div className="absolute -bottom-5 -left-2 md:-left-6 bg-navy text-cream rounded-2xl px-5 py-4 shadow-xl -rotate-2">
              <span className="text-goldl text-sm font-bold block">অফার মূল্য শুরু</span>
              <span className="font-display font-black text-3xl">৳৭৫০</span>
            </div>
            <div className="absolute -top-4 -right-2 bg-orange text-white font-bold rounded-full px-4 py-2 shadow-lg rotate-3">ক্যাশ অন ডেলিভারি</div>
          </div>
        </div>
      </section>
      <Marquee />
      {/* STATS */}
      <section className="bg-navy text-cream">
        <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[["৫৫৫ হাজার+", "ফেসবুক ফলোয়ার"], ["৳৭৫০ থেকে", "অফার মূল্য"], ["ক্যাশ অন ডেলিভারি", "নিরাপদ পেমেন্ট"], ["২টি অফিসিয়াল নম্বর", "বিকাশের জন্য"]].map(([a, b]) => (
            <div key={b}><p className="font-display font-black text-2xl md:text-4xl text-goldl">{a}</p><p className="text-cream/70 mt-1">{b}</p></div>
          ))}
        </div>
      </section>
      {/* COLLECTIONS */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <p className="text-orange font-bold">কালেকশন</p>
        <h2 className="font-display font-black text-3xl md:text-5xl text-navy mt-1">পছন্দের কালেকশন বেছে নিন</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {collections.map((c, i) => (
            <Link key={c.slug} href={`/collections/${c.slug}`} className={`group relative rounded-3xl overflow-hidden ${i % 2 ? "lg:translate-y-6" : ""}`}>
              <img src={c.img} alt={c.name} loading="lazy" className="aspect-[3/4] w-full object-cover group-hover:scale-105 transition duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/20 to-transparent" />
              <div className="absolute bottom-0 p-4 text-cream">
                <p className="text-goldl text-xs font-bold tracking-widest">{c.en.toUpperCase()}</p>
                <h3 className="font-display font-black text-xl md:text-2xl leading-tight">{c.name}</h3>
                <span className="inline-block mt-2 bg-orange text-white text-sm font-bold px-3 py-1 rounded-full">দেখুন →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      {/* BEST SELLERS */}
      <section className="bg-sand/60">
        <div className="max-w-7xl mx-auto px-4 py-14">
          <div className="flex items-end justify-between gap-4">
            <div><p className="text-orange font-bold">সবচেয়ে জনপ্রিয়</p><h2 className="font-display font-black text-3xl md:text-5xl text-navy mt-1">বেস্ট সেলার থ্রিপিস</h2></div>
            <Link href="/shop" className="hidden md:inline-block bg-navy text-cream font-bold px-5 py-2.5 rounded-full hover:bg-orange transition">সব দেখুন →</Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">{best.map((p) => <Card key={p.slug} p={p} />)}</div>
          <p className="text-sm text-navy/60 mt-5">দামগুলো পেজে প্রকাশিত অফার মূল্য। চূড়ান্ত দাম ও স্টক অর্ডারের সময় WhatsApp-এ নিশ্চিত হবে।</p>
        </div>
      </section>
      <TrustBand />
      {/* WHOLESALE + HOW */}
      <section className="max-w-7xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-gold to-orange text-white rounded-3xl p-8">
          <p className="font-bold tracking-wide">পাইকারী ব্যবসায়ীদের জন্য</p>
          <h3 className="font-display font-black text-3xl mt-2">পাইকারী অর্ডার নেওয়া হয়</h3>
          <p className="mt-3 text-white/90">দোকানের জন্য থ্রিপিস পাইকারী নিতে চাইলে সরাসরি WhatsApp-এ যোগাযোগ করুন — কালেকশন ও রেট জানিয়ে দেওয়া হবে।</p>
          <a href={site.wa("আসসালামু আলাইকুম, পাইকারী থ্রিপিস নিতে চাই। বিস্তারিত জানাবেন।")} target="_blank" rel="noreferrer" className="inline-block mt-5 bg-navy text-cream font-bold px-6 py-3 rounded-full hover:bg-deep transition">পাইকারী জানতে WhatsApp করুন</a>
        </div>
        <div className="bg-white rounded-3xl p-8 border border-gold/30">
          <p className="text-orange font-bold tracking-wide">কীভাবে অর্ডার করবেন</p>
          <ol className="mt-4 space-y-4">
            {[["১", "পছন্দের থ্রিপিস কার্টে দিন"], ["২", "নাম, মোবাইল ও ঠিকানা দিয়ে অর্ডার করুন — WhatsApp-এ মেসেজ যাবে"], ["৩", "আমরা দাম ও স্টক নিশ্চিত করব, তারপর ক্যাশ অন ডেলিভারিতে পণ্য পাঠানো হবে"]].map(([n, t]) => (
              <li key={n} className="flex gap-3 items-start"><span className="bg-navy text-goldl font-display font-black w-9 h-9 rounded-full grid place-items-center shrink-0">{n}</span><span className="text-navy/85 pt-1.5">{t}</span></li>
            ))}
          </ol>
        </div>
      </section>
      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 pb-16">
        <h2 className="font-display font-black text-3xl md:text-4xl text-navy text-center">সাধারণ প্রশ্ন</h2>
        <div className="mt-8 space-y-3">
          {[
            ["ক্যাশ অন ডেলিভারি আছে কি?", "হ্যাঁ, নিরাপদ ক্যাশ অন ডেলিভারি আছে। ডেলিভারি চার্জ ও সময় অর্ডারের সময় WhatsApp-এ নিশ্চিত করা হবে।"],
            ["বিকাশে পেমেন্ট করব কোন নম্বরে?", `শুধু এই দুটি অফিসিয়াল নম্বরে: ${site.bkash.join(" এবং ")}। অন্য কোনো নম্বরে টাকা পাঠাবেন না।`],
            ["দাম কি ঠিক এইটাই থাকবে?", "সাইটের দাম পেজে প্রকাশিত অফার মূল্য। চূড়ান্ত দাম ও স্টক অর্ডারের সময় WhatsApp-এ নিশ্চিত হবে।"],
            ["পাইকারী নেওয়া যাবে কি?", "হ্যাঁ, পাইকারী অর্ডার নেওয়া হয়। WhatsApp-এ যোগাযোগ করুন।"],
          ].map(([q, a]) => (
            <details key={q} className="bg-white rounded-2xl border border-gold/30 px-5 py-4 group">
              <summary className="font-bold text-navy cursor-pointer list-none flex justify-between">{q}<span className="text-orange group-open:rotate-45 transition">+</span></summary>
              <p className="mt-2 text-navy/75">{a}</p>
            </details>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/shop" className="inline-block bg-orange text-white font-bold text-lg px-8 py-3.5 rounded-full hover:bg-navy transition shadow-lg shadow-orange/30">এখনই কালেকশন দেখুন</Link>
        </div>
      </section>
    </>
  );
}

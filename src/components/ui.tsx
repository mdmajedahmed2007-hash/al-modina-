"use client";
import Link from "next/link";
import { site, products, bn, colName, Product } from "@/lib/site";
import { useStore } from "@/lib/store";

export function Header() {
  const { cart, wish, setDrawer } = useStore();
  const count = cart.reduce((a, i) => a + i.qty, 0);
  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-gold/30">
      <div className="bg-navy text-cream text-center text-sm py-1.5 px-3">নিরাপদ ক্যাশ অন ডেলিভারি · অফার মূল্য ৳৭৫০ থেকে · অর্ডার WhatsApp: <a className="font-bold text-goldl" href={`tel:+${site.phoneIntl}`}>{site.phone}</a></div>
      <div className="max-w-7xl mx-auto flex items-center gap-3 px-4 py-2.5">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <img src="/images/logo.jpg" alt="আল মদিনা লোগো" className="w-11 h-11 rounded-full object-cover ring-2 ring-gold/60" />
          <span className="leading-none"><span className="font-display font-black text-2xl text-navy block">আল মদিনা</span><span className="text-[11px] tracking-[.25em] text-gold font-semibold">SHOPPING &amp; RETAIL</span></span>
        </Link>
        <nav className="hidden md:flex gap-6 mx-auto font-semibold text-navy">
          <Link href="/shop" className="hover:text-orange">সব কালেকশন</Link>
          <Link href="/collections/bin-hamid" className="hover:text-orange">বিন হামিদ</Link>
          <Link href="/collections/gulrang-premium" className="hover:text-orange">গুলরঙ প্রিমিয়াম</Link>
          <Link href="/collections/batik" className="hover:text-orange">বাটিক</Link>
          <Link href="/about" className="hover:text-orange">আমাদের সম্পর্কে</Link>
          <Link href="/contact" className="hover:text-orange">যোগাযোগ</Link>
        </nav>
        <div className="ml-auto md:ml-0 flex items-center gap-2">
          <Link href="/shop?wish=1" aria-label="পছন্দের তালিকা" className="relative p-2 text-navy hover:text-orange text-xl">♥{wish.length > 0 && <span className="absolute -top-0.5 -right-0.5 bg-orange text-white text-[10px] rounded-full w-4.5 h-4.5 px-1">{bn(wish.length)}</span>}</Link>
          <button onClick={() => setDrawer(true)} aria-label="কার্ট" className="relative bg-navy text-cream rounded-full px-4 py-2 font-bold hover:bg-orange transition">কার্ট{count > 0 && <span className="ml-1.5 bg-orange text-white text-xs rounded-full px-1.5">{bn(count)}</span>}</button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-deep text-cream mt-0 pb-24 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2.5"><img src="/images/logo.jpg" alt="" className="w-11 h-11 rounded-full object-cover" /><span className="font-display font-black text-2xl">আল মদিনা</span></div>
          <p className="mt-3 text-cream/70">{site.tagline}। {site.sub}। ফেসবুকে {site.followers} ফলোয়ার।</p>
        </div>
        <div><h4 className="font-bold text-goldl mb-3">কালেকশন</h4><ul className="space-y-2 text-cream/80"><li><Link href="/collections/bin-hamid">বিন হামিদ</Link></li><li><Link href="/collections/gulrang-premium">গুলরঙ প্রিমিয়াম</Link></li><li><Link href="/collections/batik">বাটিক</Link></li><li><Link href="/collections/premium">প্রিমিয়াম</Link></li></ul></div>
        <div><h4 className="font-bold text-goldl mb-3">সাহায্য</h4><ul className="space-y-2 text-cream/80"><li><Link href="/track-order">অর্ডার ট্র্যাক করুন</Link></li><li><Link href="/policies/delivery">ডেলিভারি তথ্য</Link></li><li><Link href="/policies/returns">রিটার্ন নীতি</Link></li><li><Link href="/policies/privacy">প্রাইভেসি</Link></li></ul></div>
        <div><h4 className="font-bold text-goldl mb-3">অফিসিয়াল যোগাযোগ</h4><ul className="space-y-2 text-cream/80">
          <li>WhatsApp / কল: <a className="text-goldl font-bold" href={`tel:+${site.phoneIntl}`}>{site.phone}</a></li>
          <li>বিকাশ (শুধু এই দুটি নম্বর): {site.bkash.join(" · ")}</li>
          <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
          <li><a href={site.facebook} target="_blank" rel="noreferrer">ফেসবুক পেজ</a></li>
        </ul></div>
      </div>
      <div className="border-t border-cream/15 py-4 text-center text-sm text-cream/60">© আল মদিনা — Shopping improves your self-esteem</div>
    </footer>
  );
}

export function Card({ p }: { p: Product }) {
  const { add, wish, toggleWish } = useStore();
  const wished = wish.includes(p.slug);
  return (
    <article className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 border border-gold/20">
      <div className="relative overflow-hidden">
        <Link href={`/product/${p.slug}`}><img src={p.img} alt={p.name} loading="lazy" className="aspect-square w-full object-cover group-hover:scale-105 transition duration-500" /></Link>
        <span className="absolute top-3 left-3 bg-orange text-white text-xs font-bold px-2.5 py-1 rounded-full">অফার মূল্য</span>
        <button onClick={() => toggleWish(p.slug)} aria-label="পছন্দ" className={`absolute top-2.5 right-2.5 w-9 h-9 rounded-full text-lg shadow ${wished ? "bg-orange text-white" : "bg-white/90 text-navy"}`}>♥</button>
      </div>
      <div className="p-4">
        <p className="text-xs font-semibold text-gold">{colName(p.collection)}</p>
        <Link href={`/product/${p.slug}`} className="font-bold text-navy leading-snug block mt-0.5 hover:text-orange">{p.name}</Link>
        <div className="flex items-center justify-between mt-2.5">
          <span className="font-display font-black text-xl text-navy">৳{bn(p.price)}</span>
          <button onClick={() => add(p.slug)} className="bg-navy text-cream text-sm font-bold px-3.5 py-2 rounded-full hover:bg-orange transition">কার্টে দিন</button>
        </div>
      </div>
    </article>
  );
}

export function Drawer() {
  const { cart, drawer, setDrawer, setQty, remove } = useStore();
  const items = cart.map((i) => ({ ...i, p: products.find((x) => x.slug === i.slug)! })).filter((i) => i.p);
  const total = items.reduce((a, i) => a + i.p.price * i.qty, 0);
  if (!drawer) return null;
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-deep/60" onClick={() => setDrawer(false)} />
      <aside className="absolute right-0 top-0 h-full w-[92%] max-w-sm bg-cream shadow-2xl flex flex-col animate-[slidein_.3s_ease]">
        <div className="flex items-center justify-between p-4 border-b border-gold/30"><h3 className="font-display font-black text-xl text-navy">আপনার কার্ট</h3><button onClick={() => setDrawer(false)} className="text-2xl text-navy" aria-label="বন্ধ">✕</button></div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 && <p className="text-navy/70 text-center py-10">কার্ট খালি। পছন্দের থ্রিপিস যোগ করুন।</p>}
          {items.map(({ p, qty }) => (
            <div key={p.slug} className="flex gap-3 bg-white rounded-xl p-2.5 border border-gold/20">
              <img src={p.img} alt={p.name} className="w-16 h-16 rounded-lg object-cover" />
              <div className="flex-1 min-w-0">
                <p className="font-bold text-navy text-sm leading-snug">{p.name}</p>
                <p className="text-gold font-bold">৳{bn(p.price)}</p>
                <div className="flex items-center gap-2 mt-1">
                  <button onClick={() => setQty(p.slug, qty - 1)} className="w-7 h-7 rounded-full bg-sand font-bold">−</button>
                  <span className="font-bold">{bn(qty)}</span>
                  <button onClick={() => setQty(p.slug, qty + 1)} className="w-7 h-7 rounded-full bg-sand font-bold">+</button>
                  <button onClick={() => remove(p.slug)} className="ml-auto text-sm text-red-600 font-semibold">মুছুন</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {items.length > 0 && (
          <div className="p-4 border-t border-gold/30 bg-white">
            <div className="flex justify-between font-bold text-navy text-lg mb-1"><span>মোট (অফার মূল্য)</span><span>৳{bn(total)}</span></div>
            <p className="text-xs text-navy/60 mb-3">চূড়ান্ত দাম ও স্টক অর্ডারের সময় WhatsApp-এ নিশ্চিত হবে।</p>
            <Link href="/checkout" onClick={() => setDrawer(false)} className="block text-center bg-orange text-white font-bold py-3.5 rounded-full text-lg hover:bg-navy transition">অর্ডার করুন →</Link>
          </div>
        )}
      </aside>
    </div>
  );
}

export function BottomNav() {
  const { cart, setDrawer } = useStore();
  const count = cart.reduce((a, i) => a + i.qty, 0);
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-navy text-cream grid grid-cols-4 text-center text-xs font-semibold pb-[env(safe-area-inset-bottom)]">
      <Link href="/" className="py-2.5">⌂<span className="block">হোম</span></Link>
      <Link href="/shop" className="py-2.5">▦<span className="block">শপ</span></Link>
      <button onClick={() => setDrawer(true)} className="py-2.5 relative">🛒<span className="block">কার্ট{count > 0 ? ` (${bn(count)})` : ""}</span></button>
      <a href={site.wa("আসসালামু আলাইকুম, আল মদিনা থেকে থ্রিপিস অর্ডার করতে চাই।")} target="_blank" rel="noreferrer" className="py-2.5 text-goldl">✆<span className="block">WhatsApp</span></a>
    </nav>
  );
}

export function Marquee() {
  const items = ["আপনার পছন্দ, আমাদের অঙ্গীকার", "নিরাপদ ক্যাশ অন ডেলিভারি", "অফার মূল্য ৳৭৫০ থেকে", "বিন হামিদ · গুলরঙ প্রিমিয়াম · বাটিক", "পাইকারী অর্ডারও নেওয়া হয়"];
  const row = items.concat(items);
  return <div className="bg-orange text-white overflow-hidden py-2.5 font-bold"><div className="flex gap-10 whitespace-nowrap animate-[marquee_28s_linear_infinite] w-max">{row.map((t, i) => <span key={i}>✦ {t}</span>)}</div></div>;
}

export function TrustBand() {
  return (
    <section className="bg-deep text-cream">
      <div className="max-w-7xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-orange font-bold tracking-wide">⚠ সতর্ক থাকুন — প্রতারণা থেকে বাঁচুন</p>
          <h2 className="font-display font-black text-3xl md:text-5xl mt-2 leading-tight">অফিসিয়াল নম্বর<br />শুধু এই দুটিই</h2>
          <p className="mt-4 text-cream/75 text-lg">আল মদিনার নামে অন্য কোনো নম্বর থেকে বিকাশে টাকা পাঠাতে বললে পাঠাবেন না। অর্ডার ও বিকাশ — শুধু নিচের অফিসিয়াল নম্বরগুলোতেই।</p>
        </div>
        <div className="space-y-3">
          <a href={site.wa("আসসালামু আলাইকুম, অর্ডার করতে চাই।")} target="_blank" rel="noreferrer" className="block bg-cream text-navy rounded-2xl p-5 hover:bg-sand transition">
            <span className="text-sm font-bold text-gold">অর্ডার WhatsApp / কল</span>
            <span className="font-display font-black text-3xl block">{site.phone}</span>
          </a>
          <div className="bg-navy border border-gold/40 rounded-2xl p-5">
            <span className="text-sm font-bold text-goldl">বিকাশ — শুধু এই দুটি নম্বরে</span>
            <span className="font-display font-black text-2xl md:text-3xl block mt-1">{site.bkash[0]}<span className="text-orange mx-2">·</span>{site.bkash[1]}</span>
          </div>
          <p className="text-cream/60 text-sm">ক্যাশ অন ডেলিভারিতে পণ্য হাতে পেয়ে মূল্য পরিশোধের সুযোগ আছে — বিস্তারিত অর্ডারের সময় নিশ্চিত করুন।</p>
        </div>
      </div>
    </section>
  );
}

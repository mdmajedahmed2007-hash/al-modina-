"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { products, bn, site } from "@/lib/site";
import { useStore, saveOrder, findOrder, Order } from "@/lib/store";

function useItems() {
  const { cart } = useStore();
  const items = cart.map((i) => ({ ...i, p: products.find((x) => x.slug === i.slug)! })).filter((i) => i.p);
  return { items, total: items.reduce((a, i) => a + i.p.price * i.qty, 0) };
}

export function CartClient() {
  const { items, total } = useItems();
  const { setQty, remove } = useStore();
  if (items.length === 0) return <div className="text-center py-16"><p className="text-lg text-navy/70">কার্ট খালি।</p><Link href="/shop" className="inline-block mt-5 bg-orange text-white font-bold px-7 py-3 rounded-full">কালেকশন দেখুন</Link></div>;
  return (
    <div className="grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2 space-y-3">
        {items.map(({ p, qty }) => (
          <div key={p.slug} className="flex gap-4 bg-white rounded-2xl p-3 border border-gold/25">
            <img src={p.img} alt={p.name} className="w-20 h-20 rounded-xl object-cover" />
            <div className="flex-1">
              <Link href={`/product/${p.slug}`} className="font-bold text-navy hover:text-orange">{p.name}</Link>
              <p className="text-gold font-bold">অফার মূল্য ৳{bn(p.price)}</p>
              <div className="flex items-center gap-2 mt-2">
                <button onClick={() => setQty(p.slug, qty - 1)} className="w-8 h-8 rounded-full bg-sand font-bold">−</button><span className="font-bold">{bn(qty)}</span>
                <button onClick={() => setQty(p.slug, qty + 1)} className="w-8 h-8 rounded-full bg-sand font-bold">+</button>
                <button onClick={() => remove(p.slug)} className="ml-auto text-red-600 font-semibold text-sm">মুছুন</button>
              </div>
            </div>
            <p className="font-display font-black text-navy">৳{bn(p.price * qty)}</p>
          </div>
        ))}
      </div>
      <aside className="bg-white rounded-2xl border border-gold/25 p-6 h-fit">
        <h3 className="font-display font-black text-xl text-navy">অর্ডার সারাংশ</h3>
        <div className="flex justify-between mt-4 font-bold text-lg"><span>মোট (অফার মূল্য)</span><span>৳{bn(total)}</span></div>
        <p className="text-sm text-navy/60 mt-2">ডেলিভারি চার্জ ও চূড়ান্ত দাম WhatsApp-এ নিশ্চিত হবে। ক্যাশ অন ডেলিভারি আছে।</p>
        <Link href="/checkout" className="block text-center mt-5 bg-orange text-white font-bold text-lg py-3.5 rounded-full hover:bg-navy transition">অর্ডার করুন →</Link>
      </aside>
    </div>
  );
}

export function CheckoutClient() {
  const { items, total } = useItems();
  const { clear } = useStore();
  const router = useRouter();
  const [form, setForm] = useState({ name: "", phone: "", address: "", note: "" });
  const [err, setErr] = useState("");
  if (items.length === 0) return <div className="text-center py-16"><p className="text-lg text-navy/70">কার্ট খালি — আগে পছন্দের থ্রিপিস যোগ করুন।</p><Link href="/shop" className="inline-block mt-5 bg-orange text-white font-bold px-7 py-3 rounded-full">কালেকশন দেখুন</Link></div>;
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !/^01[3-9]\d{8}$/.test(form.phone.trim()) || !form.address.trim()) { setErr("নাম, সঠিক ১১ ডিজিটের মোবাইল নম্বর ও ঠিকানা দিন।"); return; }
    const ref = "AM-2026-" + String(Math.floor(1000 + Math.random() * 9000));
    const order: Order = { ref, name: form.name, phone: form.phone, address: form.address, items: items.map((i) => ({ slug: i.slug, qty: i.qty })), total, date: new Date().toISOString() };
    saveOrder(order);
    const lines = items.map((i) => `• ${i.p.name} × ${i.qty} — ৳${i.p.price * i.qty}`).join("\n");
    const msg = `আসসালামু আলাইকুম, আল মদিনা থেকে অর্ডার করতে চাই।\nঅর্ডার নম্বর: ${ref}\n${lines}\nমোট (অফার মূল্য): ৳${total}\nনাম: ${form.name}\nমোবাইল: ${form.phone}\nঠিকানা: ${form.address}${form.note ? `\nনোট: ${form.note}` : ""}\nচূড়ান্ত দাম ও ডেলিভারি চার্জ নিশ্চিত করবেন।`;
    clear();
    window.open(site.wa(msg), "_blank");
    router.push(`/order-success?ref=${ref}`);
  };
  const inp = "w-full bg-white border border-gold/40 rounded-xl px-4 py-3 mt-1.5 focus:outline-none focus:border-orange";
  return (
    <div className="grid md:grid-cols-3 gap-8">
      <form onSubmit={submit} className="md:col-span-2 bg-white rounded-3xl border border-gold/25 p-6 md:p-8">
        <h2 className="font-display font-black text-2xl text-navy">ডেলিভারির তথ্য</h2>
        <div className="grid md:grid-cols-2 gap-4 mt-5">
          <label className="font-semibold text-navy">আপনার নাম<input className={inp} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="যেমন: ফাতেমা বেগম" /></label>
          <label className="font-semibold text-navy">মোবাইল নম্বর<input className={inp} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="01XXXXXXXXX" inputMode="tel" /></label>
        </div>
        <label className="font-semibold text-navy block mt-4">সম্পূর্ণ ঠিকানা<textarea className={inp} rows={3} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="বাসা/হোল্ডিং, রোড, এলাকা, জেলা" /></label>
        <label className="font-semibold text-navy block mt-4">নোট (ঐচ্ছিক)<input className={inp} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="রঙ/সাইজ নিয়ে কিছু বলার থাকলে" /></label>
        {err && <p className="mt-4 bg-red-50 text-red-700 font-semibold rounded-xl px-4 py-3">{err}</p>}
        <div className="mt-6 bg-sand/70 rounded-2xl p-4 text-navy/85 text-sm">
          <b>কীভাবে কাজ করে:</b> "WhatsApp-এ অর্ডার পাঠান" চাপলে আপনার অর্ডারটি আল মদিনার অফিসিয়াল WhatsApp ({site.phone})-এ মেসেজ আকারে যাবে। সেখানেই চূড়ান্ত দাম, স্টক ও ডেলিভারি চার্জ নিশ্চিত হবে। এটি ডেমো ওয়েবসাইট — অর্ডার নিশ্চিত হয় WhatsApp-এই।
        </div>
        <button className="w-full mt-5 bg-orange text-white font-bold text-lg py-4 rounded-full hover:bg-navy transition shadow-lg shadow-orange/30">WhatsApp-এ অর্ডার পাঠান →</button>
      </form>
      <aside className="bg-navy text-cream rounded-3xl p-6 h-fit">
        <h3 className="font-display font-black text-xl text-goldl">আপনার অর্ডার</h3>
        <ul className="mt-4 space-y-3">{items.map(({ p, qty }) => <li key={p.slug} className="flex justify-between gap-3"><span>{p.name} × {bn(qty)}</span><b>৳{bn(p.price * qty)}</b></li>)}</ul>
        <div className="border-t border-cream/20 mt-4 pt-4 flex justify-between font-bold text-lg"><span>মোট (অফার মূল্য)</span><span>৳{bn(total)}</span></div>
        <p className="text-cream/65 text-sm mt-3">ক্যাশ অন ডেলিভারি · বিকাশ শুধু {site.bkash.join(" / ")}</p>
      </aside>
    </div>
  );
}

export function SuccessClient() {
  const sp = useSearchParams();
  const ref = sp.get("ref") || "";
  const [order, setOrder] = useState<Order | undefined>();
  useEffect(() => { if (ref) setOrder(findOrder(ref)); }, [ref]);
  return (
    <div className="max-w-2xl mx-auto text-center">
      <div className="w-20 h-20 mx-auto bg-orange text-white text-4xl rounded-full grid place-items-center shadow-lg shadow-orange/40">✓</div>
      <h1 className="font-display font-black text-3xl md:text-4xl text-navy mt-6">অর্ডার তৈরি হয়েছে!</h1>
      <p className="text-navy/75 mt-3 text-lg">আপনার অর্ডার নম্বর <b className="text-orange">{ref || "—"}</b>। WhatsApp-এ মেসেজটি পাঠানো হলেই অর্ডার নিশ্চিত হবে — সেখানে চূড়ান্ত দাম ও ডেলিভারি চার্জ জানিয়ে দেওয়া হবে।</p>
      {order && (
        <div className="bg-white rounded-3xl border border-gold/25 p-6 mt-7 text-left">
          <ul className="space-y-2">{order.items.map((i) => { const p = products.find((x) => x.slug === i.slug); return p ? <li key={i.slug} className="flex justify-between"><span>{p.name} × {bn(i.qty)}</span><b>৳{bn(p.price * i.qty)}</b></li> : null; })}</ul>
          <div className="border-t border-sand mt-3 pt-3 flex justify-between font-bold"><span>মোট (অফার মূল্য)</span><span>৳{bn(order.total)}</span></div>
          <p className="text-sm text-navy/60 mt-2">{order.name} · {order.phone} · {order.address}</p>
        </div>
      )}
      <div className="flex flex-wrap justify-center gap-3 mt-8">
        <Link href={`/track-order?ref=${ref}`} className="bg-navy text-cream font-bold px-6 py-3 rounded-full">অর্ডার ট্র্যাক করুন</Link>
        <Link href="/shop" className="bg-orange text-white font-bold px-6 py-3 rounded-full">আরও কেনাকাটা</Link>
      </div>
      <p className="text-sm text-navy/55 mt-6">সতর্কতা: বিকাশ শুধু অফিসিয়াল নম্বরে — {site.bkash.join(" · ")}। অন্য নম্বরে টাকা পাঠাবেন না।</p>
    </div>
  );
}

export function TrackClient() {
  const sp = useSearchParams();
  const [ref, setRef] = useState(sp.get("ref") || "");
  const [order, setOrder] = useState<Order | null | undefined>(undefined);
  useEffect(() => { if (sp.get("ref")) setOrder(findOrder(sp.get("ref")!) || null); }, [sp]);
  return (
    <div className="max-w-2xl mx-auto">
      <form onSubmit={(e) => { e.preventDefault(); setOrder(findOrder(ref) || null); }} className="flex gap-2">
        <input value={ref} onChange={(e) => setRef(e.target.value)} placeholder="অর্ডার নম্বর — যেমন AM-2026-1234" className="flex-1 bg-white border border-gold/40 rounded-full px-5 py-3.5" />
        <button className="bg-orange text-white font-bold px-6 rounded-full">খুঁজুন</button>
      </form>
      {order === null && <p className="mt-6 bg-white border border-gold/25 rounded-2xl p-5 text-navy/75">এই নম্বরে এই ব্রাউজারে কোনো অর্ডার পাওয়া যায়নি। অর্ডারের অবস্থা জানতে অফিসিয়াল WhatsApp {site.phone}-এ অর্ডার নম্বরটি পাঠান।</p>}
      {order && (
        <div className="mt-6 bg-white border border-gold/25 rounded-3xl p-6">
          <p className="font-display font-black text-xl text-navy">অর্ডার {order.ref}</p>
          <p className="text-navy/65 text-sm mt-1">{new Date(order.date).toLocaleString("bn-BD")} · {order.name} · {order.phone}</p>
          <ul className="mt-4 space-y-2">{order.items.map((i) => { const p = products.find((x) => x.slug === i.slug); return p ? <li key={i.slug} className="flex justify-between"><span>{p.name} × {bn(i.qty)}</span><b>৳{bn(p.price * i.qty)}</b></li> : null; })}</ul>
          <div className="border-t border-sand mt-3 pt-3 flex justify-between font-bold"><span>মোট (অফার মূল্য)</span><span>৳{bn(order.total)}</span></div>
          <div className="flex items-center gap-2 mt-6 text-sm font-bold">
            <span className="bg-orange text-white px-3 py-1.5 rounded-full">অর্ডার তৈরি</span><span className="flex-1 h-1 bg-sand rounded" />
            <span className="bg-sand text-navy/60 px-3 py-1.5 rounded-full">WhatsApp-এ নিশ্চিতকরণ</span><span className="flex-1 h-1 bg-sand rounded" />
            <span className="bg-sand text-navy/60 px-3 py-1.5 rounded-full">ডেলিভারি</span>
          </div>
          <a href={site.wa(`আসসালামু আলাইকুম, আমার অর্ডার ${order.ref}-এর অবস্থা জানতে চাই।`)} target="_blank" rel="noreferrer" className="inline-block mt-6 bg-navy text-cream font-bold px-6 py-3 rounded-full">WhatsApp-এ অবস্থা জানুন</a>
        </div>
      )}
    </div>
  );
}

"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { products, collections } from "@/lib/site";
import { Card } from "./ui";
import { useStore } from "@/lib/store";

export default function ShopClient({ fixedCollection }: { fixedCollection?: string }) {
  const sp = useSearchParams();
  const { wish } = useStore();
  const [col, setCol] = useState(fixedCollection || "all");
  const [color, setColor] = useState("all");
  const [sort, setSort] = useState("pop");
  const [q, setQ] = useState("");
  const wishOnly = sp.get("wish") === "1";
  const colors = Array.from(new Set(products.map((p) => p.color)));
  const list = useMemo(() => {
    let l = products.filter((p) => (col === "all" || p.collection === col) && (color === "all" || p.color === color) && (!wishOnly || wish.includes(p.slug)) && (q === "" || p.name.includes(q)));
    if (sort === "low") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "high") l = [...l].sort((a, b) => b.price - a.price);
    return l;
  }, [col, color, sort, q, wishOnly, wish]);
  const sel = "bg-white border border-gold/40 rounded-full px-4 py-2.5 font-semibold text-navy";
  return (
    <div>
      <div className="flex flex-wrap gap-2.5 items-center">
        {!fixedCollection && (
          <div className="flex flex-wrap gap-2">
            {[{ slug: "all", name: "সব" }, ...collections].map((c) => (
              <button key={c.slug} onClick={() => setCol(c.slug)} className={`px-4 py-2.5 rounded-full font-bold transition ${col === c.slug ? "bg-navy text-goldl" : "bg-white text-navy border border-gold/40 hover:border-orange"}`}>{c.name}</button>
            ))}
          </div>
        )}
        <select value={color} onChange={(e) => setColor(e.target.value)} className={sel} aria-label="রঙ"><option value="all">সব রঙ</option>{colors.map((c) => <option key={c} value={c}>{c}</option>)}</select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className={sel} aria-label="সাজান"><option value="pop">জনপ্রিয় আগে</option><option value="low">দাম: কম থেকে বেশি</option><option value="high">দাম: বেশি থেকে কম</option></select>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="খুঁজুন… যেমন: বাটিক" className="bg-white border border-gold/40 rounded-full px-4 py-2.5 flex-1 min-w-[160px]" />
      </div>
      {wishOnly && <p className="mt-4 font-bold text-orange">♥ আপনার পছন্দের তালিকা</p>}
      {list.length === 0 ? <p className="text-center text-navy/70 py-16 text-lg">কিছু পাওয়া যায়নি। ফিল্টার বদলে দেখুন।</p> :
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-7">{list.map((p) => <Card key={p.slug} p={p} />)}</div>}
      <p className="text-sm text-navy/60 mt-6">দাম পেজে প্রকাশিত অফার মূল্য; চূড়ান্ত দাম ও স্টক অর্ডারের সময় WhatsApp-এ নিশ্চিত হবে।</p>
    </div>
  );
}

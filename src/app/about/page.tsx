import Link from "next/link";
import { site } from "@/lib/site";
import { TrustBand } from "@/components/ui";
export const metadata = { title: "আমাদের সম্পর্কে — আল মদিনা" };
export default function About() {
  return <>
    <section className="relative">
      <img src="/images/cover.jpg" alt="আল মদিনা" className="w-full h-64 md:h-96 object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-deep/85 to-transparent flex items-end">
        <div className="max-w-7xl mx-auto px-4 pb-8 w-full text-cream">
          <h1 className="font-display font-black text-4xl md:text-6xl">আল মদিনা</h1>
          <p className="text-goldl font-bold text-lg mt-1">{site.tagline}</p>
        </div>
      </div>
    </section>
    <section className="max-w-4xl mx-auto px-4 py-14">
      <p className="text-lg text-navy/85 leading-relaxed">আল মদিনা মানসম্মত থ্রিপিস ও ড্রেস কালেকশনের বিশ্বস্ত নাম। ফেসবুকে আমাদের {site.followers} ফলোয়ার প্রতিদিন নতুন কালেকশনের লাইভ ও রিলস দেখে অর্ডার করেন। বিন হামিদ, গুলরঙ প্রিমিয়াম, বাটিকসহ নানা ডিজাইনের থ্রিপিস খুচরা ও পাইকারী — দুইভাবেই পাওয়া যায়।</p>
      <div className="grid grid-cols-3 gap-4 mt-10 text-center">
        {[["৫৫৫ হাজার+", "ফলোয়ার"], ["৳৭৫০ থেকে", "অফার মূল্য"], ["খুচরা + পাইকারী", "দুই সুবিধাই"]].map(([a, b]) => (
          <div key={b} className="bg-white rounded-2xl border border-gold/30 p-5"><p className="font-display font-black text-xl md:text-3xl text-navy">{a}</p><p className="text-navy/60 mt-1">{b}</p></div>
        ))}
      </div>
      <blockquote className="mt-10 bg-navy text-cream rounded-3xl p-8 text-center">
        <p className="font-display font-black text-2xl md:text-3xl text-goldl">"Shopping improves your self-esteem"</p>
        <p className="mt-3 text-cream/75">নিরাপদ ক্যাশ অন ডেলিভারিতে ঘরে বসেই পছন্দের ড্রেস পেয়ে যান।</p>
      </blockquote>
      <div className="text-center mt-10"><Link href="/shop" className="inline-block bg-orange text-white font-bold text-lg px-8 py-3.5 rounded-full hover:bg-navy transition">কালেকশন দেখুন</Link></div>
    </section>
    <TrustBand />
  </>;
}

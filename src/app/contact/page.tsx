import { site } from "@/lib/site";
export const metadata = { title: "যোগাযোগ — আল মদিনা" };
export default function Contact() {
  const cards = [
    { t: "WhatsApp-এ অর্ডার", d: site.phone, href: site.wa("আসসালামু আলাইকুম, আল মদিনা থেকে অর্ডার করতে চাই।"), cta: "মেসেজ পাঠান" },
    { t: "কল করুন", d: site.phone, href: `tel:+${site.phoneIntl}`, cta: "কল করুন" },
    { t: "Messenger", d: "ফেসবুক পেজে মেসেজ", href: site.messenger, cta: "মেসেজ করুন" },
    { t: "ইমেইল", d: site.email, href: `mailto:${site.email}`, cta: "ইমেইল পাঠান" },
    { t: "ফেসবুক পেজ", d: "প্রতিদিন নতুন কালেকশন", href: site.facebook, cta: "পেজ দেখুন" },
  ];
  return <section className="max-w-5xl mx-auto px-4 py-12">
    <p className="text-orange font-bold">যোগাযোগ</p>
    <h1 className="font-display font-black text-4xl md:text-5xl text-navy mt-1">আমাদের সাথে কথা বলুন</h1>
    <div className="grid md:grid-cols-2 gap-4 mt-9">
      {cards.map((c) => (
        <a key={c.t} href={c.href} target="_blank" rel="noreferrer" className="bg-white rounded-3xl border border-gold/30 p-6 hover:shadow-xl hover:-translate-y-0.5 transition">
          <p className="text-gold font-bold text-sm">{c.t}</p>
          <p className="font-display font-black text-2xl text-navy mt-1 break-all">{c.d}</p>
          <span className="inline-block mt-3 bg-orange text-white text-sm font-bold px-4 py-1.5 rounded-full">{c.cta} →</span>
        </a>
      ))}
      <div className="bg-navy text-cream rounded-3xl p-6">
        <p className="text-goldl font-bold text-sm">দোকানের ঠিকানা (পেজে দেওয়া)</p>
        <p className="font-display font-black text-2xl mt-1">{site.address}</p>
        <p className="text-cream/65 text-sm mt-2">যাওয়ার আগে ফোনে নিশ্চিত হয়ে নিন। অনলাইনে অর্ডারই সবচেয়ে সহজ।</p>
      </div>
    </div>
    <div className="mt-8 bg-deep text-cream rounded-3xl p-7">
      <p className="text-orange font-bold">⚠ অফিসিয়াল নম্বর সতর্কতা</p>
      <p className="mt-2 text-cream/85">বিকাশ শুধু এই দুটি নম্বরে: <b className="text-goldl">{site.bkash.join(" · ")}</b>। আল মদিনার নামে অন্য নম্বর থেকে টাকা চাইলে পাঠাবেন না।</p>
    </div>
  </section>;
}

import { notFound } from "next/navigation";
import { site } from "@/lib/site";
const pages: Record<string, { title: string; body: string[] }> = {
  delivery: { title: "ডেলিভারি তথ্য", body: ["আল মদিনায় নিরাপদ ক্যাশ অন ডেলিভারি সুবিধা আছে — পণ্য হাতে পেয়ে মূল্য পরিশোধ করতে পারবেন।", "ডেলিভারি চার্জ, এলাকা ও সময় অর্ডারের সময় অফিসিয়াল WhatsApp-এ নিশ্চিত করা হবে, কারণ এলাকাভেদে চার্জ আলাদা হতে পারে।", `অর্ডার ও যেকোনো প্রশ্নে WhatsApp করুন: ${site.phone}`] },
  returns: { title: "রিটার্ন ও এক্সচেঞ্জ", body: ["পণ্যে কোনো সমস্যা থাকলে ডেলিভারি পাওয়ার পর যত দ্রুত সম্ভব অফিসিয়াল WhatsApp-এ ছবিসহ জানান।", "রিটার্ন/এক্সচেঞ্জের শর্ত অর্ডারের সময় WhatsApp-এ নিশ্চিত করে নিন — এখানে অনুমানভিত্তিক কোনো প্রতিশ্রুতি দেওয়া হচ্ছে না।", `যোগাযোগ: ${site.phone}`] },
  privacy: { title: "প্রাইভেসি নীতি", body: ["অর্ডারের জন্য দেওয়া নাম, মোবাইল নম্বর ও ঠিকানা শুধু অর্ডার পৌঁছে দেওয়ার কাজেই ব্যবহার করা হয়।", "এই ডেমো ওয়েবসাইটে অর্ডারের তথ্য আপনার ব্রাউজারেই থাকে এবং WhatsApp মেসেজ আকারে দোকানে যায়; কোনো আলাদা সার্ভারে সংরক্ষণ করা হয় না।", `প্রশ্ন থাকলে ইমেইল করুন: ${site.email}`] },
};
export function generateStaticParams() { return Object.keys(pages).map((slug) => ({ slug })); }
export default function Policy({ params }: { params: { slug: string } }) {
  const p = pages[params.slug];
  if (!p) notFound();
  return <section className="max-w-3xl mx-auto px-4 py-14">
    <h1 className="font-display font-black text-4xl text-navy">{p!.title}</h1>
    <div className="mt-7 space-y-4">{p!.body.map((t) => <p key={t} className="bg-white rounded-2xl border border-gold/25 p-5 text-navy/85 text-lg leading-relaxed">{t}</p>)}</div>
  </section>;
}

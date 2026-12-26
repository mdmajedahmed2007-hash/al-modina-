import { Suspense } from "react";
import ShopClient from "@/components/shop-client";
export const metadata = { title: "সব কালেকশন — আল মদিনা" };
export default function Shop() {
  return <section className="max-w-7xl mx-auto px-4 py-12">
    <p className="text-orange font-bold">আল মদিনা শপ</p>
    <h1 className="font-display font-black text-4xl md:text-5xl text-navy mt-1 mb-8">সব থ্রিপিস কালেকশন</h1>
    <Suspense><ShopClient /></Suspense>
  </section>;
}

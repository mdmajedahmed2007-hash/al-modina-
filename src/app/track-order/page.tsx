import { Suspense } from "react";
import { TrackClient } from "@/components/flow-client";
export const metadata = { title: "অর্ডার ট্র্যাক — আল মদিনা" };
export default function Track() { return <section className="max-w-7xl mx-auto px-4 py-12"><h1 className="font-display font-black text-4xl text-navy mb-8 text-center">অর্ডার ট্র্যাক করুন</h1><Suspense><TrackClient /></Suspense></section>; }

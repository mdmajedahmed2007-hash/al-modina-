import { CartClient } from "@/components/flow-client";
export const metadata = { title: "কার্ট — আল মদিনা" };
export default function Cart() { return <section className="max-w-7xl mx-auto px-4 py-12"><h1 className="font-display font-black text-4xl text-navy mb-8">আপনার কার্ট</h1><CartClient /></section>; }

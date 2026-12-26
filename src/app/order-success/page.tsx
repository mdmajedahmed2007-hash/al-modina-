import { Suspense } from "react";
import { SuccessClient } from "@/components/flow-client";
export const metadata = { title: "অর্ডার সফল — আল মদিনা" };
export default function Success() { return <section className="max-w-7xl mx-auto px-4 py-14"><Suspense><SuccessClient /></Suspense></section>; }

import { notFound } from "next/navigation";
import { products } from "@/lib/site";
import ProductClient from "@/components/product-client";
export function generateStaticParams() { return products.map((p) => ({ slug: p.slug })); }
export default function Product({ params }: { params: { slug: string } }) {
  const p = products.find((x) => x.slug === params.slug);
  if (!p) notFound();
  return <ProductClient p={p!} />;
}

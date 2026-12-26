import "./globals.css";
import { Noto_Serif_Bengali, Hind_Siliguri } from "next/font/google";
import { StoreProvider } from "@/lib/store";
import { Header, Footer, Drawer, BottomNav } from "@/components/ui";
const display = Noto_Serif_Bengali({ subsets: ["bengali"], weight: ["700", "900"], variable: "--font-display" });
const body = Hind_Siliguri({ subsets: ["bengali"], weight: ["400", "600", "700"] });
export const metadata = { title: "আল মদিনা — মানসম্মত থ্রিপিস ও ড্রেস কালেকশন", description: "আপনার পছন্দ, আমাদের অঙ্গীকার। বিন হামিদ, গুলরঙ প্রিমিয়াম ও বাটিক থ্রিপিস, নিরাপদ ক্যাশ অন ডেলিভারি।" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="bn"><body className={`${body.className} ${display.variable}`}><StoreProvider><Header /><main>{children}</main><Footer /><Drawer /><BottomNav /></StoreProvider></body></html>;
}

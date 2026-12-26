export const site = {
  name: "আল মদিনা",
  tagline: "আপনার পছন্দ, আমাদের অঙ্গীকার",
  sub: "মানসম্মত থ্রিপিস ও ড্রেস কালেকশন",
  followers: "৫৫৫ হাজার+",
  phone: "01752-540118",
  phoneIntl: "8801752540118",
  bkash: ["01752-540118", "01984-663392"],
  email: "remon4378@gmail.com",
  facebook: "https://www.facebook.com/p/%E0%A6%86%E0%A6%B2-%E0%A6%AE%E0%A6%A6%E0%A6%BF%E0%A6%A8%E0%A6%BE-100063695312824/",
  messenger: "https://m.me/100063695312824",
  address: "শরীয়তপুর, ডামুড্যা, মুন্সি সুপার মার্কেট",
  wa: (msg: string) => `https://wa.me/8801752540118?text=${encodeURIComponent(msg)}`,
};
export const bn = (n: number) => n.toLocaleString("bn-BD");
export type Product = { slug: string; name: string; collection: string; price: number; img: string; color: string; desc: string; best?: boolean };
export const collections = [
  { slug: "bin-hamid", name: "বিন হামিদ কালেকশন", en: "Bin Hamid", note: "নতুন বিন হামিদ কালেকশন — প্রতিদিনের জন্য রঙিন ফ্লোরাল থ্রিপিস", img: "/images/magenta-pink.jpg" },
  { slug: "gulrang-premium", name: "গুলরঙ প্রিমিয়াম", en: "Gulrang Premium", note: "Gulrang Premium Collection — উজ্জ্বল রঙ, নরম ফিনিশ", img: "/images/yellow-floral.jpg" },
  { slug: "batik", name: "বাটিক কালেকশন", en: "Batik", note: "ঐতিহ্যবাহী বাটিক প্রিন্টের থ্রিপিস", img: "/images/blue-batik.jpg" },
  { slug: "premium", name: "প্রিমিয়াম কালেকশন", en: "Premium", note: "বিশেষ দিনের জন্য সেরা মানের প্রিমিয়াম ড্রেস", img: "/images/cream-floral.jpg" },
];
export const products: Product[] = [
  { slug: "magenta-floral", name: "ম্যাজেন্টা ফ্লোরাল থ্রিপিস", collection: "bin-hamid", price: 900, img: "/images/magenta-pink.jpg", color: "ম্যাজেন্টা", desc: "গাঢ় ম্যাজেন্টা জমিনে ক্রিম ফুল ও ঐতিহ্যবাহী বর্ডার প্রিন্ট। বিন হামিদ কালেকশনের জনপ্রিয় ডিজাইন।", best: true },
  { slug: "purple-floral", name: "বেগুনি ফ্লোরাল থ্রিপিস", collection: "bin-hamid", price: 850, img: "/images/purple.jpg", color: "বেগুনি", desc: "বেগুনি জমিনে ফুলের ছাপ — প্রতিদিনের আরামদায়ক পরার জন্য।" },
  { slug: "blue-pink-floral", name: "নীল-গোলাপি ফ্লোরাল থ্রিপিস", collection: "bin-hamid", price: 900, img: "/images/blue-pink-floral.jpg", color: "নীল", desc: "নীল আর গোলাপির মিষ্টি কম্বিনেশনে ফ্লোরাল প্রিন্ট থ্রিপিস।", best: true },
  { slug: "orange-floral", name: "কমলা ফ্লোরাল থ্রিপিস", collection: "bin-hamid", price: 750, img: "/images/orange.jpg", color: "কমলা", desc: "উজ্জ্বল কমলা রঙের প্রাণবন্ত ফ্লোরাল ডিজাইন, অফার মূল্যে।" },
  { slug: "yellow-pink", name: "হলুদ-গোলাপি থ্রিপিস", collection: "bin-hamid", price: 850, img: "/images/yellow-pink.jpg", color: "হলুদ", desc: "হলুদ জমিনে গোলাপি ফুলের ছাপ, হালকা ও আরামদায়ক।" },
  { slug: "yellow-striped", name: "হলুদ স্ট্রাইপ থ্রিপিস", collection: "bin-hamid", price: 750, img: "/images/yellow-striped.jpg", color: "হলুদ", desc: "স্ট্রাইপ প্যাটার্নের স্মার্ট ক্যাজুয়াল থ্রিপিস।" },
  { slug: "blue-batik", name: "নীল বাটিক থ্রিপিস", collection: "batik", price: 1100, img: "/images/blue-batik.jpg", color: "নীল", desc: "ঐতিহ্যবাহী বাটিক প্রিন্ট, গাঢ় নীল জমিনে হাতে-ছাপের আবহ।", best: true },
  { slug: "mauve-batik", name: "মোভ বাটিক থ্রিপিস", collection: "batik", price: 1100, img: "/images/mauve.jpg", color: "মোভ", desc: "নরম মোভ রঙের বাটিক ডিজাইন, মার্জিত লুকের জন্য।" },
  { slug: "yellow-gulrang", name: "হলুদ গুলরঙ প্রিমিয়াম থ্রিপিস", collection: "gulrang-premium", price: 1200, img: "/images/yellow-floral.jpg", color: "হলুদ", desc: "Gulrang Premium Collection-এর উজ্জ্বল হলুদ ফ্লোরাল।", best: true },
  { slug: "yellow-green-lace", name: "হলুদ-সবুজ লেস থ্রিপিস", collection: "gulrang-premium", price: 1200, img: "/images/yellow-green-lace.jpg", color: "সবুজ", desc: "লেস ডিটেইলসহ হলুদ-সবুজ প্রিমিয়াম ডিজাইন।" },
  { slug: "cream-premium", name: "ক্রিম প্রিমিয়াম থ্রিপিস", collection: "premium", price: 2250, img: "/images/cream-floral.jpg", color: "ক্রিম", desc: "ক্রিম জমিনে সূক্ষ্ম ফ্লোরাল — প্রিমিয়াম কালেকশনের সেরা পছন্দ।", best: true },
  { slug: "red-premium", name: "লাল প্রিমিয়াম থ্রিপিস", collection: "premium", price: 1390, img: "/images/red.jpg", color: "লাল", desc: "গাঢ় লাল রঙের আকর্ষণীয় প্রিমিয়াম ডিজাইন।" },
];
export const colName = (s: string) => collections.find((c) => c.slug === s)?.name || s;

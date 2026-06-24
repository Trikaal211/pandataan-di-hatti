export interface SweetItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  details: string;
  tag: string;
  priceNum: number;
}

export const SWEETS_DATA: SweetItem[] = [
  {
    id: "pure-besan",
    name: "Pure Besan (Gram Flour)",
    description: "Superfine stone-ground Chana Dal, famous for its rich yellow color, nutty aroma, and unmatched purity.",
    price: "₹180 / kg",
    priceNum: 180,
    image: "/assets/pure_besan.webp",
    details: "Milled slowly in traditional stone chakkis to preserve natural oils and intense roasted aroma. Sourced from small local farms in Himachal Pradesh, trusted by mothers for seven decades.",
    tag: "Purity Sourced"
  },
  {
    id: "besan-laddu",
    name: "Desi Ghee Besan Laddu",
    description: "Hand-rolled golden spheres of roasted pure Besan, loaded with A2 Desi Ghee, chopped almonds, and cardamom.",
    price: "₹650 / kg",
    priceNum: 650,
    image: "/assets/besan_laddu.webp",
    details: "Our absolute signature creation. Roasted slowly over hours, then bound together with hand-churned A2 cow Desi Ghee. Every bite is an experience of nostalgic luxury.",
    tag: "Legendary Sweet"
  },
  {
    id: "traditional-barfi",
    name: "Traditional Barfi",
    description: "Rich, slow-reduced milk solids (khoya) sweetened delicately and adorned with premium silver leaf (vark).",
    price: "₹550 / kg",
    priceNum: 550,
    image: "/assets/traditional_barfi.webp",
    details: "Prepared in copper vessels using fresh cow milk sourced daily from local farmers. Delicately scented with organic cardamom, presenting a smooth, melt-in-mouth texture.",
    tag: "Heritage Recipe"
  },
  {
    id: "namkeen-mixture",
    name: "Traditional Namkeen",
    description: "A crunchy, savory blend of gram flour sev, roasted peanuts, curry leaves, and a secret recipe of mountain spices.",
    price: "₹320 / kg",
    priceNum: 320,
    image: "/assets/namkeen_mixture.webp",
    details: "The perfect tea-time savory. Fried in clean, premium oil and tossed with hand-ground mountain spices. Offers a balance of salt, spice, and authentic crispiness.",
    tag: "Local Savory"
  },
  {
    id: "til-laddu",
    name: "Til Laddu",
    description: "Classic sweet specialty made with sesame seeds, melted local jaggery, and crushed peanuts.",
    price: "₹400 / kg",
    priceNum: 400,
    image: "/assets/til_laddu.webp",
    details: "Traditionally press-rolled using white sesame seeds and premium jaggery. Rich in nutrients and packed with winter warmth, crafted according to ancient family rules.",
    tag: "Festive Joy"
  },
  {
    id: "gulab-jamun",
    name: "Shahi Gulab Jamun",
    description: "Soft milk-solids dumplings glistening in hot rose-cardamom syrup, fried in pure A2 Desi Ghee.",
    price: "₹450 / kg",
    priceNum: 450,
    image: "/assets/gulab_jamun.webp",
    details: "Made from fresh local cow milk reduced slowly to khoya, hand-kneaded, and slow-fried in warm Desi Ghee. Once golden, they are soaked in organic rose-saffron syrup, filling our shop with a comforting cardamom aroma.",
    tag: "Royal Delicacy"
  }
];

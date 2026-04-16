export type Product = {
  id: string;
  name: string;
  category: "beef" | "chicken" | "lamb" | "boerewors" | "pork" | "specials";
  price: number;
  priceUnit: string;
  weightOptions: string[];
  image: string;
  description: string;
  isSpecial: boolean;
  originalPrice?: number;
  isLimitedStock?: boolean;
  badge?: string;
};

export type Testimonial = {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
};

export type Special = {
  id: string;
  title: string;
  description: string;
  originalPrice: number;
  salePrice: number;
  image: string;
  validUntil: string;
  badge: string;
  isLimitedStock: boolean;
};

export const products: Product[] = [
  {
    id: "1",
    name: "Prime Ribeye Steak",
    category: "beef",
    price: 189,
    priceUnit: "per kg",
    weightOptions: ["250g", "400g", "500g", "1kg"],
    image: "https://images.unsplash.com/photo-1558030006-450675393462?w=600&q=80",
    description: "Perfectly marbled, dry-aged for 21 days. The king of steaks.",
    isSpecial: false,
    badge: "Best Seller",
  },
  {
    id: "2",
    name: "Beef Sirloin",
    category: "beef",
    price: 149,
    priceUnit: "per kg",
    weightOptions: ["300g", "500g", "750g", "1kg"],
    image: "https://images.unsplash.com/photo-1690983330536-3b0089d07cf9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmVlZnxlbnwwfHwwfHx8MA%3D%3D",
    description: "Lean, tender sirloin cut. Perfect for braai or pan searing.",
    isSpecial: false,
  },
  {
    id: "3",
    name: "T-Bone Steak",
    category: "beef",
    price: 169,
    priceUnit: "per kg",
    weightOptions: ["400g", "600g", "800g"],
    image: "https://images.unsplash.com/photo-1615937657715-bc7b4b7962c1?w=600&q=80",
    description: "Two cuts in one — tenderloin and sirloin. Braai-ready.",
    isSpecial: false,
  },
  {
    id: "4",
    name: "Beef Mince (Lean)",
    category: "beef",
    price: 89,
    priceUnit: "per kg",
    weightOptions: ["500g", "1kg", "2kg"],
    image: "https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?w=600&q=80",
    description: "Freshly ground daily. Less than 10% fat. Perfect for burgers.",
    isSpecial: false,
  },
  {
    id: "5",
    name: "Braai Pack (Chicken)",
    category: "chicken",
    price: 79,
    priceUnit: "per pack",
    weightOptions: ["1kg", "2kg"],
    image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=600&q=80",
    description: "Marinated chicken pieces, braai-ready. Family favourite.",
    isSpecial: true,
    originalPrice: 99,
    isLimitedStock: true,
    badge: "Weekly Special",
  },
  {
    id: "6",
    name: "Free-Range Chicken Breast",
    category: "chicken",
    price: 95,
    priceUnit: "per kg",
    weightOptions: ["500g", "1kg", "2kg"],
    image: "https://images.unsplash.com/photo-1682991136736-a2b44623eeba?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y2hpY2tlbiUyMGJyZWFzdHxlbnwwfHwwfHx8MA%3D%3D",
    description: "Locally sourced free-range chicken breast. Hormone-free.",
    isSpecial: false,
  },
  {
    id: "7",
    name: "Whole Chicken",
    category: "chicken",
    price: 69,
    priceUnit: "each",
    weightOptions: ["Small (±1.2kg)", "Medium (±1.6kg)", "Large (±2kg)"],
    image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=600&q=80",
    description: "Fresh whole chicken. Perfect for roasting or cutting up.",
    isSpecial: false,
  },
  {
    id: "8",
    name: "Karoo Lamb Chops",
    category: "lamb",
    price: 189,
    priceUnit: "per kg",
    weightOptions: ["500g", "1kg"],
    image: "https://images.unsplash.com/photo-1692106914406-093b0df73a10?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bGFtYiUyMGNob3BzfGVufDB8fDB8fHww",
    description: "Authentic Karoo lamb chops. Grass-fed. Rich, natural flavour.",
    isSpecial: false,
    badge: "Premium",
  },
  {
    id: "9",
    name: "Lamb Leg (Bone-In)",
    category: "lamb",
    price: 159,
    priceUnit: "per kg",
    weightOptions: ["1.5kg", "2kg", "2.5kg"],
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80",
    description: "Slow-roast perfection. Karoo lamb at its finest.",
    isSpecial: false,
  },
  {
    id: "10",
    name: "Traditional Boerewors",
    category: "boerewors",
    price: 99,
    priceUnit: "per kg",
    weightOptions: ["500g", "1kg", "2kg", "5kg"],
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80",
    description: "Made in-house daily. Beef and pork blend, house spice mix.",
    isSpecial: false,
    badge: "In-House Made",
  },
  {
    id: "11",
    name: "Cheese & Jalapeño Boerewors",
    category: "boerewors",
    price: 115,
    priceUnit: "per kg",
    weightOptions: ["500g", "1kg"],
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80",
    description: "A twist on the classic. Loaded with cheddar and jalapeño.",
    isSpecial: true,
    originalPrice: 129,
    badge: "New",
  },
  {
    id: "12",
    name: "Pork Ribs (Baby Back)",
    category: "pork",
    price: 129,
    priceUnit: "per kg",
    weightOptions: ["500g", "1kg", "Full Rack"],
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80",
    description: "Slow-cooked tenderness. Fall-off-the-bone guaranteed.",
    isSpecial: false,
  },
];

export const specials: Special[] = [
  {
    id: "s1",
    title: "Braai Pack Bundle",
    description: "1kg Boerewors + 1kg Chicken Pieces + 500g Beef Patties",
    originalPrice: 279,
    salePrice: 199,
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80",
    validUntil: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    badge: "Save R80",
    isLimitedStock: true,
  },
  {
    id: "s2",
    title: "Weekend Ribeye Special",
    description: "2x Prime Ribeye (250g each) — dry-aged 21 days",
    originalPrice: 189,
    salePrice: 149,
    image: "https://images.unsplash.com/photo-1558030006-450675393462?w=800&q=80",
    validUntil: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    badge: "Weekend Only",
    isLimitedStock: true,
  },
  {
    id: "s3",
    title: "Family Chicken Pack",
    description: "2x Whole Chickens + 1kg Marinated Breast",
    originalPrice: 233,
    salePrice: 179,
    image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=800&q=80",
    validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    badge: "Save R54",
    isLimitedStock: false,
  },
  {
    id: "s4",
    title: "Karoo Lamb Chops Deal",
    description: "1kg Karoo Lamb Chops — grass-fed, fresh cut",
    originalPrice: 189,
    salePrice: 159,
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80",
    validUntil: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    badge: "Save R30",
    isLimitedStock: true,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Sipho Dlamini",
    location: "Vanderbijlpark",
    text: "Best boerewors I have ever had. Made in-house, fresh every morning. My braai is never the same without it.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Anneke van der Berg",
    location: "Alberton",
    text: "I have been coming here for 12 years. The quality never drops. Karoo lamb chops are exceptional.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Thabo Mokoena",
    location: "Soweto",
    text: "Order via WhatsApp every Friday. Always fresh, always on time. The ribeye is world-class.",
    rating: 5,
  },
  {
    id: "t4",
    name: "Maria Santos",
    location: "Roodepoort",
    text: "My family orders the braai packs every weekend. Excellent value, premium quality. Will not go anywhere else.",
    rating: 5,
  },
];

export const categories = [
  {
    id: "beef",
    name: "Beef",
    tagline: "Dry-Aged & Premium",
    image: "https://images.unsplash.com/photo-1558030006-450675393462?w=600&q=80",
    count: 12,
  },
  {
    id: "chicken",
    name: "Chicken",
    tagline: "Free-Range & Fresh",
    image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=600&q=80",
    count: 8,
  },
  {
    id: "lamb",
    name: "Lamb",
    tagline: "Karoo Sourced",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80",
    count: 6,
  },
  {
    id: "boerewors",
    name: "Boerewors",
    tagline: "In-House Daily",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80",
    count: 5,
  },
  {
    id: "pork",
    name: "Pork",
    tagline: "Slow-Cook Ready",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80",
    count: 7,
  },
  {
    id: "specials",
    name: "Specials",
    tagline: "Limited Time",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80",
    count: 4,
  },
];

export const whatsappNumber = "27810001234";

export function buildWhatsAppLink(productName?: string): string {
  const base = `https://wa.me/${whatsappNumber}`;
  if (!productName) {
    return `${base}?text=${encodeURIComponent("Hi, I'd like to place an order.")}`;
  }
  return `${base}?text=${encodeURIComponent(`Hi, I'd like to order: ${productName}. Please advise on availability and delivery.`)}`;
}

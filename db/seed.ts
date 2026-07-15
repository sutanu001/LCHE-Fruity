import { getDb } from "../api/queries/connection";
import { categories, products } from "./schema";

async function seed() {
  const db = getDb();

  // Seed categories
  const cats = await db.insert(categories).values([
    { name: "Cream", slug: "cream", description: "Rich moisturizing creams for daily skincare" },
    { name: "Essence", slug: "essence", description: "Concentrated essences for targeted treatment" },
    { name: "Scrub", slug: "scrub", description: "Exfoliating scrubs for smooth skin" },
    { name: "Toner", slug: "toner", description: "Refreshing toners for balanced skin" },
  ]);

  console.log("Categories seeded:", cats);

  // Seed products
  const prods = await db.insert(products).values([
    {
      name: "LCHE Orange Scrub",
      slug: "lche-orange-scrub",
      description: "A luxurious orange body scrub made with natural fruit extracts. Gently exfoliates dead skin cells while nourishing your skin with vitamin C and natural oils.",
      shortDescription: "Natural orange exfoliating scrub",
      price: "45.00",
      compareAtPrice: "60.00",
      image: "/product-scrub.png",
      images: JSON.stringify(["/product-scrub.png", "/hero-jar.png"]),
      categoryId: 3,
      sku: "LCHE-SCRB-001",
      inventory: 100,
      featured: 1,
      tags: JSON.stringify(["exfoliating", "orange", "vitamin-c", "natural"]),
      benefits: JSON.stringify(["Smoothens skin", "Removes dead cells", "Brightens complexion", "Natural fragrance"]),
      ingredients: "Orange Extract, Sugar Crystals, Coconut Oil, Vitamin E, Glycerin",
      volume: "200ml",
    },
    {
      name: "THEOBROMA Vitamin B3 Serum",
      slug: "theobroma-vitamin-b3-serum",
      description: "Advanced vitamin B3 serum with Theobroma cacao extract. Recell Whitening technology for naturally beautiful skin. Reduces dark spots and evens skin tone.",
      shortDescription: "Advanced whitening serum with Vitamin B3",
      price: "65.00",
      compareAtPrice: "85.00",
      image: "/theobroma-bottle.png",
      images: JSON.stringify(["/theobroma-bottle.png"]),
      categoryId: 2,
      sku: "THEO-ESS-001",
      inventory: 75,
      featured: 1,
      tags: JSON.stringify(["whitening", "vitamin-b3", "serum", "theobroma"]),
      benefits: JSON.stringify(["Recell Whitening", "Evens skin tone", "Reduces dark spots", "Naturally beautiful skin"]),
      ingredients: "Niacinamide (Vitamin B3), Theobroma Cacao Extract, Hyaluronic Acid, Glycerin",
      volume: "50ml",
    },
    {
      name: "LCHE Cheesy Cream",
      slug: "lche-cheesy-cream",
      description: "Ultra-hydrating cream with a unique cheesy texture that melts into your skin. Provides 24-hour moisture lock with natural fruit enzymes.",
      shortDescription: "Ultra-hydrating moisturizing cream",
      price: "55.00",
      compareAtPrice: "70.00",
      image: "/product-cream.png",
      images: JSON.stringify(["/product-cream.png"]),
      categoryId: 1,
      sku: "LCHE-CRM-001",
      inventory: 120,
      featured: 1,
      tags: JSON.stringify(["moisturizing", "cream", "24h-hydration", "fruit-enzymes"]),
      benefits: JSON.stringify(["24-hour hydration", "Melts into skin", "Lightens dark parts", "Smoothens skin"]),
      ingredients: "Shea Butter, Fruit Enzymes, Hyaluronic Acid, Vitamin E, Jojoba Oil",
      volume: "100ml",
    },
    {
      name: "LCHE Fruit Essence",
      slug: "lche-fruit-essence",
      description: "Concentrated fruit essence with 3-fold whitening action. Lightweight formula penetrates deep into skin layers for visible radiance.",
      shortDescription: "3-fold whitening fruit essence",
      price: "58.00",
      compareAtPrice: "75.00",
      image: "/product-essence.png",
      images: JSON.stringify(["/product-essence.png"]),
      categoryId: 2,
      sku: "LCHE-ESS-001",
      inventory: 90,
      featured: 1,
      tags: JSON.stringify(["essence", "whitening", "fruit-extract", "radiance"]),
      benefits: JSON.stringify(["3-fold whitening", "Deep penetration", "Visible radiance", "Lightweight"]),
      ingredients: "Mixed Fruit Extracts, Niacinamide, Arbutin, Hyaluronic Acid",
      volume: "50ml",
    },
    {
      name: "LCHE Glow Toner",
      slug: "lche-glow-toner",
      description: "Refreshing toner that balances skin pH while delivering a natural glow. Infused with citrus extracts for a refreshing skincare experience.",
      shortDescription: "pH-balancing glow toner",
      price: "38.00",
      compareAtPrice: "50.00",
      image: "/product-toner.png",
      images: JSON.stringify(["/product-toner.png"]),
      categoryId: 4,
      sku: "LCHE-TNR-001",
      inventory: 150,
      featured: 0,
      tags: JSON.stringify(["toner", "ph-balance", "glow", "citrus"]),
      benefits: JSON.stringify(["Balances pH", "Natural glow", "Tightens pores", "Refreshing"]),
      ingredients: "Citrus Extract, Witch Hazel, Rose Water, Glycerin, Niacinamide",
      volume: "200ml",
    },
    {
      name: "LCHE Golden Scrub",
      slug: "lche-golden-scrub",
      description: "Premium golden body scrub with 24k gold particles and honey extract. Provides luxurious exfoliation with anti-aging benefits.",
      shortDescription: "Luxury golden body scrub",
      price: "78.00",
      compareAtPrice: "95.00",
      image: "/hero-jar.png",
      images: JSON.stringify(["/hero-jar.png", "/product-scrub.png"]),
      categoryId: 3,
      sku: "LCHE-SCRB-002",
      inventory: 60,
      featured: 1,
      tags: JSON.stringify(["luxury", "gold", "anti-aging", "exfoliating"]),
      benefits: JSON.stringify(["Anti-aging", "Luxurious glow", "Deep exfoliation", "Skin renewal"]),
      ingredients: "24k Gold Particles, Honey Extract, Vitamin E, Collagen, Argan Oil",
      volume: "200ml",
    },
  ]);

  console.log("Products seeded:", prods);
  console.log("Seed complete!");
}

seed().catch(console.error);

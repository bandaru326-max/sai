const products = [
  {
    id: 1,
    name: "Classic Wool Overcoat",
    category: "mens",
    price: 4500.00,
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: "images/mens_wool_coat.png",
    description: "A tailored wool-blend overcoat featuring a refined, modern silhouette, sharp notched lapels, and double-breasted button closure. Crafted for seasonal warmth without bulk.",
    details: [
      "Material: 80% recycled wool, 20% nylon lining",
      "Features: Two front welt pockets, interior chest pocket, back vent",
      "Fit: Regular fit, designed for layered wear",
      "Care: Professional dry clean only"
    ],
    rating: 4.8,
    reviewsCount: 42
  },
  {
    id: 2,
    name: "Minimalist Leather Jacket",
    category: "mens",
    price: 3900.00,
    sizes: ["S", "M", "L", "XL"],
    image: "images/mens_banner.png",
    description: "Crafted from exceptionally soft, supple lambskin leather, this jacket embodies clean, Scandinavian design. Features a silver-tone metal zipper and sleek collarless neckline.",
    details: [
      "Material: 100% lambskin leather; Lining: 100% polyester",
      "Features: Two zip hand pockets, internal snap pocket, zipped cuffs",
      "Fit: Slim, tailored fit",
      "Care: Leather specialist clean only"
    ],
    rating: 4.9,
    reviewsCount: 31
  },
  {
    id: 3,
    name: "Supima Cotton Oxford Shirt",
    category: "mens",
    price: 1800.00,
    sizes: ["M", "L", "XL", "XXL"],
    image: "images/hero_home.png",
    description: "An everyday essential woven from ultra-durable, long-staple Supima cotton. Offers a textured, substantial feel with a traditional button-down collar.",
    details: [
      "Material: 100% Supima cotton oxford weave",
      "Features: Left chest pocket, signature box pleat, curved hem",
      "Fit: Relaxed tailored fit",
      "Care: Machine wash cold, tumble dry low"
    ],
    rating: 4.6,
    reviewsCount: 88
  },
  {
    id: 4,
    name: "Slim-Fit Comfort Chinos",
    category: "mens",
    price: 2200.00,
    sizes: ["S", "M", "L", "XL"],
    image: "images/mens_banner.png",
    description: "Structured chinos with a touch of stretch for day-to-day utility and ease. Ideal for transitioning seamlessly from the office to dinner.",
    details: [
      "Material: 97% cotton, 3% elastane twill",
      "Features: Flat front, side slip pockets, button-through back pockets",
      "Fit: Slim leg with a medium rise",
      "Care: Machine wash warm with similar colors"
    ],
    rating: 4.5,
    reviewsCount: 56
  },
  {
    id: 5,
    name: "Merino Wool Knit Sweater",
    category: "mens",
    price: 2800.00,
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: "images/mens_wool_coat.png",
    description: "Spun from 100% extra-fine merino wool for unmatched softness and thermal regulation. A breathable, lightweight layer that layers perfectly over button-downs.",
    details: [
      "Material: 100% extra-fine merino wool",
      "Features: Ribbed crew neck, cuffs, and hem",
      "Fit: Modern classic fit",
      "Care: Hand wash cold, dry flat"
    ],
    rating: 4.7,
    reviewsCount: 64
  },
  {
    id: 6,
    name: "Cashmere Trench Coat",
    category: "womens",
    price: 4800.00,
    sizes: ["S", "M", "L", "XL"],
    image: "images/womens_cashmere_trench.png",
    description: "An iconic silhouette elevated with a premium cashmere and wool blend. Features a self-tie waist belt to drape beautifully, creating a dramatic yet timeless style statement.",
    details: [
      "Material: 70% wool, 20% polyamide, 10% cashmere",
      "Features: Storm flaps, adjustable wrist straps, deep side slit pockets",
      "Fit: Slightly oversized, perfect for wrap styling",
      "Care: Dry clean only"
    ],
    rating: 4.9,
    reviewsCount: 29
  },
  {
    id: 7,
    name: "Silk Slip Midi Dress",
    category: "womens",
    price: 3200.00,
    sizes: ["S", "M", "L"],
    image: "images/womens_banner.png",
    description: "A liquid-like silk midi dress cut on the bias to hug curves elegantly. Styled with adjustable spaghetti straps and a subtle cowl neckline.",
    details: [
      "Material: 100% mulberry silk, satin finish",
      "Features: Cowl neck, adjustable cross-back straps, side slit",
      "Fit: Bias-cut, slim fit",
      "Care: Hand wash cold or dry clean"
    ],
    rating: 4.8,
    reviewsCount: 19
  },
  {
    id: 10,
    name: "Ribbed Modal Knit Dress",
    category: "womens",
    price: 2600.00,
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: "images/womens_cashmere_trench.png",
    description: "A soft, ultra-stretchy ribbed dress constructed from modal fibers. Offers an effortless second-skin feel, featuring an elegant mock neck and long sleeves.",
    details: [
      "Material: 92% Lenzing Modal, 8% Spandex ribbed knit",
      "Features: Mock turtleneck, midi length, high stretch retention",
      "Fit: Body-hugging fit",
      "Care: Machine wash cold, gentle cycle, dry flat"
    ],
    rating: 4.6,
    reviewsCount: 38
  },
  {
    id: 11,
    name: "Signature Emblem Half-Zip",
    category: "mens",
    price: 4200.00,
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: "images/mens_half_zip.png",
    description: "A premium quarter-zip sweatshirt featuring a custom circular crest emblem, structured rib-knit fabric, and polished silver zipper. Designed for daily comfort and casual elegance.",
    details: [
      "Material: 95% Organic Cotton, 5% Spandex",
      "Features: Signature circular emblem, metal zip closure, relaxed cuffs",
      "Fit: Regular fit, true to size",
      "Care: Machine wash cold, hang dry"
    ],
    rating: 4.8,
    reviewsCount: 12
  },
  {
    id: 12,
    name: "Floral Print Ethnic Kurti",
    category: "womens",
    price: 2100.00,
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: "images/womens_printed_kurti.png",
    description: "An elegant, printed cotton kurti with floral patterns and mock buttons down the collar. Comfortable and stylish for casual traditional wear.",
    details: [
      "Material: 100% Cotton",
      "Features: Mandarian collar, mock buttons, 3/4 sleeves",
      "Fit: Regular fit",
      "Care: Gentle hand wash recommended"
    ],
    rating: 4.6,
    reviewsCount: 14
  },
  {
    id: 13,
    name: "Classic Boat Neck Sweatshirt",
    category: "womens",
    price: 2450.00,
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: "images/womens_boat_sweatshirt.png",
    description: "A cozy cream crewneck sweatshirt with 'OVER' embroidery, designed for relaxed outings. Pairs perfectly with casual cargo pants and caps.",
    details: [
      "Material: 80% Fleece Cotton, 20% Polyester",
      "Features: Front chest embroidery, ribbed cuffs and waist",
      "Fit: Relaxed drop-shoulder fit",
      "Care: Machine wash cold, tumble dry low"
    ],
    rating: 4.7,
    reviewsCount: 19
  },
  {
    id: 14,
    name: "Embroidered Silk Salwar Suit",
    category: "womens",
    price: 2300.00,
    sizes: ["S", "M", "L", "XL"],
    image: "images/womens_salwar_suit.png",
    description: "A premium embroidered salwar suit in rich teal silk, featuring delicate thread work along the neckline and matching shawl.",
    details: [
      "Material: 70% Silk, 30% Viscose; Shawl: Organza",
      "Features: Neck embroidery, straight pant trousers, embroidered dupatta",
      "Fit: Tailored straight fit",
      "Care: Dry clean only"
    ],
    rating: 4.9,
    reviewsCount: 22
  }
];

// Export for ES6 modules if needed, or bind to window for simple static browser usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = products;
} else {
  window.products = products;
}

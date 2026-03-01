import {prisma} from "@/lib/prisma";

// const prisma = new PrismaClient();

async function main() {
  await prisma.product.createMany({
    data: [
      {
        name: "Chrono Noir Classic",
        slug: "chrono-noir-classic",
        description: "Luxury black chronograph watch with premium stainless steel finish.",
        price: 14999,
        stock: 15,
        imageUrl: "https://i.pinimg.com/736x/0d/a8/2d/0da82d9d4f59e78b76b6783c857dd379.jpg",
      },
      {
        name: "Midnight Steel Chronograph",
        slug: "midnight-steel-chronograph",
        description: "Bold steel chronograph designed for modern professionals.",
        price: 17999,
        stock: 10,
        imageUrl: "https://i.pinimg.com/736x/da/9c/3f/da9c3fb9f88e1d20a52180a361944497.jpg",
      },
      {
        name: "Royal Gold Automatic",
        slug: "royal-gold-automatic",
        description: "Automatic luxury watch with gold-tone casing and classic dial.",
        price: 25999,
        stock: 8,
        imageUrl: "https://i.pinimg.com/736x/39/a8/b0/39a8b0ac2903946f6d6266ea4f6c5da3.jpg",
      },
      {
        name: "Obsidian Black Leather",
        slug: "obsidian-black-leather",
        description: "Minimal black dial paired with premium leather strap.",
        price: 12999,
        stock: 20,
        imageUrl: "https://i.pinimg.com/736x/6b/cb/ce/6bcbce1ce0d06a4a77323d7bc8534548.jpg",
      },
      {
        name: "Apex Silver Edition",
        slug: "apex-silver-edition",
        description: "Elegant silver watch with refined craftsmanship.",
        price: 18999,
        stock: 12,
        imageUrl: "https://i.pinimg.com/736x/a1/6c/1a/a16c1a605847edbf89a18bc4557b569d.jpg",
      },
      {
        name: "Eclipse Carbon Series",
        slug: "eclipse-carbon-series",
        description: "Carbon-inspired design with high durability and style.",
        price: 21999,
        stock: 6,
        imageUrl: "https://i.pinimg.com/736x/2d/69/ea/2d69ea5741495517a636d4a121b62afa.jpg",
      },
      {
        name: "Heritage Brown Leather",
        slug: "heritage-brown-leather",
        description: "Vintage-inspired watch with brown leather strap.",
        price: 11999,
        stock: 18,
        imageUrl: "https://i.pinimg.com/736x/42/e7/1a/42e71a8344d844eb9ddc26e083a3499a.jpg",
      },
      {
        name: "Titan Pro Diver",
        slug: "titan-pro-diver",
        description: "Professional diver watch with water resistance.",
        price: 19999,
        stock: 9,
        imageUrl: "https://i.pinimg.com/736x/fb/f1/5e/fbf15ea6cd20bd8f5d59e9f2d7de34e0.jpg",
      },
      {
        name: "Velocity Sport Chrono",
        slug: "velocity-sport-chrono",
        description: "Sporty chronograph designed for speed enthusiasts.",
        price: 16999,
        stock: 14,
        imageUrl: "https://i.pinimg.com/1200x/2c/e9/5f/2ce95f30951dd8dc62a18c89624f2fb6.jpg",
      },
      {
        name: "Aurora Rose Gold",
        slug: "aurora-rose-gold",
        description: "Rose gold finish watch with premium elegance.",
        price: 23999,
        stock: 7,
        imageUrl: "https://i.pinimg.com/736x/de/6b/fb/de6bfbe0e77e630b5a409bad726f4866.jpg",
      },
      {
        name: "Shadow Matte Black",
        slug: "shadow-matte-black",
        description: "Matte black dial with stealth aesthetics.",
        price: 15999,
        stock: 16,
        imageUrl: "https://i.pinimg.com/736x/03/da/0e/03da0ec6936d49f818679f71a88f6e87.jpg",
      },
      {
        name: "Legacy Roman Dial",
        slug: "legacy-roman-dial",
        description: "Classic Roman numerals with timeless appeal.",
        price: 13999,
        stock: 11,
        imageUrl: "https://i.pinimg.com/1200x/8b/6b/6c/8b6b6cb966cea4c0a2c05dbe78e7d999.jpg",
      },
      {
        name: "Cosmos Automatic Blue",
        slug: "cosmos-automatic-blue",
        description: "Automatic movement with deep blue dial.",
        price: 22999,
        stock: 5,
        imageUrl: "https://i.pinimg.com/736x/34/c3/27/34c3274ba79f92f6b345f75343d10e2a.jpg",
      },
      {
        name: "Stealth Military Edition",
        slug: "stealth-military-edition",
        description: "Military-grade watch built for durability.",
        price: 18999,
        stock: 13,
        imageUrl: "https://i.pinimg.com/736x/77/a4/da/77a4da2ca19ee7b04e44ac17ac49671e.jpg",
      },
      {
        name: "Infinity Skeleton",
        slug: "infinity-skeleton",
        description: "Skeleton dial showcasing precision mechanics.",
        price: 27999,
        stock: 4,
        imageUrl: "https://i.pinimg.com/1200x/23/6c/0f/236c0fec700fc126cc2afd32f525766c.jpg",
      },
      {
        name: "Urban Minimal White",
        slug: "urban-minimal-white",
        description: "Clean white dial with minimalist design.",
        price: 10999,
        stock: 22,
        imageUrl: "https://i.pinimg.com/736x/d5/98/7a/d5987a256e0f22881a721f2095fa1139.jpg",
      },
      {
        name: "Voyager GMT",
        slug: "voyager-gmt",
        description: "GMT watch for frequent travelers.",
        price: 20999,
        stock: 8,
        imageUrl: "https://i.pinimg.com/1200x/b0/f1/05/b0f1055de7bad0c28dc4d9f8f21914f9.jpg",
      },
      {
        name: "Neo Classic Silver Mesh",
        slug: "neo-classic-silver-mesh",
        description: "Silver mesh strap with modern elegance.",
        price: 14999,
        stock: 17,
        imageUrl: "/https://i.pinimg.com/736x/45/84/f0/4584f08f083c7d56d5495e71442699dc.jpg",
      },
      {
        name: "Phantom Black Ceramic",
        slug: "phantom-black-ceramic",
        description: "Ceramic build with premium matte finish.",
        price: 28999,
        stock: 3,
        imageUrl: "https://i.pinimg.com/736x/b1/9f/7d/b19f7d2bc6797a042974635ced0ea9ad.jpg",
      },
      {
        name: "Prestige Emerald Dial",
        slug: "prestige-emerald-dial",
        description: "Emerald green dial for a bold luxury statement.",
        price: 24999,
        stock: 6,
        imageUrl: "https://i.pinimg.com/736x/46/82/53/468253a3eee8ae20e10c5b125a9c0166.jpg",
      },
    ],
  });

  console.log("20 watch products inserted successfully");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });



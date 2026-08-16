import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const IMG = {
  hero: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80",
  slab1: "https://images.unsplash.com/photo-1615873968403-89e068629265?w=1200&q=80",
  slab2: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1200&q=80",
  slab3: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
  slab4: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1200&q=80",
  interior1: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80",
  interior2: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=1200&q=80",
};

const products = [
  {
    name: "Makrana White Marble",
    slug: "makrana-white-marble",
    category: "Makrana Marble",
    shortDesc: "The legendary pure-white marble of Rajasthan, prized for monuments and premium interiors.",
    description:
      "Makrana White Marble is quarried from the historic Makrana belt in Rajasthan, the same source used for the Taj Mahal. Known for its fine grain, bright white tone and exceptional durability, it is the benchmark for premium flooring, cladding and sculptural work across India.",
    specifications: { finish: "Polished / Honed", thickness: "16-18mm, 18-20mm", waterAbsorption: "< 0.2%", origin: "Makrana, Rajasthan" },
    applications: ["Flooring", "Wall Cladding", "Monuments", "Staircases"],
    images: [IMG.slab1, IMG.slab2],
    featured: true,
  },
  {
    name: "Rajnagar White Marble",
    slug: "rajnagar-white-marble",
    category: "Indian Marble",
    shortDesc: "A versatile, cost-effective Indian white marble with a soft grey vein pattern.",
    description:
      "Rajnagar White Marble offers an elegant grey-veined finish at an accessible price point, making it a favourite for residential flooring and wall work across Delhi NCR. It takes a high polish and performs reliably in both interior and semi-covered applications.",
    specifications: { finish: "Polished", thickness: "16-18mm", waterAbsorption: "< 0.4%", origin: "Rajsamand, Rajasthan" },
    applications: ["Flooring", "Kitchen Counters", "Wall Panels"],
    images: [IMG.slab2, IMG.slab3],
    featured: true,
  },
  {
    name: "Italian Statuario Marble",
    slug: "italian-statuario-marble",
    category: "Imported Marble",
    shortDesc: "Bold dramatic veining imported from Italy for statement interiors.",
    description:
      "Italian Statuario is imported for clients seeking a dramatic, high-contrast veining pattern against a bright white base. It is typically used as a feature slab for lobbies, bathroom walls and bespoke furniture tops.",
    specifications: { finish: "Polished", thickness: "18-20mm", waterAbsorption: "< 0.3%", origin: "Carrara, Italy" },
    applications: ["Feature Walls", "Furniture Tops", "Lobbies"],
    images: [IMG.slab3, IMG.slab4],
    featured: true,
  },
  {
    name: "Black & Gold Onyx",
    slug: "black-gold-onyx",
    category: "Onyx",
    shortDesc: "Translucent onyx with rich golden veining, ideal for backlit features.",
    description:
      "Black & Gold Onyx is a translucent natural stone that glows beautifully when backlit, making it a popular choice for reception walls, bar counters and decorative panels that need a striking centrepiece.",
    specifications: { finish: "Polished", thickness: "20mm (backlit panels available)", origin: "Imported" },
    applications: ["Backlit Walls", "Bar Counters", "Decor Panels"],
    images: [IMG.slab4, IMG.interior1],
    featured: false,
  },
  {
    name: "Absolute Black Granite",
    slug: "absolute-black-granite",
    category: "Granite",
    shortDesc: "Dense, uniform jet-black granite for kitchens and high-traffic flooring.",
    description:
      "Absolute Black Granite is valued for its uniform dark tone, scratch resistance and low porosity, making it a dependable choice for kitchen platforms, staircases and heavy-footfall commercial flooring.",
    specifications: { finish: "Polished / Leathered", thickness: "18-20mm", origin: "South India" },
    applications: ["Kitchen Counters", "Flooring", "Staircases"],
    images: [IMG.interior1, IMG.interior2],
    featured: false,
  },
  {
    name: "Hand-Carved Marble Jaali",
    slug: "hand-carved-marble-jaali",
    category: "Handicraft",
    shortDesc: "Traditional hand-carved marble lattice screens crafted by Rajasthan artisans.",
    description:
      "Our marble jaali (lattice) screens are hand-carved by third-generation artisans in Rajasthan, combining traditional Mughal-era patterns with precise craftsmanship for partitions, jharokhas and decorative facades.",
    specifications: { thickness: "25-40mm", customSizing: "Available", origin: "Handcrafted, Rajasthan" },
    applications: ["Partitions", "Facades", "Temple Work"],
    images: [IMG.interior2, IMG.slab1],
    featured: true,
  },
];

const gallery = [
  { title: "Makrana Slab Yard", category: "Marble Slabs", url: IMG.slab1, order: 1 },
  { title: "Villa Flooring Project, Gurugram", category: "Projects", url: IMG.interior1, order: 2 },
  { title: "Living Room Cladding", category: "Interiors", url: IMG.interior2, order: 3 },
  { title: "Slab Polishing Unit", category: "Manufacturing", url: IMG.slab3, order: 4 },
  { title: "Hand-Carved Jaali Screen", category: "Handicrafts", url: IMG.slab4, order: 5 },
  { title: "Delhi Showroom Floor", category: "Showroom", url: IMG.slab2, order: 6 },
];

const testimonials = [
  { name: "Arvind Mehta", role: "Interior Architect, Gurugram", content: "Rahim Marble Company supplied Makrana marble for three of our villa projects. The consistency in shade and the on-time delivery made our job far easier.", rating: 5, featured: true },
  { name: "Sana Kapoor", role: "Homeowner, South Delhi", content: "We visited several dealers before choosing Rahim Marble. Their team helped us pick the right slab for our living room and handled installation guidance patiently.", rating: 5, featured: true },
  { name: "Rakesh Builders Pvt. Ltd.", role: "Contractor, Noida", content: "Bulk supply for our residential tower was smooth from quotation to delivery. Good rates and reliable quality control on every batch.", rating: 4, featured: true },
];

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@rahimmarble.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "change-this-password";
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  await prisma.admin.upsert({
    where: { email: adminEmail },
    update: {},
    create: { email: adminEmail, passwordHash, name: "Admin" },
  });

  for (const p of products) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: p,
      create: p,
    });
  }

  await prisma.galleryImage.deleteMany({});
  await prisma.galleryImage.createMany({ data: gallery });

  await prisma.testimonial.deleteMany({});
  await prisma.testimonial.createMany({ data: testimonials });

  console.log("Seed complete.");
  console.log(`Admin login -> email: ${adminEmail} / password: ${adminPassword}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

import dotenv from "dotenv";
import mongoose from "mongoose";
import DB from "./src/config/db.js";
import { User } from "./src/models/user.model.js";
import Category from "./src/models/categories.model.js";
import Product from "./src/models/Products.model.js";
import Faq from "./src/models/Faq.model.js";
import { TermsPolicies } from "./src/models/TermsPolicies.model.js";

dotenv.config();

const seed = async () => {
  await DB();

  // 1. Admin & sample user
  const adminEmail = "eslame@gmail.com";
  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    admin = await User.create({
      name: "Admin User",
      email: adminEmail,
      password: "Xedo1234$",
      phoneNumber: "01000000001",
      role: "admin",
    });
  }

  // 2. Categories
  const categoryData = [
    { title: "Outerwear", description: "Tailored coats and jackets.", slug: "outerwear", img: "uploads/categories/outerwear.png" },
    { title: "Knitwear", description: "Cashmere and merino knits.", slug: "knitwear", img: "uploads/categories/knitwear.png" },
    { title: "Trousers", description: "Relaxed and tailored trousers.", slug: "trousers", img: "uploads/categories/trousers.png" },
    { title: "Accessories", description: "Leather carryalls and soft winter accessories.", slug: "accessories", img: "/seed-products/prod-tote.jpg" },
  ];

  const categories = [];
  for (const cat of categoryData) {
    const existing = await Category.findOneAndUpdate(
      { slug: cat.slug },
      { $set: cat },
      { new: true, upsert: true }
    );
    categories.push(existing);
  }

  // 3. Products
  const productData = [
    {
      title: "Double-Breasted Wool Overcoat",
      description: "Tailored wool overcoat with structured shoulders and horn buttons.",
      img: "/seed-products/prod-overcoat.jpg",
      stock: 15,
      price: 320,
      category: categories[0]._id,
      BestSeller: true,
      NewArrival: false,
      isActive: true,
      slug: "double-breasted-wool-overcoat",
    },
    {
      title: "Cashmere Crewneck Knit",
      description: "Lightweight pure cashmere knit for everyday layering.",
      img: "/seed-products/prod-cashmere-knit.jpg",
      stock: 25,
      price: 180,
      category: categories[1]._id,
      BestSeller: true,
      NewArrival: true,
      isActive: true,
      slug: "cashmere-crewneck-knit",
    },
    {
      title: "Pleated Wool Trousers",
      description: "Relaxed-fit pleated trousers crafted from Italian virgin wool.",
      img: "/seed-products/prod-trousers.jpg",
      stock: 20,
      price: 160,
      category: categories[2]._id,
      BestSeller: false,
      NewArrival: true,
      isActive: true,
      slug: "pleated-wool-trousers",
    },
    {
      title: "Structured Linen Blazer",
      description: "Single-breasted blazer tailored in breathable Belgian linen.",
      img: "/seed-products/prod-blazer.jpg",
      stock: 12,
      price: 260,
      category: categories[0]._id,
      BestSeller: true,
      NewArrival: true,
      isActive: true,
      slug: "structured-linen-blazer",
    },
    {
      title: "Merino Ribbed Cardigan",
      description: "Fine-gauge merino wool cardigan with tonal horn buttons.",
      img: "/seed-products/prod-merino-cardigan.jpg",
      stock: 18,
      price: 195,
      category: categories[1]._id,
      BestSeller: false,
      NewArrival: true,
      isActive: true,
      slug: "merino-ribbed-cardigan",
    },
    {
      title: "Belted Cotton Trench Coat",
      description: "Water-repellent double-twill cotton trench with storm flap.",
      img: "/seed-products/prod-trench.jpg",
      stock: 10,
      price: 340,
      category: categories[0]._id,
      BestSeller: true,
      NewArrival: false,
      isActive: true,
      slug: "belted-cotton-trench-coat",
    },
    {
      title: "Crisp Poplin Minimal Overshirt",
      description: "A clean, boxy overshirt cut from dense Japanese cotton poplin with a concealed placket.",
      img: "/seed-products/prod-overshirt.jpg",
      stock: 27,
      price: 195,
      category: categories[0]._id,
      BestSeller: false,
      NewArrival: true,
      isActive: true,
      slug: "crisp-poplin-minimal-overshirt",
    },
    {
      title: "Matte Calfskin Architectural Tote",
      description: "A structured Italian calfskin tote with a rigid base and restrained finishing.",
      img: "/seed-products/prod-tote.jpg",
      stock: 8,
      price: 420,
      category: categories[3]._id,
      BestSeller: true,
      NewArrival: false,
      isActive: true,
      slug: "matte-calfskin-architectural-tote",
    },
    {
      title: "Fine-Gauge Ivory Turtleneck",
      description: "An extra-fine merino turtleneck designed for a clean, lightweight layer.",
      img: "/seed-products/prod-turtleneck.jpg",
      stock: 30,
      price: 175,
      category: categories[1]._id,
      BestSeller: false,
      NewArrival: true,
      isActive: true,
      slug: "fine-gauge-ivory-turtleneck",
    },
    {
      title: "Brushed Alpaca Fisherman Wrap",
      description: "A generously sized alpaca and wool wrap with a soft brushed finish.",
      img: "/seed-products/prod-scarf.jpg",
      stock: 14,
      price: 145,
      category: categories[3]._id,
      BestSeller: false,
      NewArrival: true,
      isActive: true,
      slug: "brushed-alpaca-fisherman-wrap",
    },
  ];

  for (const prod of productData) {
    await Product.findOneAndUpdate(
      { slug: prod.slug },
      { $set: prod },
      { new: true, upsert: true }
    );
  }

  // 4. FAQ
  const faqCount = await Faq.countDocuments();
  if (faqCount === 0) {
    await Faq.create({
      question: "How long does shipping take?",
      answer: "Standard delivery takes 3-5 business days.",
    });
  }

  // 5. Terms & Policies
  const termsCount = await TermsPolicies.countDocuments();
  if (termsCount === 0) {
    await TermsPolicies.create({
      title: "Return Policy",
      content: "Items can be returned within 14 days in unworn condition with tags attached.",
    });
  }

  console.log("Seed completed successfully");
  await mongoose.disconnect();
  process.exit(0);
};

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});

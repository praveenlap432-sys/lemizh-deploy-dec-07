
import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import path from "path";
import { fileURLToPath } from "url";

import api from "./routes/api.js";
import { Product, Banner } from "./models/index.js";

const app = express();
const port = Number(process.env.PORT || 5000);

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// CORS - Allow all origins for local development
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, PATCH, DELETE, OPTIONS"
  );
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization"
  );

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  next();
});

app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));

app.use(
  "/uploads",
  express.static(path.resolve(__dirname, "../uploads"))
);

app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    service: "Le Amizh API",
    database:
      mongoose.connection.readyState === 1
        ? "connected"
        : "disconnected",
  });
});

app.use("/api", api);

// Error handler
app.use((err, req, res, next) => {
  console.error("API Error:", err.message);

  res.status(err.status || 500).json({
    message: err.message || "Server error",
  });
});

// Seed database
const seed = async () => {
  if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) {
    throw new Error(
      "Set ADMIN_EMAIL and ADMIN_PASSWORD in server/.env"
    );
  }

  if (process.env.ADMIN_PASSWORD.length < 12) {
    throw new Error("ADMIN_PASSWORD must be at least 12 characters");
  }

  global.adminPasswordHash = await bcrypt.hash(
    process.env.ADMIN_PASSWORD,
    12
  );

  if ((await Product.countDocuments()) === 0) {
    const rows = [
      ["noir-oud-eau-de-parfum", "Noir Oud Eau de Parfum", "Perfumes", "A deep, smoky oud wrapped in amber and soft vanilla. Long-lasting and unmistakable. 100 ml.", 2499, 25, "noir-oud"],
      ["blanc-musk-eau-de-parfum", "Blanc Musk Eau de Parfum", "Perfumes", "Clean white musk with a hint of jasmine and cotton. Fresh from morning to night. 100 ml.", 1999, 30, "blanc-musk"],
      ["velvet-matte-lipstick", "Velvet Matte Lipstick", "Makeup", "Rich colour in one swipe with a comfortable, non-drying matte finish.", 699, 60, "velvet-lipstick"],
      ["silk-skin-foundation", "Silk Skin Foundation", "Makeup", "Lightweight, buildable coverage that leaves a natural silk finish. 30 ml.", 1299, 40, "silk-foundation"],
      ["rose-dew-face-serum", "Rose Dew Face Serum", "Skincare", "A hydrating daily serum with rose water and hyaluronic acid for a soft glow. 30 ml.", 899, 35, "rose-serum"],
      ["cashmere-body-lotion", "Cashmere Body Lotion", "Body care", "A fast-absorbing lotion with shea butter that leaves skin soft all day. 250 ml.", 549, 50, "cashmere-lotion"],
    ];

    await Product.insertMany(
      rows.map(([slug, name, category, description, price, stock, key]) => ({
        slug,
        name,
        category,
        description,
        price,
        stock,
        images: [1, 2, 3].map((n) => `/demo/${key}-${n}.jpg`),
        video_url: `/demo/${key}.mp4`,
      }))
    );

    console.log("Demo products seeded");
  }

  if ((await Banner.countDocuments()) === 0) {
    await Banner.insertMany([
      {
        sort_order: 1,
        title: "The art of quiet luxury",
        subtitle: "Signature perfumes crafted to linger.",
        cta_label: "Shop perfumes",
        image_url: "/demo/banner-1.jpg",
      },
      {
        sort_order: 2,
        title: "Makeup, pared back",
        subtitle: "Soft mattes and silk finishes for every day.",
        cta_label: "Shop makeup",
        image_url: "/demo/banner-2.jpg",
      },
      {
        sort_order: 3,
        title: "Skin that feels like yours",
        subtitle: "Gentle serums and daily essentials.",
        cta_label: "Shop skincare",
        image_url: "/demo/banner-3.jpg",
      },
      {
        sort_order: 4,
        title: "New season arrivals",
        subtitle: "Discover the latest from Le Amizh.",
        cta_label: "Shop new in",
        image_url: "/demo/banner-4.jpg",
      },
    ]);

    console.log("Demo banners seeded");
  }
};

const startServer = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing in server/.env");
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing in server/.env");
    }

    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB Connected");

    await seed();

    app.listen(port, "0.0.0.0", () => {
      console.log(`Le Amizh API running at http://localhost:${port}`);
    });
  } catch (error) {
    console.error("API startup failed:", error.message);
    process.exit(1);
  }
};

startServer();

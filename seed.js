import { config } from "dotenv";
import mongoose from "mongoose";
import Menu from "./models/Menu.js";

config();

const menus = [
  {
    meal: "breakfast",
    items: ["yerum", "sangom", "laphoi"],
  },
  {
    meal: "lunch",
    items: ["nga chakluk", "yen chakluk"],
  },
  {
    meal: "dinner",
    items: ["oak chakluk", "san chakluk"],
  },
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URL,{
      dbName: "menu"
    });

    console.log("✅ MongoDB Connected");

    // Remove old data
    await Menu.deleteMany({});

    // Insert new data
    await Menu.insertMany(menus);

    console.log("✅ Menu inserted successfully!");

    await mongoose.disconnect();

    console.log("✅ Database connection closed");
  } catch (err) {
    console.error(err);
  }
}

seedDatabase();
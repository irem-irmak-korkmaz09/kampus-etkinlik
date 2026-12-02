import "dotenv/config";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { connectDatabase } from "./config/database.js";
import { Event } from "./models/event-model.js";
import { User } from "./models/user-model.js";
import { seedEvents } from "./data/seed-events.js";

async function seed() {
  try {
    await connectDatabase();
    await Event.deleteMany({});
    await User.deleteMany({});

    const passwordHash = await bcrypt.hash("Seed1234!", 10);
    const seedUser = await User.create({
      name: "Seed Kullanıcısı",
      email: "seed@kampus.edu.tr",
      passwordHash,
    });

    const eventsWithOwner = seedEvents.map((ev) => ({
      ...ev,
      owner: seedUser._id,
    }));

    const inserted = await Event.insertMany(eventsWithOwner);
    console.log(`${inserted.length} etkinlik veritabanına eklendi.`);
  } catch (err) {
    console.error("Seed hatası:", err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

seed();
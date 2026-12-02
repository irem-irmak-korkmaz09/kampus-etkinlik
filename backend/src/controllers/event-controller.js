import mongoose from "mongoose";
import { Event } from "../models/event-model.js";
import { todayStart } from "../utils/date.js";

const KORUNAN_ALANLAR = ["_id", "owner", "createdAt", "updatedAt", "__v"];

function notFound(res) {
  return res.status(404).json({ error: { message: "Event not found" } });
}

function forbidden(res) {
  return res.status(403).json({
    error: { message: "You are not allowed to modify this event" },
  });
}

// GET /events (?category=...&search=...)
export async function getEvents(req, res, next) {
  try {
    const { category, search } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (search) {
      const guvenli = String(search).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.title = { $regex: guvenli, $options: "i" };
    }
    const events = await Event.find(filter).sort({ date: 1, time: 1 });
    res.json(events);
  } catch (err) {
    next(err);
  }
}

// GET /events/upcoming
export async function getUpcomingEvents(req, res, next) {
  try {
    const events = await Event.find({ date: { $gte: todayStart() } }).sort({
      date: 1,
      time: 1,
    });
    res.json(events);
  } catch (err) {
    next(err);
  }
}

// GET /events/:id
export async function getEventById(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);
    const event = await Event.findById(req.params.id);
    if (!event) return notFound(res);
    res.json(event);
  } catch (err) {
    next(err);
  }
}

// POST /events
export async function createEvent(req, res, next) {
  try {
    const { title, category, capacity, date, time, location, description } =
      req.body ?? {};

    if (!title || !category || !date) {
      return res.status(400).json({
        error: { message: "title, category and date are required" },
      });
    }

    const created = await Event.create({
      title: String(title).trim(),
      category,
      date,
      capacity: Number(capacity) || 0,
      time: time ?? "",
      location: location ?? "",
      description: description ?? "",
      owner: req.user.id,
    });

    res.status(201).json(created);
  } catch (err) {
    if (err.name === "ValidationError" || err.name === "CastError") {
      return res.status(400).json({ error: { message: err.message } });
    }
    next(err);
  }
}

// PATCH /events/:id
export async function updateEvent(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);

    const body = req.body ?? {};
    if (Object.keys(body).length === 0) {
      return res.status(400).json({ error: { message: "Body is empty" } });
    }

    const korunan = Object.keys(body).filter((k) =>
      KORUNAN_ALANLAR.includes(k)
    );
    if (korunan.length > 0) {
      return res.status(400).json({
        error: { message: `${korunan.join(", ")} cannot be changed` },
      });
    }

    const mevcut = await Event.findById(req.params.id);
    if (!mevcut) return notFound(res);

    if (mevcut.owner.toString() !== req.user.id) {
      return forbidden(res);
    }

    const event = await Event.findByIdAndUpdate(req.params.id, body, {
      returnDocument: "after",
      runValidators: true,
    });

    res.json(event);
  } catch (err) {
    if (err.name === "ValidationError" || err.name === "CastError") {
      return res.status(400).json({ error: { message: err.message } });
    }
    next(err);
  }
}

// DELETE /events/:id
export async function deleteEvent(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);

    const mevcut = await Event.findById(req.params.id);
    if (!mevcut) return notFound(res);

    if (mevcut.owner.toString() !== req.user.id) {
      return forbidden(res);
    }

    await Event.findByIdAndDelete(req.params.id);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
}
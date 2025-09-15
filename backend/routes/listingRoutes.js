import express from "express";
import Listing from "../models/Listing.js";
import { verifyToken } from "./authRoutes.js";

const router = express.Router();

// Create listing (host only)
router.post("/", verifyToken, async (req, res) => {
  try {
    const listing = new Listing({ ...req.body, hostId: req.user.id });
    await listing.save();
    res.status(201).json(listing);
  } catch (err) {
    res.status(400).json({ message: err.message || "Failed to create listing" });
  }
});

// Get listings with basic filters
router.get("/", async (req, res) => {
  try {
    const { city, country, minPrice, maxPrice, guests } = req.query;
    const filter = {};
    if (city) filter["location.city"] = city;
    if (country) filter["location.country"] = country;
    if (guests) filter.guests = { $gte: Number(guests) };
    if (minPrice || maxPrice) {
      filter.pricePerNight = {};
      if (minPrice) filter.pricePerNight.$gte = Number(minPrice);
      if (maxPrice) filter.pricePerNight.$lte = Number(maxPrice);
    }
    const listings = await Listing.find(filter).sort({ createdAt: -1 });
    res.json(listings);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch listings" });
  }
});

// Get single listing
router.get("/:id", async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ message: "Listing not found" });
    res.json(listing);
  } catch (err) {
    res.status(400).json({ message: "Invalid listing id" });
  }
});

// Update listing (owner only)
router.put("/:id", verifyToken, async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ message: "Listing not found" });
    if (listing.hostId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not allowed" });
    }
    Object.assign(listing, req.body);
    await listing.save();
    res.json(listing);
  } catch (err) {
    res.status(400).json({ message: err.message || "Failed to update listing" });
  }
});

// Delete listing (owner only)
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ message: "Listing not found" });
    if (listing.hostId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not allowed" });
    }
    await listing.deleteOne();
    res.json({ message: "Listing deleted" });
  } catch (err) {
    res.status(400).json({ message: "Failed to delete listing" });
  }
});

export default router;



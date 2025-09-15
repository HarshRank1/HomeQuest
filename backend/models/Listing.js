import mongoose from "mongoose";

const photoSchema = new mongoose.Schema({
  url: { type: String, required: true },
  publicId: { type: String, required: false }
}, { _id: false });

const locationSchema = new mongoose.Schema({
  address: { type: String, required: true },
  city: { type: String, required: false },
  state: { type: String, required: false },
  country: { type: String, required: false },
  lat: { type: Number, required: false },
  lng: { type: Number, required: false }
}, { _id: false });

const listingSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  photos: { type: [photoSchema], default: [] },
  location: { type: locationSchema, required: true },
  amenities: { type: [String], default: [] },
  guests: { type: Number, required: true, min: 1 },
  beds: { type: Number, required: true, min: 1 },
  baths: { type: Number, required: true, min: 1 },
  pricePerNight: { type: Number, required: true, min: 0 },
  hostId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

export default mongoose.model("Listing", listingSchema);



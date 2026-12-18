const mongoose = require("mongoose");

// Field types covered: Text, Number, Boolean, Date
const reportSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    reportType: { type: String, enum: ["Lost", "Found"], required: true }, // Text
    petName: { type: String, required: true, trim: true }, // Text
    petType: { type: String, enum: ["Cat", "Dog", "Other"], required: true },
    petAge: { type: Number, min: 0, max: 40 }, // Number
    description: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    latitude: { type: Number, min: -90, max: 90 },
    longitude: { type: Number, min: -180, max: 180 },
    contactPhone: { type: String, required: true },
    contactByPhone: { type: Boolean, default: true }, // Boolean
    dateSeen: { type: Date, required: true }, // Date
    photoUrl: { type: String, default: "" },
  },
  { timestamps: true, toJSON: { virtuals: true } },
);

// Business logic: how many days ago the pet was lost/found (computed, not stored)
reportSchema.virtual("daysAgo").get(function () {
  return Math.max(
    0,
    Math.floor((Date.now() - this.dateSeen.getTime()) / 86400000),
  );
});

module.exports = mongoose.model("Report", reportSchema);

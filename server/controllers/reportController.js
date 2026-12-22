const Report = require("../models/Report");

const cloudinary = require("../config/cloudinary");
function uploadToCloudinary(file) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "petcare",
        resource_type: "image",
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result.secure_url);
      },
    );
    stream.end(file.buffer);
  });
}

const MAX_REPORTS_PER_USER = 10; // business rule

// Server-side validation + cleaning. Returns { errors, data }.
function validateReport(body) {
  const errors = {};
  const b = body || {};
  const str = (v) => (typeof v === "string" ? v.trim() : "");

  const petName = str(b.petName);
  if (petName.length < 2 || petName.length > 40) {
    errors.petName = "Pet name must be 2–40 characters.";
  }

  if (!["Lost", "Found"].includes(b.reportType)) {
    errors.reportType = "Choose Lost Pet or Found Pet.";
  }

  if (!["Cat", "Dog", "Other"].includes(b.petType)) {
    errors.petType = "Choose the pet type.";
  }

  let petAge;
  if (b.petAge !== undefined && b.petAge !== "" && b.petAge !== null) {
    petAge = Number(b.petAge);
    if (!Number.isFinite(petAge) || petAge < 0 || petAge > 40) {
      errors.petAge = "Age must be between 0 and 40.";
    }
  }

  const description = str(b.description);
  if (description.length < 10 || description.length > 500) {
    errors.description = "Description must be 10–500 characters.";
  }

  const location = str(b.location);
  if (location.length < 2 || location.length > 80) {
    errors.location = "Enter where the pet was seen (2–80 characters).";
  }

  const dateSeen = new Date(b.dateSeen);
  if (!b.dateSeen || Number.isNaN(dateSeen.getTime())) {
    errors.dateSeen = "Choose a valid date.";
  } else if (dateSeen > new Date()) {
    errors.dateSeen = "Date cannot be in the future.";
  }

  const contactPhone = str(b.contactPhone);
  if (!/^[79]\d{7}$/.test(contactPhone)) {
    errors.contactPhone =
      "Enter an 8-digit Omani mobile number starting with 7 or 9.";
  }

  const photoUrl = str(b.photoUrl);
  if (photoUrl && !/^https?:\/\//i.test(photoUrl)) {
    errors.photoUrl = "Photo link must start with http:// or https://";
  }

  // Optional GPS coordinates from the user's device
  let latitude;
  let longitude;

  if (b.latitude !== undefined && b.latitude !== null && b.latitude !== "") {
    latitude = Number(b.latitude);

    if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) {
      errors.latitude = "Invalid latitude.";
    }
  }

  if (b.longitude !== undefined && b.longitude !== null && b.longitude !== "") {
    longitude = Number(b.longitude);

    if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
      errors.longitude = "Invalid longitude.";
    }
  }

  // Both coordinates must be provided together
  if ((latitude !== undefined) !== (longitude !== undefined)) {
    errors.locationCoordinates = "Both GPS coordinates are required.";
  }

  return {
    errors,
    data: {
      reportType: b.reportType,
      petName,
      petType: b.petType,
      petAge,
      description,
      location,
      contactPhone,
      contactByPhone:
        b.contactByPhone !== false && b.contactByPhone !== "false",
      dateSeen,
      photoUrl,
      latitude,
      longitude,
    },
  };
}

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const isOwnerOrAdmin = (report, user) =>
  report.user.toString() === user.id || user.role === "admin";

// READ (all, with filter + search)
exports.getReports = async (req, res, next) => {
  try {
    const filter = {};

    if (["Lost", "Found"].includes(req.query.type)) {
      filter.reportType = req.query.type;
    }

    if (req.query.search) {
      const rx = new RegExp(escapeRegex(req.query.search.trim()), "i");
      filter.$or = [{ petName: rx }, { location: rx }, { description: rx }];
    }

    res.json(await Report.find(filter).sort({ dateSeen: -1 }));
  } catch (err) {
    next(err);
  }
};

// READ (current user's reports)
exports.getMyReports = async (req, res, next) => {
  try {
    res.json(await Report.find({ user: req.user.id }).sort({ createdAt: -1 }));
  } catch (err) {
    next(err);
  }
};

// READ (one)
exports.getReport = async (req, res, next) => {
  try {
    const report = await Report.findById(req.params.id);

    if (!report) {
      return res.status(404).json({ message: "Report not found." });
    }

    res.json(report);
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(404).json({ message: "Report not found." });
    }
    next(err);
  }
};

// CREATE
exports.createReport = async (req, res, next) => {
  try {
    const { errors, data } = validateReport(req.body);

    if (Object.keys(errors).length) {
      return res.status(400).json({
        message: "Please fix the highlighted fields.",
        errors,
      });
    }

    // Business logic: limit reports per user before saving
    if (
      (await Report.countDocuments({ user: req.user.id })) >=
      MAX_REPORTS_PER_USER
    ) {
      return res.status(400).json({
        message: `You can have up to ${MAX_REPORTS_PER_USER} reports. Delete one to add another.`,
      });
    }

    if (req.file) {
      data.photoUrl = await uploadToCloudinary(req.file);
    }

    const report = await Report.create({
      ...data,
      user: req.user.id,
    });

    res.status(201).json(report);
  } catch (err) {
    next(err);
  }
};

// UPDATE
exports.updateReport = async (req, res, next) => {
  try {
    const report = await Report.findById(req.params.id);

    if (!report) {
      return res.status(404).json({ message: "Report not found." });
    }

    if (!isOwnerOrAdmin(report, req.user)) {
      return res.status(403).json({
        message: "You can only edit your own reports.",
      });
    }

    const { errors, data } = validateReport(req.body);

    if (Object.keys(errors).length) {
      return res.status(400).json({
        message: "Please fix the highlighted fields.",
        errors,
      });
    }

    if (req.file) {
      data.photoUrl = await uploadToCloudinary(req.file);
    } else {
      data.photoUrl = report.photoUrl;
    }

    Object.assign(report, data);
    await report.save();

    res.json(report);
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(404).json({ message: "Report not found." });
    }
    next(err);
  }
};

// DELETE
exports.deleteReport = async (req, res, next) => {
  try {
    const report = await Report.findById(req.params.id);

    if (!report) {
      return res.status(404).json({ message: "Report not found." });
    }

    if (!isOwnerOrAdmin(report, req.user)) {
      return res.status(403).json({
        message: "You can only delete your own reports.",
      });
    }

    await report.deleteOne();

    res.json({ id: req.params.id });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(404).json({ message: "Report not found." });
    }
    next(err);
  }
};

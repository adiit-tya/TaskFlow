const notFound = (req, res) => {
  res.status(404).json({ message: "Route not found" });
};

const errorHandler = (error, req, res, next) => {
  console.error("Request error:", error.name || "Error");

  if (res.headersSent) {
    return next(error);
  }

  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }

  if (error.name === "ValidationError") {
    const message = Object.values(error.errors)
      .map((item) => item.message)
      .join(", ");
    return res.status(400).json({ message });
  }

  if (error.name === "CastError") {
    return res.status(400).json({ message: "Invalid ID value" });
  }

  if (error.code === 11000) {
    return res.status(400).json({ message: "A record with that value already exists" });
  }

  return res.status(500).json({ message: "Server error" });
};

module.exports = { notFound, errorHandler };

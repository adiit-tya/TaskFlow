const jwt = require("jsonwebtoken");
const User = require("../models/User");

const createToken = (userId) => {
  if (!process.env.JWT_SECRET || !process.env.JWT_EXPIRES_IN) {
    throw new Error("JWT configuration is missing from the environment");
  }

  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

const getPublicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
});

const handleError = (res, error) => {
  if (error.name === "ValidationError") {
    const message = Object.values(error.errors)
      .map((validationError) =>
        validationError.name === "CastError"
          ? `${validationError.path} has an invalid value`
          : validationError.message
      )
      .join(", ");
    return res.status(400).json({ message });
  }

  if (error.code === 11000) {
    return res.status(400).json({ message: "Email already registered" });
  }

  return res.status(500).json({ message: "Server error" });
};

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body || {};

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email, and password are required",
      });
    }

    const normalizedEmail =
      typeof email === "string" ? email.trim().toLowerCase() : email;
    const existingUser =
      typeof normalizedEmail === "string"
        ? await User.findOne({ email: normalizedEmail })
        : null;
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const user = await User.create({
      name,
      email: normalizedEmail,
      password,
    });

    return res.status(201).json({
      token: createToken(user._id.toString()),
      user: getPublicUser(user),
    });
  } catch (error) {
    return handleError(res, error);
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    if (typeof email !== "string" || typeof password !== "string") {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail }).select("+password");
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    return res.json({
      token: createToken(user._id.toString()),
      user: getPublicUser(user),
    });
  } catch (error) {
    return handleError(res, error);
  }
};

module.exports = { register, login };

import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import EncryptionUtils from "../utils/encryption.js";

const router = express.Router();

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user with encrypted email
    const users = await User.find();
    const user = users.find(u => {
      try {
        // Temporarily disable getters to compare encrypted values
        const tempUser = u.toObject({ getters: false });
        return EncryptionUtils.decrypt(tempUser.email) === email;
      } catch (error) {
        return false;
      }
    });

    if (!user) return res.status(400).json({ error: "User not found" });

    // Compare hashed password
    const isMatch = await EncryptionUtils.comparePassword(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: "Invalid password" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.json({ token, user });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Login failed" });
  }
});

// POST /api/auth/register
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, confirmationcode } = req.body;
    
    // Hash password
    const hashedPassword = await EncryptionUtils.hashPassword(password);
    
    // Create user data object
    const userData = {
      name,
      email,
      password: hashedPassword
    };
    
    // Only add confirmationcode if provided
    if (confirmationcode) {
      userData.confirmationcode = confirmationcode.toString();
    }
    
    // Create user with hashed password and encrypted data
    const user = new User(userData);
    
    await user.save();
    
    // Create token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    
    res.status(201).json({ token, user });
  } catch (err) {
    console.error("Registration error:", err);
    
    // Handle duplicate email error
    if (err.code === 11000) {
      return res.status(400).json({ error: "Email already exists" });
    }
    
    res.status(400).json({ error: "Registration failed: " + err.message });
  }
});

export default router;
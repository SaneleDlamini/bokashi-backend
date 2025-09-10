import express from "express";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import User from "../models/userModel.js";

const router = express.Router();

// Register user
router.post("/register", async (req, res) => {
  try {
    const {
      firstname,
      lastname,
      email,
      password,
      role,
      active,
      brandId,
      customerId,
      customerIds,
      groupId,
      regionId
    } = req.body;

    // Check if email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // Hash password before saving
    const salt = await bcrypt.genSalt(12); // 12 rounds = stronger
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new user with hashed password
    const newUser = new User({
      firstname,
      lastname,
      email,
      password: hashedPassword,
      role,
      active,
      brandId,
      customerId,
      customerIds,
      groupId,
      regionId
    });

    await newUser.save();

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: newUser._id,
        firstname: newUser.firstname,
        lastname: newUser.lastname,
        email: newUser.email,
        role: newUser.role,
        active: newUser.active
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================== LOGIN ==================

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET, 
      { expiresIn: "1d" }     // token expires in 1 day
    );

    // Success
    res.status(200).json({
      message: "Login successful",
      token, 
      user: {
        id: user._id,
        firstname: user.firstname,
        lastname: user.lastname,
        email: user.email,
        role: user.role,
        active: user.active
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Example /api/users/me route
router.get("/me", protect, async (req, res) => {
  res.json(req.user); // req.user is attached in auth middleware
});


// ================== UPDATE USER ==================
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updates = { ...req.body };

    // If password is being updated, hash it
    if (updates.password) {
      const salt = await bcrypt.genSalt(12);
      updates.password = await bcrypt.hash(updates.password, salt);
    }

    const updatedUser = await User.findByIdAndUpdate(id, updates, { new: true });

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "User updated successfully",
      user: {
        id: updatedUser._id,
        firstname: updatedUser.firstname,
        lastname: updatedUser.lastname,
        email: updatedUser.email,
        role: updatedUser.role,
        active: updatedUser.active
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================== DELETE USER ==================
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;

const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt"); 
const jwt = require("jsonwebtoken"); 
const cors = require("cors"); 

const app = express();

app.use(express.json());
app.use(cors()); // 

const SECRET_KEY = "mysecretkey"; // Secret key

//* Imporing User.js and auth.js */
const User = require("./User");
const authMiddleware = require("./auth");

/* MongoDB Connection */
mongoose.connect("mongodb+srv://admin:pass@auth-project.9kjjdzl.mongodb.net/?appName=auth-project")
.then(() => console.log("MongoDB connected"))
.catch((err) => console.log(err));


/* Home */
app.get("/", (req, res) => {
  res.send("Secured Authenetication System");
});


/* Login */
app.post("/login", async (req, res) => {
  const email = req.body.email;
  const password = req.body.password;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required"
    });
  }

  try {
    const user = await User.findOne({ email: email });

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid password"
      });
    }

    const token = jwt.sign(
      { email: user.email },
      SECRET_KEY,
      { expiresIn: "1h" }
    );

    res.json({
      message: "Login successful",
      token: token
    });

  } catch (error) {
    res.status(500).json({
      message: "Error logging in",
      error: error.message
    });
  }
});


/* Signup */
app.post("/signup", async (req, res) => {
  const email = req.body.email;
  const password = req.body.password;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required"
    });
  }

  try {
    const existingUser = await User.findOne({ email: email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      email: email,
      password: hashedPassword
    });

    await newUser.save();

    res.json({
      message: "User saved successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Error saving user",
      error: error.message
    });
  }
});


/* Protected Route */
app.get("/profile", authMiddleware, (req, res) => {
  res.json({
    email: req.user.email 
  });
});


/* Start server */
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
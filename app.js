import express from 'express';
import mongoose from 'mongoose';
import path from 'path';
import session from 'express-session';
import flash from 'connect-flash';
import passport from 'passport';
import LocalStrategy from 'passport-local';
import User from './models/user.js';
import cors from 'cors';

const app = express();

// Middleware to parse URL-encoded data
app.use(express.urlencoded({ extended: false }));
app.use(express.json()); // Middleware to parse JSON requests

// Session options for storing session data
const sessionOptions = {
  secret: "mysupersecret",
  resave: false,
  saveUninitialized: true,
  cookie: {
    expires: Date.now() + 7 * 24 * 60 * 60 * 1000, // 1 week expiry
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,  // for security purposes
  },
};

app.use(cors({
  origin: 'http://localhost:5173', // React app URL
  credentials: true, // Allow credentials like cookies, sessions
}));
// Connect to the database
async function main() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/bookByte");
    console.log("Connected to DB");
  } catch (err) {
    console.log("Error connecting to DB:", err);
  }
}

// Passport middleware setup
app.use(session(sessionOptions));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());

// Local Strategy for Passport
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// Test route
app.get('/', (req, res) => {
  res.send('Hello World');
});

app.post("/signup", async (req, res) => {
  try {
    console.log(req.body);
    const { username, email, password } = req.body;
    // Ensure all fields are provided
    if (!username || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }
    // Create a new user
    const newUser = new User({ username, email });
    await User.register(newUser, password); // Password hashing handled by Passport.js

    // res.status(201).json({ message: "User registered successfully" });
    res.status(201).json({ redirectUrl: "http://localhost:5173/" });

  } catch (err) {
    console.error("Signup Error:", err);
    res.status(500).json({ error: "Something went wrong while signing up" });
  }
});

app.post("/login",passport.authenticate('local', { failureMessage: true }),  async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const isMatch = await user.comparePassword(password); 
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    req.login(user, (err) => {
      if (err) {
        console.error("Error logging in user:", err);
        return res.status(500).json({ error: "Error logging in user" });
      }

      res.status(200).json({ redirectUrl: "http://localhost:5173/" });
    });
  } catch (err) {
    console.error("Login Error:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
});


main().then(() => {
  app.listen(5000, () => {
    console.log("Server is running on http://localhost:5000");
  });
});

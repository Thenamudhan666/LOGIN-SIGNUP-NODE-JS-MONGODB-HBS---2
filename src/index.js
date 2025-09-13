const express = require("express");
const app = express();
const path = require("path");
const hbs = require("hbs");
const mongoose = require("mongoose");

// ✅ Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/hackathon", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch((err) => console.error("❌ MongoDB connection error:", err));

// ✅ Define Schema & Model
const LoginSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: 3,
  },
  phonenumber: {
    type: String,
    required: true,
    match: /^\d{10}$/, // 10 digits only
  },
  dob: {
    type: String,
    required: true,
  },
  aadhar: {
    type: String,
    required: true,
    match: /^\d{12}$/, // 12 digits only
  },
  password: {
    type: String,
    required: true,
    minlength: 4,
  }
});

// This will create/use the "users" collection inside "hackathon"
const User = mongoose.model("users", LoginSchema);

// ✅ Middleware
const templatpath = path.join(__dirname, "../templates");
app.use(express.urlencoded({ extended: true })); // parses form data
app.use(express.json());                         // parses JSON data
app.set("view engine", "hbs");
app.set("views", templatpath);

// ✅ Routes
// Home → redirect to login
app.get("/", (req, res) => {
  res.redirect("/login");
});

// ✅ Show login page
app.get("/login", (req, res) => {
  res.render("login"); // must exist at templates/login.hbs
});

// ✅ Show home page
app.get("/home", (req, res) => {
  res.render("/home");
});

// ✅ Show signup page
app.get("/signup", (req, res) => {
  res.render("signup"); // must exist at templates/signup.hbs
});

// ✅ Handle signup form
app.post("/signup", async (req, res) => {
  try {
    const { name, phonenumber, dob, aadhar, password, cpassword } = req.body;

    // Validation
    if (!/^\d{10}$/.test(phonenumber)) {
      return res.status(400).render("signup", { error: "❌ Mobile number must be 10 digits" });
    }

    if (!/^\d{12}$/.test(aadhar)) {
      return res.status(400).render("signup", { error: "❌ Aadhar number must be 12 digits" });
    }

    if (password.length < 6) {
      return res.status(400).render("signup", { error: "❌ Password must be at least 6 characters" });
    }

    if (password !== cpassword) {
      return res.status(400).render("signup", { error: "❌ Passwords do not match" });
    }

    // Create new user
    const newUser = new User({ name, phonenumber, dob, aadhar, password });
    await newUser.save();

    console.log("✅ New user inserted:", newUser);

    // Redirect or render home page
    res.status(201).redirect("/home");

  } catch (err) {
    console.error("❌ Signup error:", err);
    res.status(400).render("signup", { error: "⚠️ Something went wrong" });
  }
});


// ✅ Handle login form
app.post("/login", async (req, res) => {
  try {
    const { phonenumber, password } = req.body;

    const user = await User.findOne({ phonenumber });

    if (!user) {
      return res.status(400).render("login",{error : "❌ User not found"});
    }

    if (user.password !== password) {
      return res.status(400).render("login",{error : "❌ Invalid password"});
    }

    console.log("✅ Login success:", user.name);

    res.status(200).render("/home"); // must exist at templates/home.hbs
  } catch (err) {
    console.error("❌ Login error:", err);
    res.status(400).send("Error: " + err.message);
  }
});

// ✅ Start server
app.listen(3000, () => {
  console.log("🚀 Server is running on http://localhost:3000");
});

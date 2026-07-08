require("dotenv").config();
const session = require("express-session");
const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const connectDB = require("./config/db");

const app = express();
const limiter = rateLimit({

    windowMs: 15 * 60 * 1000,

    max: 20,

    message: "Too many requests. Please try again after 15 minutes."

});

app.use(helmet());
app.use(limiter);

connectDB();
const passwordRoutes = require("./routes/password");
const authRoutes = require("./routes/auth");
const settings = require("./config/settings");

// View Engine
app.set("view engine", "ejs");

// Static Folder
app.use(express.static("public"));

// Read Form Data
app.use(express.urlencoded({ extended: true }));
app.use(session({

    secret: "passwordanalyzer",

    resave: false,

    saveUninitialized: false

}));
app.use("/", passwordRoutes);
app.use("/", authRoutes);

// Home Page


// Analyze Password

// Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`${settings.appName} is running on port ${PORT}`);
});
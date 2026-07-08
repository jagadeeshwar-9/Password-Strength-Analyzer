const express = require("express");
const router = express.Router();

// Login Page
router.get("/login", (req, res) => {

    res.render("login");

});

// Login Check
router.post("/login", (req, res) => {

    const username = req.body.username;
    const password = req.body.password;

    // Default Admin Credentials
    if (
    username === process.env.ADMIN_USERNAME &&
    password === process.env.ADMIN_PASSWORD
) {

        req.session.user = username;

        return res.redirect("/dashboard");

    }

    res.render("login", {

        error: "Invalid Username or Password"

    });

});

// Logout
router.get("/logout", (req, res) => {

    req.session.destroy(() => {

        res.redirect("/login");

    });

});

module.exports = router;
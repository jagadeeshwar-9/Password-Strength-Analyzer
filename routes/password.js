const express = require("express");
const router = express.Router();

const Password = require("../models/Password");
const bcrypt = require("bcrypt");
const { Parser } = require("json2csv");
const PDFDocument = require("pdfkit");

// ================= HOME PAGE =================
router.get("/", async (req, res) => {

    const search = req.query.search || "";

    let passwords;

    if (search === "") {

        passwords = await Password.find().sort({ createdAt: -1 });

    } else {

        passwords = await Password.find({
            strength: { $regex: search, $options: "i" }
        }).sort({ createdAt: -1 });

    }

    res.render("index", {
        strength: "",
        suggestions: [],
        color: "black",
        width: 0,
        passwords: passwords
    });

});
    

    
// ================= ANALYZE PASSWORD =================
router.post("/analyze", async (req, res) => {

    const password = req.body.password;

    let score = 0;
    let suggestions = [];

    // Length
    if (password.length >= 8) {
        score++;
    } else {
        suggestions.push("Password should contain at least 8 characters.");
    }

    // Uppercase
    if (/[A-Z]/.test(password)) {
        score++;
    } else {
        suggestions.push("Add at least one uppercase letter.");
    }

    // Lowercase
    if (/[a-z]/.test(password)) {
        score++;
    } else {
        suggestions.push("Add at least one lowercase letter.");
    }

    // Number
    if (/[0-9]/.test(password)) {
        score++;
    } else {
        suggestions.push("Add at least one number.");
    }

    // Special Character
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
        score++;
    } else {
        suggestions.push("Add at least one special character.");
    }

    let strength = "";
    let color = "";
    let width = score * 20;

    if (score <= 2) {
        strength = "Weak Password";
        color = "red";
    } else if (score === 3) {
        strength = "Medium Password";
        color = "orange";
    } else if (score === 4) {
        strength = "Strong Password";
        color = "green";
    } else {
        strength = "Very Strong Password";
        color = "darkgreen";
    }

    // Check if password already exists
    const existingPasswords = await Password.find();

    let alreadyUsed = false;

    for (const item of existingPasswords) {

        const match = await bcrypt.compare(password, item.password);

        if (match) {
            alreadyUsed = true;
            break;
        }

    }

    // Get password history
    const passwords = await Password.find().sort({ createdAt: -1 });

    if (alreadyUsed) {

        return res.render("index", {
            strength: "Password Already Used",
            suggestions: ["Please choose a different password."],
            color: "orange",
            width: 100,
            passwords: passwords
        });

    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const newPassword = new Password({
        password: hashedPassword,
        strength: strength
    });

    try {

        await newPassword.save();

        console.log("✅ Password saved successfully!");

    } catch (error) {

        console.log(error);

    }

    // Reload history after saving
    const updatedPasswords = await Password.find().sort({ createdAt: -1 });

    res.render("index", {
        strength: strength,
        suggestions: suggestions,
        color: color,
        width: width,
        passwords: updatedPasswords
    });

});
// ================= EXPORT CSV =================

router.get("/export", async (req, res) => {

    try {

        const passwords = await Password.find().sort({ createdAt: -1 });
        console.log(passwords);

        const fields = ["password", "strength", "createdAt"];

        const parser = new Parser({ fields });

        const csv = parser.parse(passwords);

        res.header("Content-Type", "text/csv");

        res.attachment("password-history.csv");

        return res.send(csv);

    } catch (error) {

        console.log(error);

        res.send("Error exporting CSV.");

    }

});
// ================= ADMIN DASHBOARD =================

router.get("/dashboard", async (req, res) => {

    if (!req.session.user) {

        return res.redirect("/login");

    }

    const total = await Password.countDocuments();

    const weak = await Password.countDocuments({
        strength: "Weak Password"
    });

    const medium = await Password.countDocuments({
        strength: "Medium Password"
    });

    const strong = await Password.countDocuments({
        strength: "Strong Password"
    });
    const latestPassword = await Password.findOne().sort({ createdAt: -1 });

    const veryStrong = await Password.countDocuments({
        strength: "Very Strong Password"
    });

    res.render("dashboard", {
    total,
    weak,
    medium,
    strong,
    veryStrong,
    latestPassword
});

});
// ================= DELETE ALL PASSWORDS =================

router.post("/deleteAll", async (req, res) => {

    try {

        await Password.deleteMany({});

        console.log("✅ All passwords deleted");

    } catch (error) {

        console.log(error);

    }

    res.redirect("/dashboard");

});
// ================= EXPORT PDF =================

router.get("/exportpdf", async (req, res) => {

    const passwords = await Password.find().sort({ createdAt: -1 });

    const doc = new PDFDocument();

    res.setHeader("Content-Type", "application/pdf");

    res.setHeader(
        "Content-Disposition",
        "attachment; filename=password-history.pdf"
    );

    doc.pipe(res);

    doc.fontSize(20).text("Password History Report");

    doc.moveDown();

    passwords.forEach((item, index) => {

        doc.fontSize(12).text(
            `${index + 1}. Strength: ${item.strength}`
        );

        doc.text(`Password: ${item.password}`);

        doc.text(`Date: ${item.createdAt.toDateString()}`);

        doc.moveDown();

    });

    doc.end();

});

module.exports = router;
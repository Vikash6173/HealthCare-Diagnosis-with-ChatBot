import express from "express";
import mysql from "mysql2";
import cors from "cors";
import bodyParser from "body-parser";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import dotenv from "dotenv";
import open from "open";

dotenv.config();

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Workaround for __dirname in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Serve static files (like index.html, css, js)
app.use(express.static(__dirname));

// MySQL Connection
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
});

db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err.message);
    return;
  }
  console.log("✅ Connected to MySQL Database");
});

// API: Book Appointment
app.post("/api/appointments", (req, res) => {
  const { fullName, email, phone, department, date, message } = req.body;

  const sql = `
    INSERT INTO bookappointments (fullname, email, phone, department, date, message)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [fullName, email, phone, department, date, message], (err, result) => {
    if (err) {
      console.error("❌ Appointment Insert Error:", err);
      return res.status(500).json({ error: "Failed to book appointment." });
    }
    res.status(200).json({
      success: true,
      message: "✅ Appointment confirmed and details saved to Doctor's Appointment table.",
    });

  });
});

// API: Contact Message
app.post("/api/contacts", (req, res) => {
  const { name, email,phone, message } = req.body;

  const sql = `
    INSERT INTO contacts (name, email,phone, message)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [name, email,phone, message], (err, result) => {
    if (err) {
      console.error("❌ Contact Insert Error:", err);
      return res.status(500).json({ error: "Failed to send message." });
    }
    res.status(200).json({
      success: true,
      message: "✅ Message received and added to the Contact table.",
    });

  });
});

// API: Login
// POST /api/register
app.post("/api/register", (req, res) => {
  const { fullname, email, password } = req.body;
  const sql = "INSERT INTO users (fullname, email, password) VALUES (?, ?, ?)";
  db.query(sql, [fullname, email, password], (err, result) => {
    if (err) {
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(400).json({ success: false, message: "Email already registered." });
      }
      console.error("Error registering user:", err);
      return res.status(500).json({ success: false, message: "Registration failed." });
    }
    res.status(200).json({ success: true, message: "User registered successfully." });
  });
});


// POST /api/login
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  db.query("SELECT * FROM users WHERE email = ? AND password = ?", [email, password], (err, result) => {
    if (err || result.length === 0) return res.json({ success: false });
    res.json({ success: true });
  });
});





// Start server
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
  open(`http://localhost:${PORT}`);
});
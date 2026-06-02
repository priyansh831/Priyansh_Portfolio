import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import mongoose from "mongoose";
import { createServer as createHttpServer } from "http";

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ensure a data directory exists for our local file store database fallback
const DATA_DIR = path.join(process.cwd(), "data");
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
const DB_FILE_PATH = path.join(DATA_DIR, "db.json");

// Structure for local file system database fallback
interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

interface PageVisit {
  id: string;
  path: string;
  timestamp: string;
  userAgent: string;
}

interface LocalDB {
  contacts: ContactMessage[];
  visits: PageVisit[];
}

// Read database from file, or initialize it
function readLocalDB(): LocalDB {
  try {
    if (fs.existsSync(DB_FILE_PATH)) {
      const data = fs.readFileSync(DB_FILE_PATH, "utf-8");
      return JSON.parse(data) as LocalDB;
    }
  } catch (error) {
    console.error("Failed to read local JSON database, resetting:", error);
  }
  const defaultDB: LocalDB = { contacts: [], visits: [] };
  fs.writeFileSync(DB_FILE_PATH, JSON.stringify(defaultDB, null, 2));
  return defaultDB;
}

// Write database to file
function writeLocalDB(data: LocalDB) {
  try {
    fs.writeFileSync(DB_FILE_PATH, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error("Failed to write to local JSON database:", error);
  }
}

// --- MONGOOSE MODELS ---
// Defining schemas for true MongoDB persistence if URI is provided
const ContactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const VisitSchema = new mongoose.Schema({
  path: { type: String, required: true },
  userAgent: { type: String },
  timestamp: { type: Date, default: Date.now },
});

const ContactModel = mongoose.models.Contact || mongoose.model("Contact", ContactSchema);
const VisitModel = mongoose.models.Visit || mongoose.model("Visit", VisitSchema);

let isMongoConnected = false;

// Connect to MongoDB gracefully
async function connectDB() {
  const mongoURI = process.env.MONGODB_URI;
  if (!mongoURI) {
    console.warn("⚠️ MONGODB_URI is not defined. Falling back to local file-based storage at /data/db.json");
    return;
  }
  try {
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000,
    });
    isMongoConnected = true;
    console.log("🔌 Connected to MongoDB Atlas successfully");
  } catch (err) {
    console.error("❌ Failed to connect to MongoDB, using local file fallback instead:", err);
    isMongoConnected = false; // ensure fallback
  }
}

// Initiate DB connection asynchronously so server boots instantly
connectDB();

// --- API ENDPOINTS ---

// Track a new page visit analytics
app.post("/api/analytics/visit", async (req, res) => {
  try {
    const { path: visitPath } = req.body;
    const userAgent = req.headers["user-agent"] || "unknown";

    if (!visitPath) {
      res.status(400).json({ error: "Path is required" });
      return;
    }

    if (isMongoConnected) {
      const newVisit = new VisitModel({ path: visitPath, userAgent });
      await newVisit.save();
    } else {
      const db = readLocalDB();
      db.visits.push({
        id: Math.random().toString(36).substring(2, 9),
        path: visitPath,
        timestamp: new Date().toISOString(),
        userAgent,
      });
      writeLocalDB(db);
    }

    res.status(201).json({ success: true, message: "Page visit tracked successfully" });
  } catch (error: any) {
    console.error("Error logging page visit:", error);
    res.status(500).json({ error: "Failed to persist analytics" });
  }
});

// Retrieve aggregated page visit analytics
app.get("/api/analytics/summary", async (req, res) => {
  try {
    if (isMongoConnected) {
      const totalVisits = await VisitModel.countDocuments();
      const pageVisits = await VisitModel.aggregate([
        { $group: { _id: "$path", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]);
      const lastVisits = await VisitModel.find().sort({ timestamp: -1 }).limit(10);
      
      res.json({
        database: "MongoDB Atlas",
        totalVisits,
        byPage: pageVisits.map(pv => ({ page: pv._id, count: pv.count })),
        recent: lastVisits,
      });
    } else {
      const db = readLocalDB();
      const totalVisits = db.visits.length;
      
      // Aggregate in memory
      const pageCounts: Record<string, number> = {};
      db.visits.forEach(v => {
        pageCounts[v.path] = (pageCounts[v.path] || 0) + 1;
      });
      
      const byPage = Object.entries(pageCounts).map(([page, count]) => ({
        page,
        count,
      })).sort((a, b) => b.count - a.count);

      const recent = db.visits
        .slice(-10)
        .reverse()
        .map(v => ({
          path: v.path,
          userAgent: v.userAgent,
          timestamp: v.timestamp,
        }));

      res.json({
        database: "LocalJSON (Fallback Active)",
        totalVisits,
        byPage,
        recent,
      });
    }
  } catch (error: any) {
    console.error("Error retrieving analytics:", error);
    res.status(500).json({ error: "Failed to load admin analytics summary" });
  }
});

// Handle contact form submission with data validation
app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Simple robust validation
    if (!name || typeof name !== "string" || name.trim().length === 0) {
      res.status(400).json({ error: "Please enter your name." });
      return;
    }
    if (!email || typeof email !== "string" || !email.includes("@")) {
      res.status(400).json({ error: "Please enter a valid email address." });
      return;
    }
    if (!message || typeof message !== "string" || message.trim().length === 0) {
      res.status(400).json({ error: "Message content cannot be blank." });
      return;
    }

    if (isMongoConnected) {
      const newContact = new ContactModel({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      });
      await newContact.save();
    } else {
      const db = readLocalDB();
      db.contacts.push({
        id: Math.random().toString(36).substring(2, 9),
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        createdAt: new Date().toISOString(),
      });
      writeLocalDB(db);
    }

    res.status(200).json({
      success: true,
      message: `Thanks ${name}! Your email message was successfully saved to our ${
        isMongoConnected ? "MongoDB database" : "local fallback storage"
      }.`,
    });
  } catch (error: any) {
    console.error("Error saving contact message:", error);
    res.status(500).json({ error: "Our server failed to process your request. Please try again soon." });
  }
});

// Retrieve contact messages for demonstration purposes
app.get("/api/contact-messages", async (req, res) => {
  try {
    if (isMongoConnected) {
      const messages = await ContactModel.find().sort({ createdAt: -1 });
      res.json(messages);
    } else {
      const db = readLocalDB();
      res.json(db.contacts.slice().reverse());
    }
  } catch (error) {
    console.error("Error loading contacts:", error);
    res.status(500).json({ error: "Failed to fetch saved contact messages" });
  }
});

// Clear messages endpoint (for admin/demo reset)
app.post("/api/contact-messages/clear", async (req, res) => {
  try {
    if (isMongoConnected) {
      await ContactModel.deleteMany({});
    } else {
      const db = readLocalDB();
      db.contacts = [];
      writeLocalDB(db);
    }
    res.json({ success: true, message: "Contact messages cleared" });
  } catch (error) {
    console.error("Error clearing messages:", error);
    res.status(500).json({ error: "Failed to clear messages" });
  }
});


// --- INTEGRATE VITE FOR FULL-STACK CONTEXT ---
async function startServer() {
  const server = createHttpServer(app);
  let vite: any = null;

  if (process.env.NODE_ENV !== "production") {
    // Development server with Vite hot updates/bundle serving coupled to the HTTP server
    vite = await createViteServer({
      server: { 
        middlewareMode: true,
        hmr: {
          server: server
        }
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production serving of static compiled browser builds
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  // Gracefully handle port in-use errors with helpful troubleshooting tips
  server.on("error", (error: any) => {
    if (error.code === "EADDRINUSE") {
      console.error(`\n❌ Error: Port ${PORT} is already in use.`);
      console.error(`💡 Tips to fix this:`);
      console.error(`   1. Set a different port using an environment variable, e.g.:`);
      console.error(`      - On Windows (CMD):        set PORT=3001 && npm run dev`);
      console.error(`      - On Windows (PowerShell):  $env:PORT=3001; npm run dev`);
      console.error(`      - On Mac/Linux:            PORT=3001 npm run dev`);
      console.error(`   2. Or find and kill the process currently running on port ${PORT}.\n`);
      process.exit(1);
    }
  });

  // Bind exclusively to 0.0.0.0 and port 3000 (or custom configured env PORT)
  server.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 [Full-Stack] MERN Portfolio listening on http://localhost:${PORT}`);
  });
}

startServer();

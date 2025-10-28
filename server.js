import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import { z } from "zod";
import { WebSocketServer } from "ws";

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// WebSocket Server Setup
const server = app.listen(PORT, '0.0.0.0', () => console.log(`🚀 Server running on http://0.0.0.0:${PORT}`));
const wss = new WebSocketServer({ server });

// Middleware
app.use(helmet()); // Security headers
app.use(morgan("combined")); // Logging
app.use(cors({
  origin: process.env.FRONTEND_URL || ["http://localhost:8080", "http://localhost:8081", "http://localhost:8082", "http://192.168.0.108:8081", "http://192.168.0.108:8082"],
  credentials: true
}));
app.use(express.json({ limit: "10mb" })); // Limit payload size

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: "Too many requests from this IP, please try again later."
});
app.use(limiter);

// Auth rate limiting (stricter)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 auth attempts per windowMs
  message: "Too many authentication attempts, please try again later."
});

// ✅ MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI, { dbName: "Unity_Grid" })
  .then(() => {
    console.log("✅ MongoDB Connected");
    createDefaultAdmin();
  })
  .catch((err) => console.error("❌ MongoDB Error:", err));

// User Schema
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: String,
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model("User", userSchema, "users");

// Create default admin user
const createDefaultAdmin = async () => {
  try {
    const existingAdmin = await User.findOne({ email: 'admin@unitygrid.com' });
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      const admin = new User({
        name: 'Admin User',
        email: 'admin@unitygrid.com',
        password: hashedPassword,
        role: 'admin'
      });
      await admin.save();
      console.log('Default admin user created');
    }
  } catch (error) {
    console.error('Error creating default admin:', error);
  }
};

// Issues Schema
const issueSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  location: { type: String, required: true },
  state: { type: String, required: true },
  image: String,
  date: { type: String, required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
});

const Issue = mongoose.model("Issue", issueSchema, "issues");

// Feedback Schema
const feedbackSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  category: { type: String, default: 'Other' },
  status: { type: String, enum: ['open', 'in-progress', 'resolved'], default: 'open' },
  state: { type: String, default: '' },
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  upvotes: { type: Number, default: 0 },
  reportedBy: { type: String, default: 'Anonymous' },
  createdAt: { type: Date, default: Date.now }
});

const Feedback = mongoose.model("Feedback", feedbackSchema, "feedbacks");

// Validation schemas
const registerSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().optional(),
  password: z.string().min(6, "Password must be at least 6 characters")
});

const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(1, "Password is required")
});

const issueSchemaValidation = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  category: z.string().min(1, "Category is required"),
  location: z.string().min(1, "Location is required"),
  state: z.string().min(1, "State is required"),
  image: z.string().optional(),
  date: z.string().min(1, "Date is required")
});

// Middleware to verify JWT
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: "Access token required" });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: "Invalid or expired token" });
    }
    req.user = user;
    next();
  });
};

// Middleware to check specific role
const requireRole = (role) => {
  return (req, res, next) => {
    if (!req.user || req.user.role !== role) {
      return res.status(403).json({ error: `Access denied. ${role} role required.` });
    }
    next();
  };
};

// Middleware to check admin role
const requireAdmin = requireRole('admin');

// Auth Routes
app.post("/api/auth/register", authLimiter, async (req, res) => {
  try {
    const validatedData = registerSchema.parse(req.body);
    
    // Check if user exists
    const existingUser = await User.findOne({ email: validatedData.email });
    if (existingUser) {
      return res.status(400).json({ error: "User with this email already exists" });
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(validatedData.password, saltRounds);

    // Create user
    const user = new User({
      name: validatedData.name,
      email: validatedData.email,
      phone: validatedData.phone,
      password: hashedPassword
    });

    await user.save();

    // Generate JWT
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      message: "User registered successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors[0].message });
    }
    console.error("Registration error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/api/auth/login", authLimiter, async (req, res) => {
  try {
    const validatedData = loginSchema.parse(req.body);

    // Find user
    const user = await User.findOne({ email: validatedData.email });
    if (!user) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(validatedData.password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors[0].message });
    }
    console.error("Login error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Profile Route
app.get("/api/auth/profile", authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    });
  } catch (error) {
    console.error("Profile error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get all issues
app.get("/api/issues", async (req, res) => {
  try {
    const issues = await Issue.find().populate('user', 'name email').sort({ createdAt: -1 });
    res.json({
      message: "Issues fetched successfully",
      data: issues
    });
  } catch (error) {
    console.error("Error fetching issues:", error);
    res.status(500).json({ error: "Error fetching issues" });
  }
});

// Protected Issues Route
app.post("/api/issues", authenticateToken, async (req, res) => {
  try {
    const validatedData = issueSchemaValidation.parse(req.body);

    const issue = new Issue({
      ...validatedData,
      user: req.user.id
    });

    await issue.save();

    // Broadcast new issue to all connected clients
    broadcast({
      type: 'new_issue',
      data: {
        id: issue._id,
        title: issue.title,
        description: issue.description,
        category: issue.category,
        location: issue.location,
        state: issue.state,
        status: 'open', // Default status for new issues
        priority: 'medium', // Default priority
        upvotes: 0,
        reportedBy: req.user.name || 'Anonymous',
        reportedAt: new Date().toISOString(),
      }
    });

    res.status(201).json({
      message: "Issue saved successfully!",
      data: issue
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors[0].message });
    }
    console.error("Error saving issue:", error);
    res.status(500).json({ error: "Error saving issue" });
  }
});

// Delete issue (admin only)
app.delete("/api/issues/:id", authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const issue = await Issue.findByIdAndDelete(id);

    if (!issue) {
      return res.status(404).json({ error: "Issue not found" });
    }

    // Broadcast issue deletion to all connected clients
    broadcast({
      type: 'delete_issue',
      data: { id: issue._id }
    });

    res.json({
      message: "Issue deleted successfully",
      data: issue
    });
  } catch (error) {
    console.error("Error deleting issue:", error);
    res.status(500).json({ error: "Error deleting issue" });
  }
});

// Feedback Routes
app.get('/api/feedback', async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.json({ data: feedbacks });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch feedback' });
  }
});

app.post('/api/feedback', async (req, res) => {
  try {
    const { name, email, message, category, status, state, priority, upvotes, reportedBy } = req.body;
    const feedback = new Feedback({ name, email, message, category, status, state, priority, upvotes, reportedBy });
    await feedback.save();

    // Broadcast new issue to all connected clients
    broadcast({
      type: 'new_issue',
      data: {
        id: feedback._id,
        title: feedback.name,
        description: feedback.message,
        category: feedback.category,
        location: feedback.email,
        state: feedback.state,
        status: feedback.status,
        priority: feedback.priority,
        upvotes: feedback.upvotes,
        reportedBy: feedback.reportedBy,
        reportedAt: feedback.createdAt.toISOString(),
      }
    });

    res.status(201).json({ data: feedback });
  } catch (error) {
    res.status(500).json({ error: 'Failed to save feedback' });
  }
});

app.delete('/api/feedback/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const feedback = await Feedback.findByIdAndDelete(req.params.id);
    if (!feedback) {
      return res.status(404).json({ error: 'Feedback not found' });
    }

    // Broadcast issue deletion to all connected clients
    broadcast({
      type: 'delete_issue',
      data: { id: feedback._id }
    });

    res.json({ message: 'Feedback deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete feedback' });
  }
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() });
});

// Admin announcement route
app.post('/api/announcements', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Broadcast announcement to all connected clients
    broadcast({
      type: 'announcement',
      data: {
        message,
        timestamp: new Date().toISOString(),
        admin: req.user.name || 'Admin'
      }
    });

    res.json({ message: 'Announcement sent successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to send announcement' });
  }
});



// Store connected clients
const clients = new Set();

// Broadcast function
const broadcast = (message) => {
  const messageStr = JSON.stringify(message);
  clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(messageStr);
    }
  });
};

// WebSocket connection handling
wss.on('connection', (ws) => {
  console.log('New WebSocket connection');
  clients.add(ws);

  ws.on('message', (message) => {
    try {
      const data = JSON.parse(message.toString());
      console.log('Received WebSocket message:', data);

      // Handle different message types if needed
      if (data.type === 'ping') {
        ws.send(JSON.stringify({ type: 'pong' }));
      }
    } catch (error) {
      console.error('WebSocket message error:', error);
    }
  });

  ws.on('close', () => {
    console.log('WebSocket connection closed');
    clients.delete(ws);
  });

  ws.on('error', (error) => {
    console.error('WebSocket error:', error);
    clients.delete(ws);
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

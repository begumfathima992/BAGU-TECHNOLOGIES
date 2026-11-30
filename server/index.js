import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import nodemailer from "nodemailer";

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const allowedOrigins = [
  ...(process.env.CLIENT_URL || "").split(","),
  "http://localhost:5173"
].map((origin) => origin.trim()).filter(Boolean);

app.disable("x-powered-by");
app.use(helmet());
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("Origin is not allowed by CORS."));
  },
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"]
}));
app.use(express.json({ limit: "20kb" }));

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Too many messages were sent. Please wait before trying again." }
});

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

app.post("/api/contact", contactLimiter, async (req, res) => {
  const {
    name,
    email,
    phone = "",
    service = "",
    message,
    type = "contact",
    businessName = "",
    website = "",
    companyWebsite = ""
  } = req.body ?? {};
  const clean = {
    name: typeof name === "string" ? name.trim() : "",
    email: typeof email === "string" ? email.trim() : "",
    phone: typeof phone === "string" ? phone.trim() : "",
    service: typeof service === "string" ? service.trim() : "",
    message: typeof message === "string" ? message.trim() : "",
    type: typeof type === "string" ? type.trim() : "",
    businessName: typeof businessName === "string" ? businessName.trim() : "",
    website: typeof website === "string" ? website.trim() : "",
    companyWebsite: typeof companyWebsite === "string" ? companyWebsite.trim() : ""
  };
  if (clean.companyWebsite) return res.status(200).json({ message: "Your message has been sent." });
  const fields = {};
  if (clean.name.length < 2 || clean.name.length > 100) fields.name = "Enter a name between 2 and 100 characters.";
  if (clean.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) fields.email = "Enter a valid email address.";
  if (clean.phone.length > 30) fields.phone = "Phone must be 30 characters or fewer.";
  if (clean.service.length > 100) fields.service = "Service must be 100 characters or fewer.";
  if (clean.message.length < 10 || clean.message.length > 5000) fields.message = "Enter a message between 10 and 5,000 characters.";
  if (!["contact", "website-review"].includes(clean.type)) fields.type = "Select a valid enquiry type.";
  if (clean.businessName.length > 120) fields.businessName = "Business name must be 120 characters or fewer.";
  if (clean.website.length > 250) fields.website = "Website or social handle must be 250 characters or fewer.";
  if (Object.keys(fields).length) return res.status(400).json({ error: "Please check the form and try again.", fields });

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !CONTACT_TO || !CONTACT_FROM) {
    console.error("Contact form unavailable: SMTP and contact environment variables are not fully configured.");
    return res.status(503).json({ error: "The contact form is temporarily unavailable. Please try again later." });
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: process.env.SMTP_SECURE === "true",
    auth: { user: SMTP_USER, pass: SMTP_PASS }
  });
  try {
    await transporter.sendMail({
      from: CONTACT_FROM,
      to: CONTACT_TO,
      replyTo: clean.email,
      subject: `${clean.type === "website-review" ? "Website review request" : "Website enquiry"} from ${clean.name}`,
      text: [
        `Enquiry type: ${clean.type}`,
        `Name: ${clean.name}`,
        `Business: ${clean.businessName || "Not provided"}`,
        `Website or social handle: ${clean.website || "Not provided"}`,
        `Email: ${clean.email}`,
        `Phone: ${clean.phone || "Not provided"}`,
        `Service: ${clean.service || "Not specified"}`,
        "",
        clean.message
      ].join("\n")
    });
    return res.status(200).json({ message: "Your message has been sent." });
  } catch (error) {
    console.error("Contact email delivery failed:", error);
    return res.status(502).json({ error: "We couldn’t send your message right now. Please try again later." });
  }
});

app.use((error, _req, res, _next) => {
  if (error instanceof SyntaxError && "body" in error) return res.status(400).json({ error: "Request body must be valid JSON." });
  if (error.message === "Origin is not allowed by CORS.") return res.status(403).json({ error: "This origin is not allowed." });
  console.error("Unhandled API error:", error);
  return res.status(500).json({ error: "An unexpected server error occurred." });
});

app.listen(PORT, () => console.log(`Bagu Technologies API listening on port ${PORT}`));

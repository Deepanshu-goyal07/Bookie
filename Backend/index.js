import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bookRoutes from "./route/book.route.js";
import userRouter from "./route/user.route.js";
import contactRoutes from "./route/contact.route.js";

const app = express();
const port = process.env.PORT || 4001;
const mongoURI = process.env.MONGODB_URI || "mongodb://localhost:27017/Books";

//  Middlewares
app.use(express.json());
app.use(cors());

//  MongoDB connection
mongoose.connect(mongoURI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(" DB Error:", err));

//  Routes setup
app.use("/api/books", bookRoutes);
app.use("/user", userRouter);
app.use("/api/contact", contactRoutes);

//  Server start (only when not running on Vercel serverless functions)
if (!process.env.VERCEL) {
  app.listen(port, () => {
    console.log(`Server running on port ${port}...`);
  });
}

export default app;

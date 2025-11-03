import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { sequelize } from "./src/products/models/index.js"; // ✅ Ensures associations load
import productRoutes from "./src/products/routes/productRoutes.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// ✅ Routes
app.use("/account", productRoutes);

(async () => {
  try {
    await sequelize.sync({ force: true }); // recreate tables with associations
    console.log("✅ SQLite database synced");
  } catch (error) {
    console.error("❌ Database error:", error);
  }
})();

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

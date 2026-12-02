import express from "express";
import cors from "cors";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { connectDB } from "./config/db.js";
import dishesRoutes from "./api/routes/dishes.route.js";
import chefsRoutes from "./api/routes/chefs.route.js";
import usersRoutes from "./api/routes/users.route.js";
import viewDishesRoutes from "./routes/dishes.route.js";
import viewChefsRoutes from "./routes/chefs.route.js";
import { ensureUserIndexes } from "./services/users.service.js";

const app = express();
const PORT = process.env.PORT || 3333;
const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use("/api/dishes", dishesRoutes);
app.use("/api/chefs", chefsRoutes);
app.use("/api/users", usersRoutes);
app.use("/", viewDishesRoutes);
app.use("/", viewChefsRoutes);

const startServer = async () => {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error("Falta configurar JWT_SECRET en backend/.env");
    }
    await connectDB();
    await ensureUserIndexes();
    app.listen(PORT, () => console.log(`Servidor corriendo en el puerto ${PORT}`));
  } catch (error) {
    console.error("Error al iniciar el servidor:", error);
    process.exit(1);
  }
};

startServer();

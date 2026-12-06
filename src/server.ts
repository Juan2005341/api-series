import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDatabase } from "./config/database";
import serieRoutes from "./routes/serieRoutes";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "API de Séries a funcionar!" });
});

app.use("/series", serieRoutes);

async function iniciarServidor(): Promise<void> {
  await connectDatabase();

  app.listen(PORT, () => {
    console.log(`Servidor a correr na porta ${PORT}`);
  });
}

iniciarServidor();
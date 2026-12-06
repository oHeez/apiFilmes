import dns from "node:dns";
dns.setServers(["1.1.1.1", "8.8.8.8"]);

import express from "express";
import cors from "cors";
import "dotenv/config";
import filmeRoutes from "./routes/filmeRoutes";
import { conectarBanco } from "./config/database";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API CopiFlix funcionando!");
});

app.use("/filmes", filmeRoutes);

const porta = process.env.PORT || 3000;

async function iniciarServidor() {
  await conectarBanco();
  app.listen(porta, () => {
    console.log("OK! Porta: " + porta);
  });
}

iniciarServidor();

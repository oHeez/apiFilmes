import mongoose from "mongoose";

// Faz a conexão com o banco MongoDB Atlas usando a string do .env
export async function conectarBanco() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("Defina MONGODB_URI no arquivo .env.");
  await mongoose.connect(uri);
  console.log("MongoDB conectado.");
}

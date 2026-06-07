const mongoose = require("mongoose");

async function connectDatabase() {
  try {
    const mongoUri = process.env.MONGODB_URI;

    if (!mongoUri) {
      throw new Error("MONGODB_URI nao foi definida. Verifique se existe um arquivo .env na raiz do projeto.");
    }

    await mongoose.connect(mongoUri);
    console.log("MongoDB conectado");
  } catch (error) {
    console.error("Erro ao conectar no MongoDB:", error.message);
    process.exit(1);
  }
}

module.exports = connectDatabase;

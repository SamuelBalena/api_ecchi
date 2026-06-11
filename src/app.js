require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const swaggerUi = require("swagger-ui-express");

const postRoutes = require("./routes/postRoutes");
const collectionRoutes = require("./routes/collectionRoutes");
const userRoutes = require("./routes/userRoutes");
const swaggerSpec = require("./config/swagger");
const { successResponse } = require("./utils/apiResponse");

const app = express();

app.use(cors());
app.use(express.json({ limit: "25mb" }));

app.get("/", (req, res) => {
  return successResponse(res, 200, "API do blog funcionando");
});

app.get("/status", (req, res) => {
  const databaseStatus = mongoose.connection.readyState === 1 ? "connected" : "disconnected";

  return successResponse(res, 200, "Status da API consultado com sucesso", {
    api: "online",
    database: databaseStatus,
    timestamp: new Date().toISOString()
  });
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/posts", postRoutes);
app.use("/collections", collectionRoutes);
app.use("/users", userRoutes);

module.exports = app;

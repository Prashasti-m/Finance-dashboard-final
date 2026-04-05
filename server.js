"use strict";

require("dotenv").config();

const http = require("http");
const app = require("./app");
const connectDB = require("./config/db");
const { PORT } = require("./config/constants");

const server = http.createServer(app);

const start = async () => {
  await connectDB();
  server.listen(PORT, () => {
    console.log(
      `Server running in ${process.env.NODE_ENV} mode on port ${PORT}`,
    );
  });
};

process.on("unhandledRejection", (err) => {
  console.error("Unhandled Rejection:", err.message);
  server.close(() => process.exit(1));
});

start();

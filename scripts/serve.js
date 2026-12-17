import express from "express";
import { registerSearchApi } from "./search-api.js";

const app = express();
const PORT = process.env.PORT || 5500;

app.use(express.json({ limit: "20kb" }));

registerSearchApi(app);

app.use(express.static("build"));

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Vapor is running on port ${PORT}`);
});

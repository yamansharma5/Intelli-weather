import app from "./src/app.js";
import dotenv from "dotenv";

dotenv.config();

import cors from "cors";
app.use(cors());

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("Welcome to the Weather Fashion API");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
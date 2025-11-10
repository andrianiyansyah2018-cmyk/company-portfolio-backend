import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

app.use(cors()); // ⬅️ penting!

app.get("/", (req, res) => {
  res.send("Backend API is running 🚀");
});

app.listen(PORT, () => console.log(`Server Berjalan di port ${PORT}`));

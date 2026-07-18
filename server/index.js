require("dotenv").config();

const express = require("express");
const cors = require("cors");
const fileUpload = require("express-fileupload");

const uploadRoute = require("./routes/upload");

const app = express();

app.use(cors());

app.use(express.json());

app.use(
  fileUpload({
    limits: {
      fileSize: 10 * 1024 * 1024,
    },
    abortOnLimit: true,
  })
);

app.use("/api", uploadRoute);

app.get("/", (req, res) => {
  res.send("Resume Analyzer API Running...");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
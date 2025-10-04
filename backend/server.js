require("dotenv").config();
const express = require("express");
const connectDB = require("../backend/src/config/db");
const route = require("../backend/src/routes/userRoutes");
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(cors());
app.get("/", (req, res) => {
  res.send({ message: "hello this is home page" });
});
connectDB();
app.use("/api", route);
const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`server is running on the port ${PORT}`);
});

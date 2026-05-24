const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/dbconfig"); //connects to db

dotenv.config();

connectDB();

const categoryRoutes = require("./routes/categoryRoutes");

const app = express();

app.use(cors());
app.use(express.json()); // middleware to convert json to js object // without this the "req.body in prodcont will not work"

app.use("/products", require("./routes/productRoutes"));

app.use("/categories", categoryRoutes);

app.get("/", (req, res) => {
  res.send("Inventory API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

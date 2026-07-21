const express = require("express");
const cors = require("cors");

const postRoutes = require("./routes/postRoutes");
const userRoutes = require("./routes/userRoutes");
const profileRoutes = require("./routes/profile");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/posts", postRoutes);

app.use("/api/users", userRoutes);

app.use("/api/profile", profileRoutes);



module.exports = app;



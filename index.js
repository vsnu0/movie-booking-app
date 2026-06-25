const express = require("express");
const env = require("dotenv");
// const bodyParser = require("body-parser");
const mongoose = require("mongoose");

env.config();
const app = express();

app.get("/", (req, res) => {
  res.send("hello world!");
});

app.get("/home", (req, res) => {
  return res.json({
    success: true,
  });
});

app.listen(process.env.PORT, async () => {
  console.log(`Example app listening on port ${process.env.PORT}`);

  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("Connected to mongo");
  } catch (err) {
    console.log("Not able to connect mongo");
    console.error(err);
  }
});

require("dotenv").config();
const express = require("express");
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/twitter", (req, res) => {
  res.send("Hello Twitter! Plij follow parrot__dude! do it!");
});

app.get("/login", (req, res) => {
  res.send("<h1>please login</h1>");
});

app.get("/popat", (req, res) => {
  res.send("<h1>popat</h1>");
});

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`);
});

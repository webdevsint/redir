const express = require("express");

const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.redirect("https://bisc25.onrender.com/");
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});

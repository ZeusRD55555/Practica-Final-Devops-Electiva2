const express = require("express");

function greeting() {
  return "Hola Mundo";
}

const app = express();

app.get("/", (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Hola Mundo</title>
</head>
<body>
  <h1>${greeting()}</h1>
</body>
</html>`);
});

module.exports = { app, greeting };

const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// Read an HTML file from the views folder and send it to the browser
function sendPage(res, fileName) {
  const filePath = path.join(__dirname, "views", fileName);

  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Error loading page");
    }
    res.send(data);
  });
}

app.get("/", (req, res) => sendPage(res, "index.html"));
app.get("/services", (req, res) => sendPage(res, "services.html"));
app.get("/gallery", (req, res) => sendPage(res, "gallery.html"));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
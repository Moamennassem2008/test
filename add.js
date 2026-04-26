import express from "express";
const app = express();
const port = 8000;
app.get("/", (req, res) => {
  res.send("panana");
});
app.listen(port, () => {
  console.log("runniappng on port ${port}");
});

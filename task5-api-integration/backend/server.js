const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let items = [];
let id = 1;

/* CREATE */
app.post("/api/items", (req, res) => {
  const item = { id: id++, name: req.body.name };
  items.push(item);
  res.json(item);
});

/* READ */
app.get("/api/items", (req, res) => {
  res.json(items);
});

/* UPDATE */
app.put("/api/items/:id", (req, res) => {
  const item = items.find(i => i.id == req.params.id);
  if (!item) return res.status(404).json("Not Found");
  item.name = req.body.name;
  res.json(item);
});

/* DELETE */
app.delete("/api/items/:id", (req, res) => {
  items = items.filter(i => i.id != req.params.id);
  res.json("Deleted");
});

app.listen(5000, () =>
  console.log("API running on http://localhost:5000")
);

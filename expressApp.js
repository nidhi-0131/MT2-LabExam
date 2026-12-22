import express from "express";
import http from "http";

const items = [
  { id: 1, name: "Basmati Rice", category: "Grains", unit: "1 kg", price: 120, stock: 50 },
  { id: 2, name: "Toor Dal", category: "Pulses", unit: "1 kg", price: 160, stock: 8 },
  { id: 3, name: "Butter", category: "Dairy", unit: "100 g", price: 56, stock: 30 },
];

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).send("<h1>Welcome to our Neighbourhood Grocery Store</h1>");
});

app.get("/timings", (req, res) => {
  res.send("<h1>Neighbourhood Grocery Store</h1><p>Open daily: 8:00 AM to 9:00 PM</p>");
});

app.get("/items", (req, res) => {
  res.status(200).json(items);
});

app.get("/items/low-stock", (req, res) => {
  res.status(200).json(items.filter((item) => item.stock < 10));
});

app.get("/items/:id", (req, res) => {
  const index = findIndexById(req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "Item not found" });
  }
  res.status(200).json(items[index]);
});

app.post("/items", (req, res) => {
  const { id, name, category, unit, price, stock } = req.body || {};
  const fields = [id, name, category, unit, price, stock];

  if (fields.some((field) => field === undefined || field === null || field === "")) {
    return res.status(400).json({ message: "All fields are required: id, name, category, unit, price, stock" });
  }
  if (!isPositiveNumber(price)) {
    return res.status(400).json({ message: "Price must be a positive number" });
  }
  if (findIndexById(id) !== -1) {
    return res.status(409).json({ message: "Item with this id already exists" });
  }

  const newItem = { id: Number(id), name, category, unit, price, stock };
  items.push(newItem);
  res.status(201).json({ message: "Item added successfully", item: newItem });
});

app.put("/items/:id", (req, res) => {
  const index = findIndexById(req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "Item not found" });
  }

  const updates = req.body || {};
  if (updates.price !== undefined && !isPositiveNumber(updates.price)) {
    return res.status(400).json({ message: "Price must be a positive number" });
  }

  items[index] = { ...items[index], ...updates, id: items[index].id };
  res.status(200).json({ message: "Item updated successfully", item: items[index] });
});

app.delete("/items/:id", (req, res) => {
  const index = findIndexById(req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "Item not found" });
  }
  const [deletedItem] = items.splice(index, 1);
  res.status(200).json({ message: "Item deleted successfully", item: deletedItem });
});

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

const server = http.createServer(app);

const findIndexById = (id) => items.findIndex((item) => item.id === Number(id));
const isPositiveNumber = (value) => typeof value === "number" && value > 0;

server.listen(4000, () => {
    console.log("Server is running on port 4000: http://localhost:4000");
});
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

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "application/json" });
});

server.listen(4000, () => {
    console.log("Server is running on port 4000: http://localhost:4000");
});
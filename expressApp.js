import express from "express";
import http from "http";

const app = express();
app.use(express.json());

const server = http.createServer(app);
server.listen(4000, () => {
    console.log("Server is running on port 4000");
});
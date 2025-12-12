const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();

app.use(express.json());
app.use(express.static("."));  // sirve tus archivos HTML, CSS y JS

const DB_PATH = path.join(__dirname, "users.json");

// Obtener todos los usuarios
app.get("/api/users", (req, res) => {
  const data = JSON.parse(fs.readFileSync(DB_PATH));
  res.json(data);
});

// Registrar usuario
app.post("/api/register", (req, res) => {
  const data = JSON.parse(fs.readFileSync(DB_PATH));

  const { email, password, phone, address } = req.body;

  if (data.users.some(u => u.email === email)) {
    return res.status(400).json({ message: "Email already registered" });
  }

  data.users.push({ email, password, phone, address });

  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));

  res.json({ message: "User registered successfully" });
});

// Login
app.post("/api/login", (req, res) => {
  const data = JSON.parse(fs.readFileSync(DB_PATH));

  const { email, password } = req.body;

  const user = data.users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    return res.status(400).json({ message: "Invalid email or password" });
  }

  res.json({ message: `Welcome back, ${email}` });
});

app.listen(3000, () => {
  console.log("Servidor activo en http://localhost:3000");
});

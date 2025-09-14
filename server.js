const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// lokasi file user
const usersFile = path.join(__dirname, 'users.json');

// middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'))); // serve HTML, CSS, JS
// Dashboard
app.get("/dashboard", (req, res) => {
  res.render("layout", { body: "<h1>Selamat Datang di Dashboard</h1>", title: "Dashboard" });
});


// helper baca user
function readUsers() {
  if (!fs.existsSync(usersFile)) return [];
  return JSON.parse(fs.readFileSync(usersFile));
}

// helper simpan user
function writeUsers(users) {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
}

// ---------------- API -----------------

// registrasi
app.post('/api/register', (req, res) => {
  const { name, username, password, role } = req.body;
  let users = readUsers();

  if (users.find(u => u.username === username)) {
    return res.status(400).json({ message: 'Username sudah dipakai' });
  }

  users.push({ name, username, password, role });
  writeUsers(users);
  res.json({ message: 'Registrasi berhasil' });
});

// login
app.post('/api/login', (req, res) => {
  const { username, password, role } = req.body;
  let users = readUsers();

  const user = users.find(
    u => u.username === username && u.password === password && u.role === role
  );

  if (!user) {
    return res.status(401).json({ message: 'Username/Password salah' });
  }

  res.json({ message: 'Login berhasil', user });
});

// ---------------- START -----------------
app.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});

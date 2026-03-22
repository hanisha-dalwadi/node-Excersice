const express = require('express');
const bcrypt = require('bcrypt');

const app = express();
app.use(express.json());

// Temporary database
const users = [];

// REGISTER
app.post('/register', async (req, res) => {
  const { username, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  users.push({
    username: username,
    password: hashedPassword
  });

  res.send("User Registered ✅");
});

// LOGIN
app.post('/login', async (req, res) => {
  const { username, password } = req.body;

  const user = users.find(u => u.username === username);

  if (!user) {
    return res.send("User not found ❌");
  }

  const match = await bcrypt.compare(password, user.password);

  if (match) {
    res.send("Login Successful ✅");
  } else {
    res.send("Wrong Password ❌");
  }
});

// SERVER
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
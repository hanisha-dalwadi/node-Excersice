const express = require("express");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");


const app = express();
app.use(express.json());
app.use(express.static("public"));

// 📁 Create keys folder
if (!fs.existsSync("keys")) {
  fs.mkdirSync("keys");
}

// 🔐 Generate keys (only first time)
if (!fs.existsSync("keys/private.pem")) {
  const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", {
    modulusLength: 2048,
  });

  fs.writeFileSync(
    "keys/public.pem",
    publicKey.export({ type: "pkcs1", format: "pem" })
  );

  fs.writeFileSync(
    "keys/private.pem",
    privateKey.export({ type: "pkcs1", format: "pem" })
  );

  console.log("✅ Keys generated!");
}

// 📖 Load keys
const publicKey = fs.readFileSync("keys/public.pem", "utf8");
const privateKey = fs.readFileSync("keys/private.pem", "utf8");

// 🔑 Send public key to frontend
app.get("/public-key", (req, res) => {
  res.send(publicKey);
});

// 🔐 Login API
app.post("/login", (req, res) => {
  try {
    const encryptedPassword = Buffer.from(req.body.password, "base64");

    const decrypted = crypto.privateDecrypt(
      privateKey,
      encryptedPassword
    );

    console.log("Decrypted password:", decrypted.toString());

    res.send("✅ Login success (demo)");
  } catch (err) {
    res.status(500).send("❌ Error decrypting");
  }
});

app.listen(3000, () => {
  console.log("🚀 Server running at http://localhost:3000");
});
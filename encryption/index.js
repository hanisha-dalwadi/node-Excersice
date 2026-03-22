const aes = require('./aes');
const rsa = require('./rsa');
const bcrypt = require('./bcrypt');

(async () => {

  // AES
  console.log("\n--- AES ---");
  const aesEnc = aes.encrypt("Hello AES");
  console.log("Encrypted:", aesEnc);
  console.log("Decrypted:", aes.decrypt(aesEnc));

  // RSA
  console.log("\n--- RSA ---");
  const rsaEnc = rsa.encrypt("Hello RSA");
  console.log("Encrypted:", rsaEnc.toString('hex'));
  console.log("Decrypted:", rsa.decrypt(rsaEnc));

  // bcrypt
  console.log("\n--- bcrypt ---");
  const password = "mypassword";
  const hash = await bcrypt.hashPassword(password);
  console.log("Hash:", hash);

  const match = await bcrypt.comparePassword(password, hash);
  console.log("Match:", match);

})();
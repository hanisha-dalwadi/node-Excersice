const crypto = require('crypto');

const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
  modulusLength: 2048,
});

function encrypt(text) {
  return crypto.publicEncrypt(publicKey, Buffer.from(text));
}

function decrypt(encrypted) {
  return crypto.privateDecrypt(privateKey, encrypted).toString();
}

module.exports = { encrypt, decrypt };
const admin = require("firebase-admin");
const serviceAccount = require("./ServiceAccountKey.json");

// Inisialisasi Firebase Admin
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

// Token device yang kamu dapat dari React Native app
const registrationToken = "dhT3JVvzRgWVNZ8iKOJmpl:APA91bFw68R4hSemXHDYyOANuN0GURbfcPzjXYRgEwFE9M7vIGp4x_aTGTxhmQO8s5dfHV7vikq-DFjimdotxBd9LtsRoFReGvG-dMC6iNg_37vsj89gF-4";

const message = {
  notification: {
    title: "Halo dari FCM!",
    body: "Ini pesan push notifikasi dari Node.js",
  },
  token: registrationToken,
};

// Kirim pesan
admin
  .messaging()
  .send(message)
  .then((response) => {
    console.log("Pesan terkirim:", response);
  })
  .catch((error) => {
    console.error("Gagal kirim pesan:", error);
  });
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(bodyParser.json());
app.use(cors());
app.use(express.static("public"));

app.post("/order", (req, res) => {
  const { nama, alamat, produk } = req.body;

  console.log("Order masuk:");
  console.log(nama, alamat, produk);

  // format pesan ke WhatsApp
  const pesan = `Halo Admin, saya mau order:
  
Nama: ${nama}
Alamat: ${alamat}
Produk: ${produk}`;

  const nomor = "6281515885918"; // GANTI NOMOR KAMU
  const url = `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;

  res.json({ url });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server jalan di port " + PORT);
});

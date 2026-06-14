function cekLaptop() {
  const status = document.getElementById("status");

  const kondisi = [
    "Masih hidup… entah kenapa",
    "CPU lagi nangis diam-diam",
    "Fan berdoa minta istirahat",
    "Sedang mempertanyakan eksistensi",
    "Mode: survival kentang aktif"
  ];

  const random = Math.floor(Math.random() * kondisi.length);
  status.innerText = kondisi[random];
}

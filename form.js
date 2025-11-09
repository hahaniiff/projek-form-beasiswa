// ====== Konfigurasi ======
const MIN_IP = 3.2;
const MIN_SMA = 80;

// ====== Elemen ======
const $ = s => document.querySelector(s);
const form = $("#beasiswaForm");
const elTotal = $("#totalIp");
const elRata  = $("#rataIp");
const elHasil  = $("#hasilRingkas");

// ====== Ambil Nilai IP ======
function ambilIP() {
  const ips = [];
  for (let i = 1; i <= 5; i++) {
    const v = parseFloat(form?.[`ip${i}`]?.value);
    if (!isNaN(v)) ips.push(v);
  }
  return ips;
}

// ====== Hitung Total & Rata-Rata ======
function hitungRataIP(ips) {
  const total = ips.reduce((a, b) => a + b, 0);
  const rata = total / ips.length;
  return { total, rata };
}

// ====== Tombol: Cek Rata-rata IP ======
const btnCekIp = $("#btnCekIp");

if (btnCekIp) {
  btnCekIp.addEventListener("click", () => {
    const ips = ambilIP();

    if (ips.length === 0) {
      alert("Masukkan nilai IP minimal 1 semester.");
      return;
    }

    const { total, rata } = hitungRataIP(ips);

    // Update UI
    if (elHasil) elHasil.hidden = false;
    if (elTotal) elTotal.textContent = total.toFixed(2);
    if (elRata)  elRata.textContent  = rata.toFixed(2);

    // ALERT (FIXED)
    alert(
      "Total IP: " + total.toFixed(2) + "\n" +
      "Rata-rata IP: " + rata.toFixed(2)
    );
  });
}

// ====== Submit Form ======
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    alert("Pendaftaran tersimpan. Terimakasih Telah mengisi Formulir");
    window.location.href = "index.html";
  });
}

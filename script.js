// ================= ABSEN MURID =================
function absen() {
  const nama = document.getElementById("nama").value.trim();
  const status = document.getElementById("status");

  if (!nama) {
    status.innerText = "❌ Nama wajib diisi";
    return;
  }

  let data = JSON.parse(localStorage.getItem("absensi")) || [];
  const today = new Date().toLocaleDateString();

  if (data.find(d => d.nama === nama && d.tanggal === today)) {
    status.innerText = "⚠️ Kamu sudah absen hari ini";
    return;
  }

  data.push({
    nama,
    tanggal: today,
    jam: new Date().toLocaleTimeString()
  });

  localStorage.setItem("absensi", JSON.stringify(data));
  status.innerText = "✅ Absen berhasil";
  document.getElementById("nama").value = "";
}

// ================= LOGIN GURU =================
function loginGuru() {
  const u = document.getElementById("user").value;
  const p = document.getElementById("pass").value;
  const msg = document.getElementById("msg");

  if (u === "guru" && p === "12345") {
    localStorage.setItem("guruLogin", "true");
    location.href = "guru.html";
  } else {
    msg.innerText = "❌ Username atau Password salah";
  }
}

// ================= PROTEKSI GURU =================
if (location.pathname.includes("guru.html")) {
  if (localStorage.getItem("guruLogin") !== "true") {
    location.href = "guru-login.html";
  }
}

// ================= LOAD DATA =================
const tabel = document.getElementById("tabel");
if (tabel) {
  const data = JSON.parse(localStorage.getItem("absensi")) || [];
  tabel.innerHTML = data.map(d => `
    <tr>
      <td>${d.nama}</td>
      <td>${d.tanggal}</td>
      <td>${d.jam}</td>
    </tr>
  `).join("");
}

// ================= RESET & LOGOUT =================
function resetData() {
  if (confirm("Yakin reset semua absensi?")) {
    localStorage.removeItem("absensi");
    location.reload();
  }
}

function logout() {
  localStorage.removeItem("guruLogin");
  location.href = "guru-login.html";
}
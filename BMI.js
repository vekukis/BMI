const teksBMI = document.getElementById("hasil-bmi");
const teksKeterangan = document.getElementById("keterangan");
const teksSaran = document.getElementById("saran");
const form = document.querySelector("form");

form.addEventListener("submit", hitungBMI);
form.addEventListener("reset", resetBMI);

function resetBMI() {
  teksBMI.textContent = 0;
  teksBMI.className = "";
  teksKeterangan.textContent = "N/A";
  teksSaran.textContent = "";
}

function hitungBMI(e) {
  e.preventDefault();

  const berat = parseFloat(form.berat.value);
  const tinggi = parseFloat(form.tinggi.value);
  const gender = form.gender.value;

  if (!gender) {
    alert("Tolong pilih jenis kelamin Anda terlebih dahulu");
    return;
  }

  if (isNaN(berat) || isNaN(tinggi) || berat <= 0 || tinggi <= 0) {
    alert("Masukkan berat dan tinggi Anda yang benar");
    return;
  }

  const tinggiMeter = tinggi / 100;
  const bmi = berat / Math.pow(tinggiMeter, 2);
  const kategori = tentukanKategori(bmi, gender);
  const saran = berikanSaran(kategori);

  teksBMI.textContent = bmi.toFixed(2);
  teksBMI.className = kategori;
  teksKeterangan.innerHTML = `Kamu <strong>${kategori}</strong> (${gender === 'pria' ? 'Pria' : 'Wanita'})`;
  teksSaran.textContent = saran;
}

function tentukanKategori(bmi, gender) {
  if (gender === 'wanita') {
    // Untuk wanita
    if (bmi < 18.0) {
      return "kurus";
    } else if (bmi < 24.5) {
      return "normal";
    } else if (bmi < 30) {
      return "kelebihan";
    } else {
      return "obesitas";
    }
  } else {
    // Untuk pria
    if (bmi < 18.5) {
      return "kurus";
    } else if (bmi < 25) {
      return "normal";
    } else if (bmi < 30) {
      return "kelebihan";
    } else {
      return "obesitas";
    }
  }
}

function berikanSaran(kategori) {
  switch (kategori) {
    case "kurus":
      return "Berat badan kamu kurang. Cobalah untuk makan makanan yang bergizi.";
    case "normal":
      return "Berat badan kamu cukup ideal. Tolong untuk mempertahankan pola hidup sehat dan olahraga teratur.";
    case "kelebihan":
      return "Berat badan kamu sedikit berlebihan. Cobalah untuk memperhatikan pola makan dan tingkatkan aktivitas fisik Anda.";
    case "obesitas":
      return "Badan kamu tidak sehat, segeralah olahraga dan perbaiki pola makanmu.";
    default:
      return "";
  }
}
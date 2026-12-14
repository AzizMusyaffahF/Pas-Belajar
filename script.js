"use strict";

/* ===== Data ===== */
const STYLES = ["visual", "auditori", "kinestetik"]; // urutan ini juga dipakai untuk menentukan pemenang jika skor seri

const QUESTIONS = [
  {
    q: "Saat mulai mempelajari materi baru yang banyak konsepnya, kamu paling gampang paham kalau...",
    o: [
      ["visual", "Melihat bagan, mind map, atau catatan berwarna."],
      ["auditori", "Mendengarkan penjelasan orang lain atau rekaman/video penjelasan."],
      ["kinestetik", "Langsung mencoba mengerjakan latihan soal atau praktik."]
    ]
  },
  {
    q: "Waktu guru atau dosen menerangkan di kelas, kebiasaanmu biasanya...",
    o: [
      ["visual", "Memperhatikan tulisan di papan/slide dan bikin catatan rapi."],
      ["auditori", "Fokus mendengarkan intonasi serta penjelasan lisan."],
      ["kinestetik", "Mencoret-coret, mengetuk pulpen, atau mengubah posisi duduk biar nggak bosan."]
    ]
  },
  {
    q: "Kalau lupa cara menyelesaikan suatu tugas, cara tercepat buatmu mengingatnya adalah...",
    o: [
      ["visual", "Membayangkan letak atau bentuk tampilan materinya di catatan/buku."],
      ["auditori", "Mengingat suara atau kalimat yang pernah diucapkan saat dijelaskan."],
      ["kinestetik", "Mengulang gerakan atau langkah praktik yang dulu pernah kamu lakukan."]
    ]
  },
  {
    q: "Saat belajar kelompok atau diskusi tugas, peran yang paling cocok buatmu adalah...",
    o: [
      ["visual", "Membuat rangkuman, tabel, atau slide poin-poin utama."],
      ["auditori", "Berdiskusi, tanya-jawab, atau menjelaskan ulang materi secara lisan."],
      ["kinestetik", "Menguji coba langsung di perangkat/alat atau mempraktikkan alurnya."]
    ]
  },
  {
    q: "Untuk menghafal istilah, rumus, atau kosakata sebelum ujian, kamu cenderung...",
    o: [
      ["visual", "Menulis ulang, menstabilo bagian penting, atau menempel catatan."],
      ["auditori", "Membacanya keras-keras atau mengulanginya sambil didengarkan."],
      ["kinestetik", "Berjalan mondar-mandir sambil menghafal atau memakai flashcard yang digerakkan/disusun."]
    ]
  },
  {
    q: "Format materi belajar online yang paling bikin kamu betah adalah...",
    o: [
      ["visual", "Infografis, diagram alur, dan teks berstruktur dengan contoh gambar."],
      ["auditori", "Penjelasan suara/video yang jelas dan runtut tanpa terlalu banyak teks panjang."],
      ["kinestetik", "Interactive demo, kuis praktik, atau proyek kecil yang bisa langsung dicoba."]
    ]
  },
  {
    q: "Saat mengerjakan soal hitungan atau analisis yang cukup rumit, langkah pertamamu adalah...",
    o: [
      ["visual", "Menggambar sketsa, tabel, atau menandai angka-angka penting."],
      ["auditori", "Menggumamkan alur soalnya pelan-pelan supaya makin jelas."],
      ["kinestetik", "Langsung mencoba menuliskan percobaan langkah demi langkah di kertas/layar."]
    ]
  },
  {
    q: "Suasana belajar yang paling membantu kamu fokus menjelang deadline atau ujian adalah...",
    o: [
      ["visual", "Meja rapi dengan visual yang tenang dan catatan yang terorganisir."],
      ["auditori", "Ruang yang pas untuk diskusi atau pakai audio/musik latar yang mendukung fokus."],
      ["kinestetik", "Sesi belajar pendek diselingi jeda gerak/peregangan dan langsung praktik."]
    ]
  }
];

const RESULTS = {
  visual: {
    label: "Visual",
    color: "var(--visual)",
    desc: "Kamu paling mudah paham lewat apa yang bisa dilihat: warna, bentuk, diagram, dan susunan yang rapi.",
    tips: [
      "Ubah catatan jadi mind map atau tabel perbandingan, lalu pakai warna berbeda untuk tiap topik.",
      "Stabilo hanya istilah kunci, bukan satu paragraf penuh, supaya mata langsung menangkap intinya.",
      "Sebelum ujian, gambar ulang diagram atau alur materi dari ingatan, lalu cocokkan dengan catatan."
    ]
  },
  auditori: {
    label: "Auditori",
    color: "var(--auditori)",
    desc: "Kamu paling mudah paham lewat suara: penjelasan lisan, diskusi, dan mengulang dengan kata-katamu sendiri.",
    tips: [
      "Rekam ringkasan materi dengan suaramu sendiri, lalu putar ulang saat di jalan atau sebelum tidur.",
      "Jelaskan materi ke teman (atau ke diri sendiri) seolah kamu yang mengajar. Bagian yang tersendat berarti belum paham.",
      "Ikuti diskusi kelompok dan tanya-jawab. Kalau perlu, belajar dengan video penjelasan yang runtut."
    ]
  },
  kinestetik: {
    label: "Kinestetik",
    color: "var(--kinestetik)",
    desc: "Kamu paling mudah paham lewat aksi: mencoba langsung, bergerak, dan belajar dari praktik.",
    tips: [
      "Langsung kerjakan latihan soal atau proyek kecil setelah membaca satu bagian materi, jangan menunggu selesai semua.",
      "Belajar dalam sesi 25 menit, lalu beri jeda 5 menit untuk bergerak atau peregangan.",
      "Pakai flashcard yang bisa disusun atau dikelompokkan, dan hafalkan sambil berjalan."
    ]
  }
};

/* ===== State (hanya di memori browser) ===== */
const state = { index: 0, answers: [], user: { nama: "", email: "" } };

/* ===== Elemen ===== */
const $ = (id) => document.getElementById(id);
const screens = { landing: $("landing"), kuis: $("kuis"), form: $("form"), hasil: $("hasil") };

function show(name) {
  Object.entries(screens).forEach(([key, el]) => el.classList.toggle("active", key === name));
  window.scrollTo({ top: 0 });
}

/* ===== Kuis ===== */
function renderQuestion() {
  const { q, o } = QUESTIONS[state.index];
  const total = QUESTIONS.length;
  const letters = ["A", "B", "C"];

  $("progress-teks").textContent = `Soal ${state.index + 1} dari ${total}`;
  $("progress-bar").style.width = `${((state.index + 1) / total) * 100}%`;
  document.querySelector(".progress").setAttribute("aria-valuenow", state.index + 1);
  $("soal-teks").textContent = q;
  $("btn-kembali").hidden = state.index === 0;

  const wrap = $("opsi");
  wrap.innerHTML = "";
  o.forEach(([style, text], i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    if (state.answers[state.index] === style) btn.classList.add("dipilih");

    const badge = document.createElement("span");
    badge.className = "huruf";
    badge.textContent = letters[i];
    const label = document.createElement("span");
    label.textContent = text;

    btn.append(badge, label);
    btn.addEventListener("click", () => choose(style));
    wrap.appendChild(btn);
  });
}

function choose(style) {
  state.answers[state.index] = style;
  if (state.index < QUESTIONS.length - 1) {
    state.index++;
    renderQuestion();
  } else {
    show("form"); // soal terakhir: tampilkan form dulu, bukan hasil
    $("nama").focus();
  }
}

/* ===== Form ===== */
function validateForm() {
  const nama = $("nama").value.trim();
  const email = $("email").value.trim();
  let ok = true;

  $("err-nama").textContent = "";
  $("err-email").textContent = "";
  $("nama").classList.remove("invalid");
  $("email").classList.remove("invalid");

  if (!nama) {
    $("err-nama").textContent = "Nama wajib diisi.";
    $("nama").classList.add("invalid");
    ok = false;
  }
  if (!email) {
    $("err-email").textContent = "Email wajib diisi.";
    $("email").classList.add("invalid");
    ok = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    $("err-email").textContent = "Format email belum benar, contoh: nama@email.com.";
    $("email").classList.add("invalid");
    ok = false;
  }
  if (ok) state.user = { nama, email };
  return ok;
}

/* ===== Hasil ===== */
function computeScores() {
  const scores = { visual: 0, auditori: 0, kinestetik: 0 };
  state.answers.forEach((s) => { scores[s] += 1; });
  const max = Math.max(...Object.values(scores));
  const tied = STYLES.filter((s) => scores[s] === max);

  // Seri: pemenang = gaya seri yang dijawab terakhir; jika masih sama, ikut urutan STYLES.
  let winner = tied[0];
  if (tied.length > 1) {
    for (let i = state.answers.length - 1; i >= 0; i--) {
      if (tied.includes(state.answers[i])) { winner = state.answers[i]; break; }
    }
  }
  return { scores, winner, tied };
}

function renderResult() {
  const { scores, winner, tied } = computeScores();
  const r = RESULTS[winner];

  $("sapaan").textContent = `Hasil untuk ${state.user.nama}`;
  $("hasil-judul").textContent = `Gaya belajarmu: ${r.label}`;
  $("hasil-deskripsi").textContent = r.desc;

  const note = $("hasil-seri");
  if (tied.length > 1) {
    const names = tied.map((s) => RESULTS[s].label).join(" dan ");
    note.textContent = `Skor ${names} sama. Jawaban terakhirmu condong ke ${r.label}, tapi tips gaya lain juga layak dicoba.`;
    note.hidden = false;
  } else {
    note.hidden = true;
  }

  const skor = $("skor");
  skor.innerHTML = "";
  STYLES.forEach((s) => {
    const row = document.createElement("div");
    row.className = "skor-baris";
    const name = document.createElement("span");
    name.textContent = RESULTS[s].label;
    const bar = document.createElement("div");
    bar.className = "skor-bar";
    const fill = document.createElement("span");
    fill.style.background = RESULTS[s].color;
    fill.style.width = "0";
    bar.appendChild(fill);
    const val = document.createElement("span");
    val.className = "skor-nilai";
    val.textContent = scores[s];
    row.append(name, bar, val);
    skor.appendChild(row);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      fill.style.width = `${(scores[s] / QUESTIONS.length) * 100}%`;
    }));
  });

  const tips = $("tips");
  tips.innerHTML = "";
  r.tips.forEach((t) => {
    const li = document.createElement("li");
    li.textContent = t;
    tips.appendChild(li);
  });
}

/* ===== Event ===== */
$("btn-mulai").addEventListener("click", () => {
  state.index = 0;
  state.answers = [];
  renderQuestion();
  show("kuis");
});

$("btn-kembali").addEventListener("click", () => {
  if (state.index > 0) {
    state.index--;
    renderQuestion();
  }
});

$("form-data").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validateForm()) return;
  renderResult();
  show("hasil");
});

$("btn-ulang").addEventListener("click", () => {
  state.index = 0;
  state.answers = [];
  state.user = { nama: "", email: "" };
  $("form-data").reset();
  show("landing");
});

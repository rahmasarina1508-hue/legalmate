// =====================================
// PENGATURAN WEBSITE
// =====================================

// Ganti dengan tautan Google Drive Creative Contract Kit milikmu.
const CONTRACT_KIT_URL = "TEMPELKAN_LINK_GOOGLE_DRIVE_DI_SINI";


// =====================================
// NAVIGASI HALAMAN
// =====================================

function showPage(pageId) {
  const pages = document.querySelectorAll(".page");

  pages.forEach(page => {
    page.classList.remove("active");
  });

  const selectedPage = document.getElementById(pageId);

  if (selectedPage) {
    selectedPage.classList.add("active");
  }

  document.getElementById("mainNav").classList.remove("show");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

function toggleMenu() {
  document.getElementById("mainNav").classList.toggle("show");
}


// =====================================
// DATA ARTIKEL LEGAL LIBRARY
// =====================================

const articles = [
  {
    category: "Kontrak",
    symbol: "§",
    title: "Mengenal Perjanjian Kerja Freelance",
    description: "Memahami pentingnya kesepakatan tertulis sebelum memulai pekerjaan dengan klien.",
    body: [
      "Pekerjaan freelance umumnya melibatkan kesepakatan antara pemberi kerja dan pekerja independen mengenai suatu layanan atau hasil pekerjaan.",
      "Kesepakatan sebaiknya menjelaskan identitas para pihak, ruang lingkup pekerjaan, tenggat waktu, nilai pembayaran, cara pembayaran, serta hak dan kewajiban masing-masing pihak.",
      "Dalam hukum perdata Indonesia, Pasal 1320 KUHPerdata mengatur syarat sahnya perjanjian. Sementara itu, Pasal 1338 KUHPerdata berkaitan dengan kekuatan mengikat perjanjian yang dibuat secara sah.",
      "Dokumentasi kesepakatan membantu para pihak memiliki pemahaman yang sama dan dapat mengurangi risiko kesalahpahaman."
    ]
  },
  {
    category: "Hak Cipta",
    symbol: "©",
    title: "Memahami Hak Cipta atas Karya Kreatif",
    description: "Mengenal perlindungan hukum terhadap karya desain, tulisan, fotografi, dan karya seni.",
    body: [
      "Hak cipta merupakan hak eksklusif pencipta yang timbul secara otomatis berdasarkan prinsip deklaratif setelah suatu ciptaan diwujudkan dalam bentuk nyata.",
      "Di Indonesia, pengaturan hak cipta terdapat dalam Undang-Undang Nomor 28 Tahun 2014 tentang Hak Cipta.",
      "Pekerja kreatif perlu memahami perbedaan antara pencipta, pemegang hak cipta, dan pihak yang memperoleh izin untuk menggunakan suatu karya.",
      "Sebelum menyerahkan atau mengizinkan penggunaan karya, para pihak sebaiknya menjelaskan secara tertulis tujuan penggunaan, batas izin, jangka waktu, dan bentuk pemanfaatannya."
    ]
  },
  {
    category: "Pembayaran",
    symbol: "Rp",
    title: "Mengatur Sistem Pembayaran dengan Klien",
    description: "Hal-hal yang perlu diperjelas agar pembayaran pekerjaan tidak menimbulkan kesalahpahaman.",
    body: [
      "Pembayaran merupakan salah satu bagian penting dalam hubungan kerja antara pekerja kreatif dan klien.",
      "Sebelum pekerjaan dimulai, para pihak sebaiknya menyepakati jumlah biaya, metode pembayaran, jadwal pembayaran, serta ketentuan uang muka apabila digunakan.",
      "Kesepakatan juga dapat menjelaskan tahapan pembayaran, misalnya pembayaran awal, pembayaran setelah tahap tertentu, dan pelunasan setelah pekerjaan diserahkan.",
      "Simpan bukti komunikasi, tagihan, dan pembayaran sebagai dokumentasi apabila di kemudian hari muncul perbedaan pemahaman."
    ]
  },
  {
    category: "Kerja Sama",
    symbol: "↔",
    title: "Menentukan Ruang Lingkup Pekerjaan",
    description: "Menghindari perbedaan ekspektasi mengenai hasil pekerjaan dan tanggung jawab.",
    body: [
      "Ruang lingkup pekerjaan menjelaskan apa yang harus dikerjakan, hasil apa yang harus diserahkan, dan batas tanggung jawab masing-masing pihak.",
      "Contohnya, dalam pekerjaan desain grafis, kesepakatan dapat mencantumkan jumlah desain, ukuran, format berkas, tenggat waktu, dan jumlah revisi.",
      "Ruang lingkup yang jelas membantu menghindari pekerjaan tambahan yang tidak termasuk dalam kesepakatan awal.",
      "Apabila terdapat perubahan pekerjaan, para pihak sebaiknya membicarakan dan mendokumentasikan perubahan tersebut sebelum dilaksanakan."
    ]
  },
  {
    category: "Kontrak",
    symbol: "✎",
    title: "Pentingnya Ketentuan Revisi dalam Kontrak",
    description: "Memahami cara mengatur revisi agar proses kerja tetap terarah.",
    body: [
      "Revisi merupakan bagian yang sering ditemukan dalam pekerjaan kreatif. Namun, tidak semua perubahan dapat dianggap sebagai revisi biasa.",
      "Kesepakatan dapat menentukan jumlah revisi yang termasuk dalam biaya awal, batas waktu pengajuan revisi, serta biaya tambahan apabila terdapat perubahan besar.",
      "Perlu dibedakan antara koreksi terhadap hasil yang belum sesuai dengan kesepakatan dan permintaan baru yang mengubah ruang lingkup pekerjaan.",
      "Ketentuan yang jelas membantu klien dan pekerja kreatif memahami batas pekerjaan sejak awal."
    ]
  },
  {
    category: "Hak Cipta",
    symbol: "✦",
    title: "Penggunaan Karya oleh Klien",
    description: "Mengapa izin penggunaan karya perlu dijelaskan dalam kesepakatan.",
    body: [
      "Penyerahan hasil pekerjaan tidak selalu berarti seluruh hak atas suatu karya otomatis berpindah kepada klien.",
      "Para pihak perlu menjelaskan apakah klien memperoleh izin penggunaan atau terjadi pengalihan hak sesuai ketentuan hukum yang berlaku.",
      "Kesepakatan dapat menjelaskan media penggunaan, tujuan pemanfaatan, jangka waktu, wilayah penggunaan, dan bentuk penggunaan karya.",
      "Pengaturan tersebut membantu mengurangi risiko penggunaan karya di luar kesepakatan."
    ]
  },
  {
    category: "Kerja Sama",
    symbol: "!",
    title: "Mengantisipasi Pembatalan Kerja Sama",
    description: "Hal yang sebaiknya dibicarakan apabila proyek tidak dapat dilanjutkan.",
    body: [
      "Pembatalan proyek dapat terjadi karena perubahan kebutuhan, kendala waktu, atau keadaan lain yang membuat pekerjaan tidak dapat diteruskan.",
      "Para pihak dapat menyepakati prosedur pemberitahuan pembatalan, pembayaran atas pekerjaan yang sudah dilakukan, dan penyerahan hasil sementara.",
      "Ketentuan pembatalan sebaiknya disusun secara jelas dan wajar serta tidak bertentangan dengan peraturan perundang-undangan.",
      "Komunikasi tertulis mengenai pembatalan juga dapat membantu menjaga dokumentasi hubungan kerja."
    ]
  },
  {
    category: "Pembayaran",
    symbol: "▤",
    title: "Dokumentasi dalam Hubungan Kerja",
    description: "Mengenal pentingnya menyimpan bukti kesepakatan dan komunikasi.",
    body: [
      "Dokumentasi merupakan bagian penting dalam hubungan profesional, terutama ketika pekerjaan dilakukan tanpa pertemuan langsung.",
      "Dokumen yang dapat disimpan antara lain penawaran harga, persetujuan proyek, kontrak, tagihan, bukti pembayaran, dan komunikasi mengenai perubahan pekerjaan.",
      "Dokumentasi dapat membantu para pihak mengingat kembali isi kesepakatan dan menjelaskan kronologi apabila muncul perselisihan.",
      "Pastikan dokumen disimpan dengan aman dan informasi pribadi pihak lain tidak dibagikan tanpa dasar yang tepat."
    ]
  }
];


// =====================================
// MENAMPILKAN ARTIKEL
// =====================================

let currentCategory = "Semua";

function renderArticles() {
  const grid = document.getElementById("articleGrid");
  const searchValue = document
    .getElementById("articleSearch")
    .value
    .toLowerCase();

  const filtered = articles.filter(article => {
    const matchesCategory =
      currentCategory === "Semua" ||
      article.category === currentCategory;

    const matchesSearch =
      article.title.toLowerCase().includes(searchValue) ||
      article.description.toLowerCase().includes(searchValue) ||
      article.category.toLowerCase().includes(searchValue);

    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="no-result">
        <h3>Artikel tidak ditemukan</h3>
        <p>Coba gunakan kata kunci atau kategori lainnya.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(article => {
    const originalIndex = articles.indexOf(article);

    return `
      <article class="article-card">
        <div class="article-art">${article.symbol}</div>
        <div class="article-info">
          <span class="article-tag">${article.category}</span>
          <h3>${article.title}</h3>
          <p>${article.description}</p>
          <button class="read-more" onclick="openArticle(${originalIndex})">
            Baca selengkapnya →
          </button>
        </div>
      </article>
    `;
  }).join("");
}

function filterArticles() {
  renderArticles();
}

function filterCategory(category, button) {
  currentCategory = category;

  document.querySelectorAll(".category").forEach(item => {
    item.classList.remove("active");
  });

  button.classList.add("active");
  renderArticles();
}


// =====================================
// MODAL ARTIKEL
// =====================================

function openArticle(index) {
  const article = articles[index];

  document.getElementById("modalCategory").textContent =
    article.category;

  document.getElementById("modalTitle").textContent =
    article.title;

  document.getElementById("modalBody").innerHTML =
    article.body.map(paragraph =>
      `<p>${escapeHTML(paragraph)}</p>`
    ).join("");

  document.getElementById("articleModal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("articleModal").classList.add("hidden");
}

document.getElementById("articleModal").addEventListener("click", function(event) {
  if (event.target === this) {
    closeModal();
  }
});

function escapeHTML(text) {
  return String(text).replace(/[&<>"']/g, character => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };

    return entities[character];
  });
}


// =====================================
// ISSUE CHECKER
// =====================================

const questions = [
  {
    title: "Apa permasalahan yang sedang kamu hadapi?",
    description: "Pilih satu topik yang paling mendekati keadaanmu.",
    options: [
      "Belum memiliki perjanjian tertulis dengan klien.",
      "Mengalami masalah pembayaran pekerjaan.",
      "Karya digunakan tanpa kejelasan izin.",
      "Klien meminta pekerjaan tambahan di luar kesepakatan."
    ]
  },
  {
    title: "Apakah sebelumnya sudah ada kesepakatan?",
    description: "Kesepakatan dapat dibuat secara tertulis maupun melalui komunikasi.",
    options: [
      "Sudah ada kontrak atau dokumen tertulis.",
      "Hanya melalui pesan atau komunikasi lisan.",
      "Belum ada kesepakatan yang jelas.",
      "Saya belum yakin."
    ]
  },
  {
    title: "Apakah permasalahan tersebut sudah dibicarakan?",
    description: "Pilih keadaan komunikasi yang paling sesuai.",
    options: [
      "Sudah dibicarakan, tetapi belum menemukan kesepakatan.",
      "Sudah dibicarakan dan sedang mencari solusi.",
      "Belum dibicarakan dengan pihak terkait.",
      "Saya belum mengetahui langkah yang tepat."
    ]
  },
  {
    title: "Informasi apa yang paling ingin kamu pahami?",
    description: "Pilih kebutuhan informasi yang paling sesuai.",
    options: [
      "Hak dan kewajiban para pihak.",
      "Isi dan kekuatan perjanjian.",
      "Perlindungan hak cipta.",
      "Penyelesaian perselisihan."
    ]
  }
];

let currentQuestion = 0;
let answers = [];

function renderQuestion() {
  const question = questions[currentQuestion];

  document.getElementById("stepCounter").textContent =
    `PERTANYAAN ${currentQuestion + 1} DARI ${questions.length}`;

  document.getElementById("progressBar").style.width =
    `${((currentQuestion + 1) / questions.length) * 100}%`;

  document.getElementById("questionArea").innerHTML = `
    <h2 class="question-title">${question.title}</h2>
    <p class="question-description">${question.description}</p>

    <div class="answer-list">
      ${question.options.map((option, index) => `
        <label class="answer-option">
          <input
            type="radio"
            name="checkerAnswer"
            value="${index}"
            ${answers[currentQuestion] === index ? "checked" : ""}
          >
          ${option}
        </label>
      `).join("")}
    </div>
  `;

  document.getElementById("backBtn").disabled =
    currentQuestion === 0;

  document.getElementById("nextBtn").textContent =
    currentQuestion === questions.length - 1
      ? "Lihat Hasil"
      : "Selanjutnya →";
}

function nextQuestion() {
  const selected = document.querySelector(
    'input[name="checkerAnswer"]:checked'
  );

  if (!selected) {
    alert("Silakan pilih salah satu jawaban terlebih dahulu.");
    return;
  }

  answers[currentQuestion] = Number(selected.value);

  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    showCheckerResult();
  }
}

function previousQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    renderQuestion();
  }
}

function showCheckerResult() {
  const resultBox = document.getElementById("checkerResult");

  const firstAnswer = answers[0];

  let title = "";
  let description = "";
  let recommendation = "";

  if (firstAnswer === 0) {
    title = "Topik: Perjanjian Kerja Freelance";
    description =
      "Permasalahan yang kamu pilih berkaitan dengan kejelasan kesepakatan kerja. Dalam hubungan kerja freelance, para pihak sebaiknya memahami ruang lingkup pekerjaan, pembayaran, tenggat waktu, serta tanggung jawab masing-masing.";
    recommendation =
      "Pelajari artikel tentang perjanjian kerja freelance dan ruang lingkup pekerjaan di Legal Library.";
  } else if (firstAnswer === 1) {
    title = "Topik: Pembayaran dalam Kerja Sama";
    description =
      "Permasalahan yang kamu pilih berkaitan dengan kewajiban pembayaran. Penting untuk meninjau kembali kesepakatan mengenai nilai pekerjaan, jadwal pembayaran, dan bukti komunikasi.";
    recommendation =
      "Pelajari artikel tentang sistem pembayaran dan dokumentasi hubungan kerja.";
  } else if (firstAnswer === 2) {
    title = "Topik: Hak Cipta dan Penggunaan Karya";
    description =
      "Permasalahan yang kamu pilih berkaitan dengan penggunaan karya kreatif. Perlu dipahami siapa pencipta atau pemegang hak, serta apakah penggunaan karya telah memperoleh izin yang diperlukan.";
    recommendation =
      "Pelajari artikel tentang hak cipta dan penggunaan karya oleh klien.";
  } else {
    title = "Topik: Ruang Lingkup dan Perubahan Pekerjaan";
    description =
      "Permasalahan yang kamu pilih berkaitan dengan batas pekerjaan dan perubahan permintaan klien. Periksa kembali ruang lingkup yang disepakati dan dokumentasikan setiap perubahan.";
    recommendation =
      "Pelajari artikel tentang ruang lingkup pekerjaan dan ketentuan revisi.";
  }

  resultBox.innerHTML = `
    <h3>${title}</h3>
    <p>${description}</p>
    <p><strong>Saran pembelajaran:</strong> ${recommendation}</p>
    <p><strong>Jawaban tambahanmu:</strong></p>
    <p>
      Kesepakatan: ${questions[1].options[answers[1]]}<br>
      Komunikasi: ${questions[2].options[answers[2]]}<br>
      Informasi yang dibutuhkan: ${questions[3].options[answers[3]]}
    </p>
    <p>
      Hasil ini merupakan panduan edukatif awal, bukan kesimpulan hukum
      atau penilaian terhadap suatu perkara.
    </p>
    <button class="btn btn-primary" onclick="showPage('library')">
      Buka Legal Library
    </button>
    <button class="btn btn-light" onclick="resetChecker()">
      Ulangi Pemeriksaan
    </button>
  `;

  document.getElementById("questionArea").classList.add("hidden");
  document.querySelector(".checker-actions").classList.add("hidden");
  resultBox.classList.remove("hidden");
}

function resetChecker() {
  currentQuestion = 0;
  answers = [];

  document.getElementById("questionArea").classList.remove("hidden");
  document.querySelector(".checker-actions").classList.remove("hidden");
  document.getElementById("checkerResult").classList.add("hidden");

  renderQuestion();
}


// =====================================
// CREATIVE CONTRACT KIT
// =====================================

function openKit() {
  if (
    CONTRACT_KIT_URL ===
    "TEMPELKAN_LINK_GOOGLE_DRIVE_DI_SINI"
  ) {
    alert(
      "Tautan Creative Contract Kit belum dipasang. Silakan masukkan tautan Google Drive pada bagian pengaturan JavaScript."
    );
    return;
  }

  window.open(CONTRACT_KIT_URL, "_blank", "noopener,noreferrer");
}


// =====================================
// FORMULIR PERMINTAAN INFORMASI
// =====================================

document.getElementById("requestForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("visitorName").value.trim();
  const topic = document.getElementById("requestTopic").value;

  const feedback = document.getElementById("formFeedback");

  feedback.textContent =
    `Terima kasih, ${name}! Permintaan mengenai "${topic}" berhasil disimulasikan. Pada versi demonstrasi ini, formulir tidak dikirim atau disimpan.`;

  feedback.classList.remove("hidden");

  this.reset();
});


// =====================================
// INISIALISASI WEBSITE
// =====================================

renderArticles();
renderQuestion();

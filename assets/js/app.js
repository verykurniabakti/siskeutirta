/* ================================
   DASHBOARD UNIVERSITAS
================================ */
function initUniversitasDashboard() {
  const dataFakultas = [
    {
      nama: "Fakultas Sains & Teknologi",
      pembayaran: 1250000000,
      realisasi: 0.62,
      pengeluaran: 840000000
    },
    {
      nama: "Fakultas Ekonomi & Bisnis",
      pembayaran: 980000000,
      realisasi: 0.55,
      pengeluaran: 610000000
    },
    {
      nama: "Fakultas Ilmu Sosial & Humaniora",
      pembayaran: 730000000,
      realisasi: 0.48,
      pengeluaran: 420000000
    }
  ];

  document.getElementById("kpi-pembayaran").textContent =
    "Rp " + dataFakultas.reduce((a, b) => a + b.pembayaran, 0).toLocaleString("id-ID");

  document.getElementById("kpi-pengeluaran").textContent =
    "Rp " + dataFakultas.reduce((a, b) => a + b.pengeluaran, 0).toLocaleString("id-ID");

  document.getElementById("kpi-aset").textContent = "Rp 6.500.000.000";

  const persen = Math.round(
    dataFakultas.reduce((a, b) => a + b.pengeluaran, 0) / 4000000000 * 100
  );

  document.getElementById("kpi-anggaran").textContent = persen + "%";
  document.getElementById("progress-anggaran").style.width = persen + "%";

  const tbody = document.getElementById("table-fakultas");
  tbody.innerHTML = "";
  dataFakultas.forEach(f => {
    tbody.innerHTML += `
      <tr>
        <td>${f.nama}</td>
        <td>Rp ${f.pembayaran.toLocaleString("id-ID")}</td>
        <td>${Math.round(f.realisasi * 100)}%</td>
        <td>Rp ${f.pengeluaran.toLocaleString("id-ID")}</td>
      </tr>
    `;
  });
}



/* ================================
   PEMBAYARAN MAHASISWA
================================ */
function initPembayaranMahasiswa() {
  const data = [
    {
      nama: "Aulia Rahma",
      nim: "20201001",
      fakultas: "Fakultas Sains & Teknologi",
      prodi: "Informatika",
      tagihan: 4500000,
      status: "Lunas"
    },
    {
      nama: "Bima Pratama",
      nim: "20201002",
      fakultas: "Fakultas Sains & Teknologi",
      prodi: "Sistem Informasi",
      tagihan: 4500000,
      status: "Belum Bayar"
    },
    {
      nama: "Citra Lestari",
      nim: "20202011",
      fakultas: "Fakultas Ekonomi & Bisnis",
      prodi: "Manajemen",
      tagihan: 4500000,
      status: "Pending"
    },
    {
      nama: "Dewi Anggraini",
      nim: "20203021",
      fakultas: "Fakultas Ilmu Sosial & Humaniora",
      prodi: "Psikologi",
      tagihan: 4500000,
      status: "Lunas"
    }
  ];

  const fakultasList = [...new Set(data.map(d => d.fakultas))];
  const fakultasSelect = document.getElementById("filter-fakultas");
  fakultasList.forEach(f => fakultasSelect.innerHTML += `<option value="${f}">${f}</option>`);

  const prodiList = [...new Set(data.map(d => d.prodi))];
  const prodiSelect = document.getElementById("filter-prodi");
  prodiList.forEach(p => prodiSelect.innerHTML += `<option value="${p}">${p}</option>`);

  function renderTable() {
    const fFilter = fakultasSelect.value;
    const pFilter = prodiSelect.value;

    const filtered = data.filter(d =>
      (fFilter === "" || d.fakultas === fFilter) &&
      (pFilter === "" || d.prodi === pFilter)
    );

    const tbody = document.getElementById("table-mahasiswa");
    tbody.innerHTML = "";

    filtered.forEach(d => {
      tbody.innerHTML += `
        <tr>
          <td>${d.nama}</td>
          <td>${d.nim}</td>
          <td>${d.fakultas}</td>
          <td>${d.prodi}</td>
          <td>Rp ${d.tagihan.toLocaleString("id-ID")}</td>
          <td>${d.status}</td>
        </tr>
      `;
    });
  }

  fakultasSelect.addEventListener("change", renderTable);
  prodiSelect.addEventListener("change", renderTable);

  renderTable();
}



/* ================================
   MODAL DETAIL ANGGARAN
================================ */
window.showDetailAnggaran = (i) => {
  const d = window.dataAnggaran[i]; // gunakan variabel global yang benar

  document.getElementById("detail-unit").textContent = d.unit;
  document.getElementById("detail-kegiatan").textContent = d.kegiatan;
  document.getElementById("detail-nominal").textContent =
    "Rp " + d.nominal.toLocaleString("id-ID");
  document.getElementById("detail-status").textContent = d.status;

  document.getElementById("modal-anggaran").style.display = "flex";
};

document.getElementById("close-modal").addEventListener("click", () => {
  document.getElementById("modal-anggaran").style.display = "none";
});

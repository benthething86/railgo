'use strict';

/* =========================================================
   DATA STATIS (array of objects) — ganti isinya sesuai kebutuhan
   ========================================================= */
const DATA_KERETA = [
  { id: 'AR-01', nama: 'Argo Bromo Anggrek', asal: 'Gambir', tujuan: 'Surabaya Pasarturi', kelas: 'Eksekutif', harga: 620000, berangkat: '08:00', tiba: '15:30', durasi: '7j 30m', armada: 'CC206' },
  { id: 'AR-02', nama: 'Argo Parahyangan',   asal: 'Gambir', tujuan: 'Bandung',            kelas: 'Eksekutif', harga: 150000, berangkat: '06:30', tiba: '09:30', durasi: '3j 00m', armada: 'CC201' },
  { id: 'AR-03', nama: 'Taksaka',            asal: 'Gambir', tujuan: 'Yogyakarta',         kelas: 'Eksekutif', harga: 520000, berangkat: '09:15', tiba: '16:00', durasi: '6j 45m', armada: 'CC206' },
  { id: 'AR-04', nama: 'Gajayana',           asal: 'Gambir', tujuan: 'Malang',             kelas: 'Eksekutif', harga: 750000, berangkat: '18:40', tiba: '07:20', durasi: '12j 40m', armada: 'CC204' },
  { id: 'AR-05', nama: 'Bima',               asal: 'Gambir', tujuan: 'Surabaya Gubeng',    kelas: 'Eksekutif', harga: 650000, berangkat: '17:30', tiba: '08:15', durasi: '14j 45m', armada: 'CC206' },
  { id: 'AR-06', nama: 'Turangga',           asal: 'Bandung', tujuan: 'Surabaya Gubeng',   kelas: 'Eksekutif', harga: 480000, berangkat: '18:00', tiba: '06:30', durasi: '12j 30m', armada: 'CC206' },
  { id: 'AR-07', nama: 'Argo Sindoro',       asal: 'Gambir', tujuan: 'Semarang Tawang',    kelas: 'Eksekutif', harga: 450000, berangkat: '07:00', tiba: '12:30', durasi: '5j 30m', armada: 'CC201' },
  { id: 'AR-08', nama: 'Malioboro Ekspres',  asal: 'Yogyakarta', tujuan: 'Malang',         kelas: 'Bisnis',    harga: 240000, berangkat: '08:20', tiba: '16:10', durasi: '7j 50m', armada: 'CC201' },
  { id: 'AR-09', nama: 'Senja Utama',        asal: 'Pasar Senen', tujuan: 'Semarang Tawang', kelas: 'Bisnis',   harga: 210000, berangkat: '19:00', tiba: '03:30', durasi: '8j 30m', armada: 'CC203' },
  { id: 'AR-10', nama: 'Bengawan',           asal: 'Pasar Senen', tujuan: 'Solo Balapan',   kelas: 'Ekonomi',   harga: 95000,  berangkat: '06:00', tiba: '14:00', durasi: '8j 00m', armada: 'CC201' },
  { id: 'AR-11', nama: 'Progo',              asal: 'Pasar Senen', tujuan: 'Yogyakarta',     kelas: 'Ekonomi',   harga: 85000,  berangkat: '22:30', tiba: '07:00', durasi: '8j 30m', armada: 'CC203' },
  { id: 'AR-12', nama: 'Kutojaya',           asal: 'Cirebon', tujuan: 'Solo Balapan',       kelas: 'Ekonomi',   harga: 110000, berangkat: '05:45', tiba: '12:00', durasi: '6j 15m', armada: 'CC203' }
];

const DATA_ARMADA = [
  { nama: 'CC206', jenis: 'Lokomotif', tahun: 2014, kecepatan: 120, kapasitas: null, deskripsi: 'Lokomotif diesel-elektrik generasi modern, andalan untuk kereta cepat menengah.' },
  { nama: 'CC201', jenis: 'Lokomotif', tahun: 1997, kecepatan: 110, kapasitas: null, deskripsi: 'Lokomotif diesel-elektrik yang telah lama menjadi tulang punggung layanan penumpang.' },
  { nama: 'CC203', jenis: 'Lokomotif', tahun: 1999, kecepatan: 100, kapasitas: null, deskripsi: 'Varian diesel-elektrik dengan torsi besar untuk medan perbukitan.' },
  { nama: 'CC204', jenis: 'Lokomotif', tahun: 2003, kecepatan: 120, kapasitas: null, deskripsi: 'Lokomotif berteknologi AC drive, hemat bahan bakar untuk perjalanan jarak jauh.' },
  { nama: 'Kereta Eksekutif Argo', jenis: 'Kereta Penumpang', tahun: 2018, kecepatan: 90, kapasitas: 50, deskripsi: 'Kursi reclining 2-1 dengan sandaran kaki, colokan listrik, dan pendingin individu.' },
  { nama: 'Kereta Bisnis', jenis: 'Kereta Penumpang', tahun: 2016, kecepatan: 90, kapasitas: 64, deskripsi: 'Kursi 2-2 dengan legroom memadai, cocok untuk perjalanan malam.' },
  { nama: 'Kereta Ekonomi New Generation', jenis: 'Kereta Penumpang', tahun: 2017, kecepatan: 90, kapasitas: 80, deskripsi: 'Kursi 2-2 menghadap searah, dilengkapi pendingin dan lampu baca.' },
  { nama: 'Kereta Makan', jenis: 'Kereta Pendukung', tahun: 2015, kecepatan: 90, kapasitas: 40, deskripsi: 'Area makan dan dapur dengan meja makan serta tempat duduk.' }
];

const BIAYA_LAYANAN = 5000;

/* =========================================================
   HELPER
   ========================================================= */
const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

const rupiah = (n) => new Intl.NumberFormat('id-ID', {
  style: 'currency', currency: 'IDR', maximumFractionDigits: 0
}).format(n);

const todayISO = () => {
  const d = new Date();
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};

const addDaysISO = (iso, days) => {
  const d = new Date(iso + 'T00:00:00');
  d.setDate(d.getDate() + days);
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};

/* =========================================================
   REFERENSI DOM
   ========================================================= */
const navToggle   = $('#navToggle');
const primaryNav  = $('#primaryNav');

const filterForm   = $('#filterForm');
const filterAsal   = $('#filterAsal');
const filterTujuan = $('#filterTujuan');
const filterKelas  = $('#filterKelas');
const filterCari   = $('#filterCari');
const filterNote   = $('#filterNote');
const jadwalList   = $('#jadwalList');

const bookingForm  = $('#bookingForm');
const keretaSel    = $('#kereta');
const tanggalInput = $('#tanggal');
const jumlahInput  = $('#jumlah');
const ringkasan    = $('#ringkasan');
const receipt      = $('#receipt');

const armadaFilter = $('#armadaFilter');
const armadaList   = $('#armadaList');

const toast = $('#toast');

const stasiunUnik = [...new Set(DATA_KERETA.flatMap(k => [k.asal, k.tujuan]))]
  .sort((a, b) => a.localeCompare(b, 'id'));

/* =========================================================
   TOAST
   ========================================================= */
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3200);
}

/* =========================================================
   JADWAL — render & filter
   ========================================================= */
function renderJadwal(list) {
  if (!list.length) {
    jadwalList.innerHTML = '<p class="empty-state">Tidak ada jadwal yang cocok. Coba ubah stasiun, kelas, atau kata kunci pencarian.</p>';
    return;
  }

  jadwalList.innerHTML = list.map((k) => `
    <article class="card">
      <div class="card-top">
        <span class="badge badge-${esc(k.kelas.toLowerCase())}">${esc(k.kelas)}</span>
        <span class="card-id">${esc(k.id)}</span>
      </div>
      <h3 class="card-title">${esc(k.nama)}</h3>
      <p class="route">
        <span>${esc(k.asal)}</span>
        <span class="route-arrow" aria-hidden="true">→</span>
        <span>${esc(k.tujuan)}</span>
      </p>
      <div class="times">
        <div class="time-block"><strong>${esc(k.berangkat)}</strong><small>Berangkat</small></div>
        <div class="duration">${esc(k.durasi)}</div>
        <div class="time-block"><strong>${esc(k.tiba)}</strong><small>Tiba</small></div>
      </div>
      <div class="card-foot">
        <span class="price">${rupiah(k.harga)}</span>
        <button type="button" class="btn btn-primary btn-sm btn-pesan" data-id="${esc(k.id)}">Pesan</button>
      </div>
    </article>
  `).join('');
}

function terapkanFilter() {
  const asal   = filterAsal.value;
  const tujuan = filterTujuan.value;
  const kelas  = filterKelas.value;
  const q      = filterCari.value.trim().toLowerCase();

  if (asal && tujuan && asal === tujuan) {
    filterNote.textContent = 'Stasiun asal dan tujuan tidak boleh sama.';
    jadwalList.innerHTML = '<p class="empty-state">Ubah salah satu stasiun untuk melihat jadwal.</p>';
    return;
  }

  const hasil = DATA_KERETA.filter((k) =>
    (!asal   || k.asal === asal) &&
    (!tujuan || k.tujuan === tujuan) &&
    (!kelas  || k.kelas === kelas) &&
    (!q      || k.nama.toLowerCase().includes(q) || k.id.toLowerCase().includes(q))
  );

  filterNote.textContent = hasil.length
    ? `Menampilkan ${hasil.length} dari ${DATA_KERETA.length} jadwal.`
    : 'Tidak ada jadwal yang cocok dengan filter tersebut.';

  renderJadwal(hasil);
}

/* =========================================================
   ARMADA — render & filter
   ========================================================= */
let jenisArmadaAktif = 'Semua';

function renderArmada() {
  const list = jenisArmadaAktif === 'Semua'
    ? DATA_ARMADA
    : DATA_ARMADA.filter((a) => a.jenis === jenisArmadaAktif);

  armadaList.innerHTML = list.map((a) => `
    <article class="card card-armada">
      <div class="card-top">
        <span class="badge badge-armada">${esc(a.jenis)}</span>
        <span class="card-id">${esc(a.tahun)}</span>
      </div>
      <h3 class="card-title">${esc(a.nama)}</h3>
      <p class="armada-desc">${esc(a.deskripsi)}</p>
      <dl class="spec-list">
        <div><dt>Kecepatan maks.</dt><dd>${a.kecepatan} km/jam</dd></div>
        <div><dt>Kapasitas</dt><dd>${a.kapasitas ? a.kapasitas + ' penumpang' : '—'}</dd></div>
      </dl>
    </article>
  `).join('');
}

/* =========================================================
   PEMESANAN — tarif, validasi, e-tiket
   ========================================================= */
function keretaTerpilih() {
  return DATA_KERETA.find((k) => k.id === keretaSel.value) || null;
}

function hitungTarif(k, n) {
  const subtotal = k.harga * n;
  return { subtotal, biaya: BIAYA_LAYANAN, total: subtotal + BIAYA_LAYANAN };
}

function renderRingkasan() {
  const k = keretaTerpilih();
  const n = Number(jumlahInput.value) || 1;

  if (!k) {
    ringkasan.innerHTML = '<p class="summary-empty">Pilih kereta pada formulir untuk melihat rincian tarif.</p>';
    return;
  }

  const t = hitungTarif(k, n);
  ringkasan.innerHTML = `
    <h3 class="summary-title">Ringkasan Tarif</h3>
    <dl class="summary-list">
      <div><dt>Kereta</dt><dd>${esc(k.nama)}</dd></div>
      <div><dt>Relasi</dt><dd>${esc(k.asal)} → ${esc(k.tujuan)}</dd></div>
      <div><dt>Kelas</dt><dd>${esc(k.kelas)}</dd></div>
      <div><dt>Jumlah</dt><dd>${n} penumpang</dd></div>
      <div><dt>Harga satuan</dt><dd>${rupiah(k.harga)}</dd></div>
      <div><dt>Subtotal</dt><dd>${rupiah(t.subtotal)}</dd></div>
      <div><dt>Biaya layanan</dt><dd>${rupiah(t.biaya)}</dd></div>
    </dl>
    <p class="summary-total"><span>Total</span><strong>${rupiah(t.total)}</strong></p>
  `;
}

const aturan = {
  kereta: () => keretaSel.value ? '' : 'Pilih kereta terlebih dahulu.',

  tanggal: () => {
    const v = tanggalInput.value;
    if (!v) return 'Tanggal keberangkatan wajib diisi.';
    if (v < todayISO()) return 'Tanggal tidak boleh di masa lalu.';
    return '';
  },

  nama: () => {
    const v = $('#nama').value.trim();
    if (!v) return 'Nama penumpang wajib diisi.';
    if (v.length < 3) return 'Nama minimal 3 karakter.';
    return '';
  },

  email: () => {
    const v = $('#email').value.trim();
    if (!v) return 'Email wajib diisi.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Format email tidak valid.';
    return '';
  },

  telepon: () => {
    const v = $('#telepon').value.replace(/[\s-]/g, '');
    if (!v) return 'Nomor WhatsApp wajib diisi.';
    if (!/^(?:\+62|62|0)8\d{7,12}$/.test(v)) return 'Nomor tidak valid (contoh: 081234567890).';
    return '';
  },

  jumlah: () => {
    const n = Number(jumlahInput.value);
    if (!Number.isInteger(n) || n < 1 || n > 6) return 'Jumlah penumpang harus 1–6.';
    return '';
  },

  syarat: () => $('#syarat').checked ? '' : 'Centang persetujuan untuk melanjutkan.'
};

function setFieldError(id, message) {
  const input = document.getElementById(id);
  const errEl = document.getElementById('err-' + id);
  if (errEl) errEl.textContent = message;
  if (input) {
    input.classList.toggle('is-invalid', Boolean(message));
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }
}

function validasiForm() {
  let valid = true;
  let firstInvalid = null;

  Object.keys(aturan).forEach((id) => {
    const msg = aturan[id]();
    setFieldError(id, msg);
    if (msg) {
      valid = false;
      if (!firstInvalid) firstInvalid = document.getElementById(id);
    }
  });

  if (firstInvalid) firstInvalid.focus();
  return valid;
}

/* =========================================================
   EVENT LISTENERS
   ========================================================= */
/* Navigasi mobile */
navToggle.addEventListener('click', () => {
  const open = primaryNav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(open));
});

primaryNav.addEventListener('click', (e) => {
  if (e.target.closest('a')) {
    primaryNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});

/* Filter jadwal */
filterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  terapkanFilter();
});

filterForm.addEventListener('reset', () => {
  window.setTimeout(terapkanFilter, 0);
});

let cariTimer;
filterCari.addEventListener('input', () => {
  clearTimeout(cariTimer);
  cariTimer = setTimeout(terapkanFilter, 220);
});

/* Tombol "Pesan" pada kartu jadwal */
jadwalList.addEventListener('click', (e) => {
  const btn = e.target.closest('.btn-pesan');
  if (!btn) return;

  const k = DATA_KERETA.find((x) => x.id === btn.dataset.id);
  if (!k) return;

  keretaSel.value = k.id;
  renderRingkasan();
  document.getElementById('pesan').scrollIntoView({ behavior: 'smooth', block: 'start' });
  keretaSel.focus({ preventScroll: true });
  showToast(`${k.nama} dipilih — lengkapi data pemesanan.`);
});

/* Filter armada */
armadaFilter.addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (!chip) return;

  jenisArmadaAktif = chip.dataset.jenis;
  $$('.chip', armadaFilter).forEach((c) => c.classList.toggle('is-active', c === chip));
  renderArmada();
});

/* Ringkasan tarif live */
keretaSel.addEventListener('change', renderRingkasan);
jumlahInput.addEventListener('input', renderRingkasan);

/* Bersihkan error saat user memperbaiki input */
function perbaikiError(e) {
  const id = e.target.id;
  if (!aturan[id]) return;
  if (e.target.classList.contains('is-invalid')) {
    setFieldError(id, aturan[id]());
  }
}
bookingForm.addEventListener('input', perbaikiError);
bookingForm.addEventListener('change', perbaikiError);

/* Submit pemesanan */
bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();

  if (!validasiForm()) {
    showToast('Periksa kembali data yang ditandai merah.');
    return;
  }

  const k = keretaTerpilih();
  const n = Number(jumlahInput.value);
  const t = hitungTarif(k, n);
  const kode = 'RG-' + Date.now().toString(36).toUpperCase().slice(-6);
  const tanggalTeks = new Date(tanggalInput.value + 'T00:00:00').toLocaleDateString('id-ID', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });

  receipt.innerHTML = `
    <div class="receipt-head">
      <div>
        <p class="receipt-eyebrow">Simulasi pemesanan berhasil</p>
        <h3>E-Tiket RailGo</h3>
      </div>
      <span class="receipt-code">${kode}</span>
    </div>
    <dl class="receipt-list">
      <div><dt>Kereta</dt><dd>${esc(k.nama)} (${esc(k.kelas)})</dd></div>
      <div><dt>Relasi</dt><dd>${esc(k.asal)} → ${esc(k.tujuan)}</dd></div>
      <div><dt>Keberangkatan</dt><dd>${esc(tanggalTeks)} • ${esc(k.berangkat)}</dd></div>
      <div><dt>Penumpang</dt><dd>${esc($('#nama').value.trim())} — ${n} orang</dd></div>
      <div><dt>Kontak</dt><dd>${esc($('#email').value.trim())} • ${esc($('#telepon').value.trim())}</dd></div>
    </dl>
    <p class="receipt-total"><span>Total dibayar</span><strong>${rupiah(t.total)}</strong></p>
    <p class="receipt-note">Tiket ini hanya simulasi dan tidak dapat digunakan untuk perjalanan sebenarnya.</p>
  `;
  receipt.hidden = false;
  receipt.scrollIntoView({ behavior: 'smooth', block: 'center' });
  showToast('Pemesanan simulasi berhasil dibuat.');
});

/* Reset form pemesanan */
bookingForm.addEventListener('reset', () => {
  Object.keys(aturan).forEach((id) => setFieldError(id, ''));
  receipt.hidden = true;
  receipt.innerHTML = '';
  window.setTimeout(renderRingkasan, 0);
});

/* =========================================================
   INISIALISASI
   ========================================================= */
function init() {
  // Isi dropdown stasiun
  const opsiStasiun = stasiunUnik
    .map((s) => `<option value="${esc(s)}">${esc(s)}</option>`)
    .join('');
  filterAsal.insertAdjacentHTML('beforeend', opsiStasiun);
  filterTujuan.insertAdjacentHTML('beforeend', opsiStasiun);

  // Isi dropdown kereta
  keretaSel.insertAdjacentHTML('beforeend', DATA_KERETA.map((k) =>
    `<option value="${esc(k.id)}">${esc(k.nama)} — ${esc(k.asal)} → ${esc(k.tujuan)} (${esc(k.kelas)})</option>`
  ).join(''));

  // Statistik hero
  $('#statKereta').textContent = DATA_KERETA.length;
  $('#statRute').textContent = stasiunUnik.length;
  $('#statArmada').textContent = DATA_ARMADA.length;

  // Tanggal default: besok, minimum hari ini
  const hariIni = todayISO();
  tanggalInput.min = hariIni;
  tanggalInput.value = addDaysISO(hariIni, 1);

  terapkanFilter();
  renderArmada();
  renderRingkasan();
}

init();
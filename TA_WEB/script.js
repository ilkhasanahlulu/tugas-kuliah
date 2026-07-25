/* ================= DATA PRODUK ================= */
const produkData = [
    { id: 1, nama: 'Kemeja Batik Parang', harga: 135000, kategori: 'Pria', gambar: 'batik1.jpeg', badge: 'Terlaris', rating: 4.8, jumlahUlasan: 50, deskripsi: 'Kemeja batik motif sogan parang, bahan katun adem, cocok untuk acara formal maupun santai.', ulasan: [ {nama:'Dedi P.', bintang:5, komentar:'Jahitan rapi dan bahan adem.'}, {nama:'Andra', bintang:5, komentar:'Ukuran pas, sesuai foto.'} ] },
    { id: 2, nama: 'Kemeja Batik Parang Lereng', harga: 120000, kategori: 'Pria', gambar: 'batik 9.png', badge: '', rating: 4.6, jumlahUlasan: 18, deskripsi: 'Kemeja batik dengan potongan modern, nyaman dipakai kerja maupun kondangan.', ulasan: [ {nama:'Andi', bintang:5, komentar:'Motifnya cantik banget!'}, {nama:'Indra', bintang:4, komentar:'Bahan bagus, warna sedikit beda dari foto.'} ] },
    { id: 3, nama: 'Long Vest', harga: 80000, kategori: 'Wanita', gambar: 'batik_7.jpeg', badge: 'Baru', rating: 4.7, jumlahUlasan: 12, deskripsi: 'Kunci tampil stylish dan jenjang seketika! Desain loose yang timeless, sangat mudah dipadukan dengan kemeja atau kaos polos untuk look formal maupun kasual.', ulasan: [ {nama:'Sinta W.', bintang:4, komentar:'Ukuran pas untuk anak saya usia 15 tahun.'} ] },
    { id: 4, nama: 'Dress/Daster Batik Maroon', harga: 200000, kategori: 'Wanita', gambar: 'batik_13.jpeg', badge: '', rating: 4.9, jumlahUlasan: 30, deskripsi: 'Tampil anggun dan cerah di rumah. Menggunakan bahan katun yang super adem dan menyerap keringat dengan pilihan warna maroon yang mewah.', ulasan: [ {nama:'Hasna', bintang:5, komentar:'Kualitas premium, sangat puas.'} ] },
    { id: 5, nama: 'Dress/Daster Batik Navy', harga: 250000, kategori: 'Wanita', gambar: 'batik_11.jpeg', badge: '', rating: 4.9, jumlahUlasan: 30, deskripsi: 'Pilihan tepat untuk santai maksimal. Motifnya klasik dengan warna navy pekat yang awet (tidak mudah pudar). Bahannya makin dicuci makin lembut!', ulasan: [ {nama:'Hasna', bintang:5, komentar:'Kualitas premium, sangat puas.'} ] },
    { id: 6, nama: 'Dress/Daster Batik Dusty Blue', harga: 210000, kategori: 'Wanita', gambar: 'Batik 15.jpeg', badge: '', rating: 4.9, jumlahUlasan: 30, deskripsi: 'Tampil fresh dan kekinian dengan warna dusty blue yang manis. Motif modern, bahannya ringan, dingin, dan tetap rapi saat dipakai seharian.', ulasan: [ {nama:'Hasna', bintang:5, komentar:'Kualitas premium, sangat puas.'} ] },
    { id: 7, nama: 'Atasan Tenun Etnik', harga: 90000, kategori: 'Anak', gambar: 'batik_14.jpeg', badge: 'Promo', rating: 4.9, jumlahUlasan: 30, deskripsi: 'Dibuat dari kain tenun asli (bukan print) dengan motif otentik yang mewah. Cocok banget untuk outfit santai atau acara formal.', ulasan: [ {nama:'Hasna', bintang:5, komentar:'Kualitas premium, sangat puas.'} ] },
    { id: 8, nama: 'Set Tenun Ikat', harga: 180000, kategori: 'Anak', gambar: 'Batik 8.png', badge: '', rating: 4.9, jumlahUlasan: 30, deskripsi: 'Solusi tampil modis dan eksklusif tanpa ribet padu padan! Potongannya pas di badan, dan serunya, atasan/bawahannya bisa dipakai terpisah.', ulasan: [ {nama:'Hasna', bintang:5, komentar:'Kualitas premium, sangat puas.'} ] },
    { id: 9, nama: 'Celana Kulot Etnik', harga: 60000, kategori: 'Wanita', gambar: 'batik_12.jpeg', badge: 'Populer', rating: 4.9, jumlahUlasan: 37, deskripsi: 'Nyaman bergerak dengan potongan lebar dan pinggang karet anti-begah. Motif etniknya bikin kaos polos kamu langsung kelihatan fashionable.', ulasan: [ {nama:'Hasna', bintang:5, komentar:'Kualitas premium, sangat puas.'} ] },
    { id: 10, nama: 'Celana Polkadot', harga: 40000, kategori: 'Wanita', gambar: 'batik_10.jpeg', badge: '', rating: 4.9, jumlahUlasan: 26, deskripsi: 'Look retro-casual yang gemas dan ceria! Bahannya ringan, tidak mudah kusut, dan sangat nyaman untuk OOTD santai.', ulasan: [ {nama:'Hasna', bintang:5, komentar:'Kualitas premium, sangat puas.'} ] }
];

const kategoriList = ['Semua', ...new Set(produkData.map(p => p.kategori))];
let filterAktif = 'Semua';

function renderFilterBar() {
    const bar = document.getElementById('filterBar');
    bar.innerHTML = kategoriList.map(k =>
        `<button class="btn btn-sm btn-outline-earth ${k === filterAktif ? 'active-filter' : ''}" onclick="setFilter('${k}')">${k}</button>`
    ).join('');
}
function setFilter(k) { filterAktif = k; renderFilterBar(); renderProduk(); }

function bintangHTML(rating) {
    const penuh = Math.round(rating);
    return '★'.repeat(penuh) + '☆'.repeat(5 - penuh);
}

function renderProduk() {
    const kata = document.getElementById('searchInput').value.toLowerCase();
    const list = produkData.filter(p =>
        (filterAktif === 'Semua' || p.kategori === filterAktif) &&
        p.nama.toLowerCase().includes(kata)
    );
    const kontainer = document.getElementById('productList');
    if (list.length === 0) {
        kontainer.innerHTML = '<p class="text-center subtitle-note">Produk tidak ditemukan.</p>';
        return;
    }
    kontainer.innerHTML = list.map(p => `
        <div class="col-md-3 col-sm-6">
            <div class="card product-card shadow-sm h-100" onclick="bukaDetail(${p.id})">
                ${p.badge ? `<span class="badge-produk badge-${p.badge === 'Terlaris' ? 'terlaris' : p.badge === 'Baru' ? 'baru' : 'promo'}">${p.badge}</span>` : ''}
                <img loading="lazy" src="${p.gambar}" alt="${p.nama}">
                <div class="card-body">
                    <h6 class="mb-1">${p.nama}</h6>
                    <div class="stars mb-1">${bintangHTML(p.rating)} <span class="subtitle-note" style="font-size:.75rem;">(${p.jumlahUlasan})</span></div>
                    <p class="mb-2 fw-bold">Rp ${p.harga.toLocaleString('id-ID')}</p>
                    <button class="btn btn-gold w-100" onclick="event.stopPropagation(); tambah('${p.nama}', ${p.harga})">+ Keranjang</button>
                </div>
            </div>
        </div>
    `).join('');
}

function bukaDetail(id) {
    const p = produkData.find(x => x.id === id);
    document.getElementById('detailNama').innerText = p.nama;
    document.getElementById('detailGambar').src = p.gambar;
    document.getElementById('detailHarga').innerText = 'Rp ' + p.harga.toLocaleString('id-ID');
    document.getElementById('detailBintang').innerText = bintangHTML(p.rating);
    document.getElementById('detailRatingAngka').innerText = `${p.rating} (${p.jumlahUlasan} ulasan)`;
    document.getElementById('detailDeskripsi').innerText = p.deskripsi;
    document.getElementById('detailUlasan').innerHTML = p.ulasan.map(u =>
        `<div class="mb-2"><strong>${u.nama}</strong> <span class="stars">${bintangHTML(u.bintang)}</span><br><span class="subtitle-note">${u.komentar}</span></div>`
    ).join('');
    document.getElementById('detailTombolKeranjang').onclick = () => tambah(p.nama, p.harga);
    new bootstrap.Modal(document.getElementById('modalDetail')).show();
}

/* ================= NAVIGASI HALAMAN ================= */
function pindah(id) {
    document.querySelectorAll('.page-section').forEach(p => p.classList.remove('active-page'));
    document.getElementById('page-' + id).classList.add('active-page');
    document.querySelector('.navbar-collapse').classList.remove('show');
}

/* ================= KERANJANG & WA ================= */
let cart = [];

function tambah(nama, harga) {
    // Cek apakah barang dengan nama yang sama sudah ada di keranjang
    const itemAda = cart.find(item => item.nama === nama);
    
    if (itemAda) {
        itemAda.jumlah += 1;
    } else {
        cart.push({ nama, harga, jumlah: 1 });
    }
    
    // Hitung total kuantitas barang untuk angka badge di navbar
    const totalBarang = cart.reduce((total, item) => total + item.jumlah, 0);
    document.getElementById('cartCount').innerText = totalBarang;
    
    // Perbarui isi modal keranjang
    renderKeranjang();
    
    alert(nama + " ditambahkan ke keranjang!");
}

function renderKeranjang() {
    const cartListContainer = document.getElementById('cartList');
    
    // Jika keranjang kosong kembali ke teks awal
    if (cart.length === 0) {
        cartListContainer.innerHTML = 'Keranjang kosong.';
        return;
    }
    
    // Hitung total item keseluruhan
    const totalBarang = cart.reduce((total, item) => total + item.jumlah, 0);
    let totalHarga = 0;
    
    // Susun template HTML untuk menampilkan daftar belanjaan
    let htmlKonten = `<p class="fw-bold text-dark mb-3">Keranjang berisi ${totalBarang} barang:</p>`;
    htmlKonten += '<div class="table-responsive"><table class="table table-sm align-middle mb-0">';
    htmlKonten += '<thead><tr><th>Produk</th><th class="text-center">Qty</th><th class="text-end">Subtotal</th></tr></thead><tbody>';
    
    cart.forEach(item => {
        const subtotal = item.harga * item.jumlah;
        totalHarga += subtotal;
        htmlKonten += `
            <tr>
                <td>
                    <span class="fw-medium d-block" style="font-size: 0.9rem;">${item.nama}</span>
                </td>
                <td class="text-center">${item.jumlah}</td>
                <td class="text-end text-secondary">Rp ${subtotal.toLocaleString('id-ID')}</td>
            </tr>
        `;
    });
    
    htmlKonten += `
        <tr class="table-light fw-bold">
            <td colspan="2" class="text-start">Total Tagihan:</td>
            <td class="text-end text-gold">Rp ${totalHarga.toLocaleString('id-ID')}</td>
        </tr>
    `;
    htmlKonten += '</tbody></table></div>';
    
    // Masukkan susunan HTML baru ke dalam modal
    cartListContainer.innerHTML = htmlKonten;
}

/* ================= DATA PEMESANAN ================= */
let pesananList = JSON.parse(localStorage.getItem('pesananList') || '[]');

function formatDetailPesanan() {
    return cart.map(i => `${i.nama} (${i.jumlah}x)`).join('\n');
}
function hitungTotalCart() {
    return cart.reduce((total, item) => total + (item.harga * item.jumlah), 0);
}

function bukaFormPemesanan() {
    if (cart.length === 0) {
        alert("Keranjang kosong! Silakan pilih produk terlebih dahulu.");
        return;
    }
    // Tampilkan ringkasan detail pesanan pada form
    const totalHarga = hitungTotalCart();
    document.getElementById('pesanDetail').innerText = formatDetailPesanan() + `\n\nTotal: Rp ${totalHarga.toLocaleString('id-ID')}`;

    // Set tanggal pemesanan default ke hari ini
    const inputTanggal = document.getElementById('pesanTanggal');
    inputTanggal.value = new Date().toISOString().split('T')[0];

    // Tutup modal keranjang, buka modal data pemesanan
    const modalCartEl = document.getElementById('modalCart');
    const modalCart = bootstrap.Modal.getInstance(modalCartEl) || new bootstrap.Modal(modalCartEl);
    modalCart.hide();

    const modalPemesanan = new bootstrap.Modal(document.getElementById('modalPemesanan'));
    modalPemesanan.show();
}

function kirimPesanan(event) {
    event.preventDefault();

    const nama = document.getElementById('pesanNama').value.trim();
    const alamat = document.getElementById('pesanAlamat').value.trim();
    const noHp = document.getElementById('pesanHp').value.trim();
    const tanggal = document.getElementById('pesanTanggal').value;

    if (!nama || !alamat || !noHp || !tanggal) {
        alert('Mohon lengkapi semua data pemesanan terlebih dahulu.');
        return;
    }

    const detailPesanan = formatDetailPesanan();
    const totalHarga = hitungTotalCart();
    const tanggalTampil = new Date(tanggal + 'T00:00:00').toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

    // Simpan data pemesanan (nama, alamat, no hp, tanggal pemesanan, detail pesanan)
    const dataPesanan = {
        id: 'BDU-' + Date.now().toString().slice(-6),
        nama, alamat, noHp,
        tanggal: tanggalTampil,
        detail: detailPesanan,
        total: totalHarga,
        status: 'Diproses'
    };
    pesananList.unshift(dataPesanan);
    localStorage.setItem('pesananList', JSON.stringify(pesananList));

    // Susun pesan WhatsApp 
    let msg = `Halo Admin Batik Dadi Utomo, saya ingin memesan produk berikut:\n\n`;
    msg += `No. Pesanan: ${dataPesanan.id}\n`;
    msg += `Nama: ${nama}\n`;
    msg += `Alamat: ${alamat}\n`;
    msg += `No. HP: ${noHp}\n`;
    msg += `Tanggal Pemesanan: ${tanggalTampil}\n\n`;
    msg += `Detail Pesanan:\n${detailPesanan}\n\n`;
    msg += `Total Est: Rp ${totalHarga.toLocaleString('id-ID')}\n\nMohon bantuannya untuk proses konfirmasi pesanan ya.`;

    window.open("https://api.whatsapp.com/send?phone=6281234567890&text=" + encodeURIComponent(msg));

    // Reset form, keranjang, dan tutup modal
    document.getElementById('formPemesanan').reset();
    cart = [];
    document.getElementById('cartCount').innerText = '0';
    renderKeranjang();
    bootstrap.Modal.getInstance(document.getElementById('modalPemesanan')).hide();

    alert('Terima kasih, ' + nama + '! Data pemesanan Anda tersimpan dan pesan WA telah disiapkan.');
}

/* ================= STATUS PESANAN (helper) ================= */
function statusClass(status) {
    if (status === 'Dalam Perjalanan') return 'status-dalam-perjalanan';
    if (status === 'Dibatalkan') return 'status-dibatalkan';
    return 'status-diproses';
}
function statusBadgeHTML(status) {
    return `<span class="status-badge ${statusClass(status)}">${status || 'Diproses'}</span>`;
}

/* ================= LOGIN ADMIN ================= */
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'bdu123';

function bukaAdmin() {
    if (sessionStorage.getItem('adminLoggedIn') === 'true') {
        bukaPanelAdmin();
    } else {
        document.getElementById('adminLoginError').innerText = '';
        document.getElementById('formAdminLogin').reset();
        new bootstrap.Modal(document.getElementById('modalAdminLogin')).show();
    }
}

function loginAdmin(event) {
    event.preventDefault();
    const user = document.getElementById('adminUser').value.trim();
    const pass = document.getElementById('adminPass').value.trim();
    const errorBox = document.getElementById('adminLoginError');

    if (user === ADMIN_USERNAME && pass === ADMIN_PASSWORD) {
        sessionStorage.setItem('adminLoggedIn', 'true');
        errorBox.innerText = '';
        bootstrap.Modal.getInstance(document.getElementById('modalAdminLogin')).hide();
        bukaPanelAdmin();
    } else {
        errorBox.innerText = 'Username atau password salah. Silakan coba lagi.';
    }
}

function logoutAdmin() {
    sessionStorage.removeItem('adminLoggedIn');
    const modalPanel = bootstrap.Modal.getInstance(document.getElementById('modalAdminPanel'));
    if (modalPanel) modalPanel.hide();
}

function bukaPanelAdmin() {
    renderAdminRingkasan();
    renderAdminPesanan();
    new bootstrap.Modal(document.getElementById('modalAdminPanel')).show();
}

/* ================= PANEL ADMIN: RIWAYAT PENJUALAN ================= */
function renderAdminRingkasan() {
    const ringkasan = document.getElementById('adminRingkasan');
    if (!ringkasan) return;
    const totalPesanan = pesananList.length;
    const totalDibatalkan = pesananList.filter(p => p.status === 'Dibatalkan').length;
    const totalPendapatan = pesananList
        .filter(p => p.status !== 'Dibatalkan')
        .reduce((total, p) => total + p.total, 0);

    ringkasan.innerHTML = `
        <div class="col-md-4">
            <div class="admin-ringkasan-card">
                <div class="angka">${totalPesanan}</div>
                <div class="label">Total Pesanan Masuk</div>
            </div>
        </div>
        <div class="col-md-4">
            <div class="admin-ringkasan-card">
                <div class="angka">Rp ${totalPendapatan.toLocaleString('id-ID')}</div>
                <div class="label">Total Penjualan (di luar yang dibatalkan)</div>
            </div>
        </div>
        <div class="col-md-4">
            <div class="admin-ringkasan-card">
                <div class="angka">${totalDibatalkan}</div>
                <div class="label">Pesanan Dibatalkan</div>
            </div>
        </div>
    `;
}

function renderAdminPesanan() {
    const tbody = document.getElementById('tabelAdminPesanan');
    if (!tbody) return;
    if (pesananList.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center subtitle-note">Belum ada data pemesanan.</td></tr>';
        return;
    }
    tbody.innerHTML = pesananList.map(p => `
        <tr>
            <td class="fw-medium">${p.id}</td>
            <td>${p.nama}</td>
            <td>${p.noHp.substring(0,4)}xxxxxxx</td>
            <td>${p.tanggal}</td>
            <td style="white-space:pre-line;">${p.detail}</td>
            <td>Rp ${p.total.toLocaleString('id-ID')}</td>
            <td>
                <select class="form-select form-select-sm" onchange="ubahStatusPesanan('${p.id}', this.value)">
                    <option value="Diproses" ${p.status === 'Diproses' ? 'selected' : ''}>Diproses</option>
                    <option value="Dalam Perjalanan" ${p.status === 'Dalam Perjalanan' ? 'selected' : ''}>Dalam Perjalanan</option>
                    <option value="Dibatalkan" ${p.status === 'Dibatalkan' ? 'selected' : ''}>Dibatalkan</option>
                </select>
            </td>
            <td>
                <button class="btn btn-sm btn-outline-danger" onclick="hapusPesanan('${p.id}')" title="Hapus riwayat pesanan ini">
                    <i class="bi bi-trash"></i> Hapus
                </button>
            </td>
        </tr>
    `).join('');
}

function ubahStatusPesanan(id, statusBaru) {
    const pesanan = pesananList.find(p => p.id === id);
    if (!pesanan) return;
    pesanan.status = statusBaru;
    localStorage.setItem('pesananList', JSON.stringify(pesananList));
    renderAdminRingkasan();
}

function hapusPesanan(id) {
    const yakin = confirm(`Yakin ingin menghapus riwayat pesanan ${id}? Data yang sudah dihapus tidak bisa dikembalikan.`);
    if (!yakin) return;
    pesananList = pesananList.filter(p => p.id !== id);
    localStorage.setItem('pesananList', JSON.stringify(pesananList));
    renderAdminRingkasan();
    renderAdminPesanan();
}

/* ================= GALERI ================= */
function geserGaleri(arah) {
    const track = document.getElementById('productGallery');
    const item = track.querySelector('.gallery-item');
    const jarak = item ? item.getBoundingClientRect().width + 16 : 300;
    track.scrollBy({ left: arah * jarak, behavior: 'smooth' });
}

/* ================= CALL CENTER ================= */
function kirimSaran() {
    const teks = document.getElementById('inputSaran').value.trim();
    if (teks === '') { alert('Mohon tulis masukan Anda terlebih dahulu.'); return; }
    let msg = "Kritik & Saran untuk Batik Dadi Utomo: " + teks;
    window.open("https://api.whatsapp.com/send?phone=6281234567890&text=" + encodeURIComponent(msg));
    document.getElementById('inputSaran').value = '';
}
function lacakPesanan() {
    const nomor = document.getElementById('nomorResi').value.trim();
    const hasil = document.getElementById('hasilLacak');

    if (nomor === '') {
        hasil.innerHTML = '<span class="text-danger">Masukkan nomor pesanan terlebih dahulu.</span>';
        return;
    }

    const pesanan = pesananList.find(p => p.id.toLowerCase() === nomor.toLowerCase());

    if (!pesanan) {
        hasil.innerHTML = '<span class="text-danger">Nomor pesanan tidak ditemukan / tidak tersedia. Pastikan nomor sudah benar atau hubungi admin kami via WhatsApp.</span>';
        return;
    }

    hasil.innerHTML = `Status untuk pesanan <strong>${pesanan.id}</strong> a.n. ${pesanan.nama}: ${statusBadgeHTML(pesanan.status)}<br><span class="subtitle-note">Dipesan tanggal ${pesanan.tanggal}. Untuk info lebih detail silakan hubungi admin kami langsung via WhatsApp.</span>`;
}

/* ================= NEWSLETTER ================= */
function daftarNewsletter(e) {
    e.preventDefault();
    const email = document.getElementById('emailNewsletter').value;
    alert('Terima kasih! ' + email + ' telah terdaftar untuk info promo Batik Dadi Utomo.');
    document.getElementById('emailNewsletter').value = '';
}

/* ================= INIT ================= */
renderFilterBar();
renderProduk();
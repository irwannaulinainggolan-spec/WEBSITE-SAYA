const nomorWhatsApp = "6281234567890"; // Ganti dengan nomor WA kamu (format 62...)

const produkList = [
    { id: 1, nama: "Paket Desain Banner", harga: 75000, deskripsi: "Siap pakai untuk media sosial atau promosi." },
    { id: 2, nama: "Setup Landing Page", harga: 250000, deskripsi: "Halaman profil jasa atau produk yang responsif." },
    { id: 3, nama: "Template Dokumen Rapi", harga: 50000, deskripsi: "Format siap edit dengan struktur seragam." }
];

let keranjang = [];

function formatRupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(angka);
}

function renderToko() {
    const seksiToko = document.getElementById("toko");
    if (!seksiToko) return;

    const kartuHtml = produkList.map((item) => `
        <article class="card">
            <h3>${item.nama}</h3>
            <p>${item.deskripsi}</p>
            <p class="harga">${formatRupiah(item.harga)}</p>
            <button type="button" class="btn-aksi" onclick="tambahKeKeranjang(${item.id})">
                Tambah ke Keranjang
            </button>
        </article>
    `).join("");

    seksiToko.innerHTML = `
        <div class="container">
            <h2>Katalog Produk</h2>
            <div class="grid">${kartuHtml}</div>
            <div id="panel-keranjang" class="keranjang-box"></div>
        </div>
    `;

    renderKeranjang();
}

function tambahKeKeranjang(id) {
    const produk = produkList.find((p) => p.id === id);
    if (!produk) return;

    const existing = keranjang.find((item) => item.id === id);
    if (existing) {
        existing.jumlah += 1;
    } else {
        keranjang.push({ ...produk, jumlah: 1 });
    }
    renderKeranjang();
}

function hapusItem(id) {
    keranjang = keranjang.filter((item) => item.id !== id);
    renderKeranjang();
}

function renderKeranjang() {
    const panel = document.getElementById("panel-keranjang");
    if (!panel) return;

    if (keranjang.length === 0) {
        panel.innerHTML = `<p>Keranjang masih kosong. Klik <strong>Tambah ke Keranjang</strong> untuk mulai simulasi order.</p>`;
        return;
    }

    const total = keranjang.reduce((sum, item) => sum + item.harga * item.jumlah, 0);
    const daftar = keranjang.map((item) => `
        <div class="keranjang-item">
            <span>${item.nama} (${item.jumlah}x) - ${formatRupiah(item.harga * item.jumlah)}</span>
            <button type="button" class="btn-hapus" onclick="hapusItem(${item.id})">Hapus</button>
        </div>
    `).join("");

    const pesan = encodeURIComponent(
        "Halo, saya ingin memesan:\n" +
        keranjang.map((i) => `- ${i.nama} x${i.jumlah} (${formatRupiah(i.harga * i.jumlah)})`).join("\n") +
        `\nTotal: ${formatRupiah(total)}`
    );

    panel.innerHTML = `
        <h3>Keranjang Belanja</h3>
        <div class="keranjang-list">${daftar}</div>
        <p class="harga">Total: ${formatRupiah(total)}</p>
        <a class="btn-wa" target="_blank" rel="noopener" href="https://wa.me/${nomorWhatsApp}?text=${pesan}">
            Pesan via WhatsApp
        </a>
    `;
}

renderToko();
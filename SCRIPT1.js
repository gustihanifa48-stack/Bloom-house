// DATA 8 PRODUK
const daftarProduk = [
    {
        id: 1,
        nama: "Mawar Merah Segar",
        kategori: "mawar",
        harga: 120000,
        gambar: "bunga mawarrrrr.jpg"
    },
    {
        id: 2,
        nama: "Buket Wisuda",
        kategori: "buket",
        harga: 165000,
        gambar: "buket wisuda.jpg"
    },
    {
        id: 3,
        nama: "Blush Rose Flower Box",
        kategori: "flowerbox",
        harga: 240000,
        gambar: "hihu1.jpg"
    },
    {
        id: 4,
        nama: "Tulip Pink",
        kategori: "buket",
        harga: 195000,
        gambar: "bunga tulipp.jpg"
    },
    {
        id: 5,
        nama: "Lily Putih",
        kategori: "buket",
        harga: 175000,
        gambar: "lily putih.webp"
    },
    {
        id: 6,
        nama: "Mawar Pink",
        kategori: "mawar",
        harga: 130000,
        gambar: "MAWAR PINK.jpgSSSS"
    },
    {
        id: 7,
        nama: "Premium Flower Box",
        kategori: "flowerbox",
        harga: 310000,
        gambar: "hihu2.jpg"
    },
    {
        id: 8,
        nama: "Buket Ulang Tahun",
        kategori: "buket",
        harga: 200000,
        gambar: "BUKET ULTA.jpg"
    }
];

let keranjang = [];

const containerProduk = document.getElementById("daftar-produk");
const daftarKeranjang = document.getElementById("daftar-keranjang");
const totalBelanja = document.getElementById("total-belanja");
const btnCheckout = document.getElementById("btn-checkout");
const formCheckout = document.getElementById("form-checkout");
const inputCari = document.getElementById("input-cari");
const filterKategori = document.getElementById("filter-kategori");
const ringkasan = document.getElementById("ringkasan");

function formatRupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
}

// TAMPILKAN 8 PRODUK
function tampilkanProduk() {
    containerProduk.innerHTML = "";

    daftarProduk.forEach(produk => {
        const kartu = document.createElement("article");
        kartu.className = "kartu-produk";
        kartu.dataset.id = produk.id;
        kartu.dataset.nama = produk.nama;
        kartu.dataset.kategori = produk.kategori;
        kartu.dataset.harga = produk.harga;

        kartu.innerHTML = `
            <img src="${produk.gambar}" alt="${produk.nama}">
            <div class="info-produk">
                <span class="kategori-badge">${produk.kategori}</span>
                <h3>${produk.nama}</h3>
                <p class="harga">${formatRupiah(produk.harga)}</p>
                <button class="btn-tambah" type="button">+ Tambah</button>
            </div>
        `;

        containerProduk.appendChild(kartu);
    });
}

function tampilkanKeranjang() {
    daftarKeranjang.innerHTML = "";

    if (keranjang.length === 0) {
        daftarKeranjang.innerHTML = "Belum ada produk.";
        totalBelanja.textContent = "Rp0";
        ringkasan.innerHTML = "";
        return;
    }

    let total = 0;

    keranjang.forEach((item, index) => {
        const subtotal = item.harga * item.jumlah;
        total += subtotal;

        const div = document.createElement("div");
        div.className = "item-keranjang";
        div.innerHTML = `
            <div>
                <strong>${item.nama}</strong><br>
                ${formatRupiah(item.harga)} × ${item.jumlah}
            </div>
            <div>
                <strong>${formatRupiah(subtotal)}</strong>
                <br><br>
                <button type="button" class="btn-kurang" data-index="${index}">-</button>
                <button type="button" class="btn-tambah-qty" data-index="${index}">+</button>
                <button type="button" class="btn-hapus" data-index="${index}">Hapus</button>
            </div>
        `;

        daftarKeranjang.appendChild(div);
    });

    totalBelanja.textContent = formatRupiah(total);

    ringkasan.innerHTML = `
        <h3>Ringkasan Pesanan</h3>
        <p>Jumlah Item: ${keranjang.length}</p>
        <p>Total Bayar: ${formatRupiah(total)}</p>
    `;
}

// TAMBAH PRODUK
containerProduk.addEventListener("click", function (e) {
    if (e.target.classList.contains("btn-tambah")) {
        const kartu = e.target.closest(".kartu-produk");
        const id = kartu.dataset.id;
        const nama = kartu.dataset.nama;
        const harga = Number(kartu.dataset.harga);

        const itemAda = keranjang.find(item => item.id === id);

        if (itemAda) {
            itemAda.jumlah++;
        } else {
            keranjang.push({
                id: id,
                nama: nama,
                harga: harga,
                jumlah: 1
            });
        }

        tampilkanKeranjang();
        alert(nama + " sudah ditambahkan!");
    }
});

// KERANJANG
daftarKeranjang.addEventListener("click", function (e) {
    const index = e.target.dataset.index;

    if (e.target.classList.contains("btn-tambah-qty")) {
        keranjang[index].jumlah++;
        tampilkanKeranjang();
    }

    if (e.target.classList.contains("btn-kurang")) {
        keranjang[index].jumlah--;

        if (keranjang[index].jumlah <= 0) {
            keranjang.splice(index, 1);
        }

        tampilkanKeranjang();
    }

    if (e.target.classList.contains("btn-hapus")) {
        keranjang.splice(index, 1);
        tampilkanKeranjang();
    }
});

// SCROLL CHECKOUT
btnCheckout.addEventListener("click", function () {
    if (keranjang.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    document.getElementById("checkout").scrollIntoView({
        behavior: "smooth"
    });
});

// PENCARIAN + FILTER
function filterProduk() {
    const kata = inputCari.value.toLowerCase();
    const kategori = filterKategori.value;
    const semuaProduk = document.querySelectorAll(".kartu-produk");

    semuaProduk.forEach(produk => {
        const nama = produk.dataset.nama.toLowerCase();
        const kat = produk.dataset.kategori;

        const cocokNama = nama.includes(kata);
        const cocokKategori = kategori === "semua" || kat === kategori;

        if (cocokNama && cocokKategori) {
            produk.style.display = "block";
        } else {
            produk.style.display = "none";
        }
    });
}

inputCari.addEventListener("keyup", filterProduk);
filterKategori.addEventListener("change", filterProduk);

document.querySelectorAll(".btn-kategori").forEach(btn => {
    btn.addEventListener("click", function () {
        filterKategori.value = this.dataset.kategori;
        filterProduk();
    });
});

// VALIDASI + CHECKOUT
formCheckout.addEventListener("submit", function (e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const telepon = document.getElementById("telepon").value.trim();
    const alamat = document.getElementById("alamat").value.trim();
    const pembayaran = document.getElementById("pembayaran").value;

    if (keranjang.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    if (nama === "" || telepon === "" || alamat === "" || pembayaran === "") {
        alert("Mohon isi semua data dulu ya!");
        return;
    }

    alert(
        "Pesanan Berhasil! 🥳\n\n" +
        "Nama: " + nama + "\n" +
        "Telepon: " + telepon + "\n" +
        "Alamat: " + alamat + "\n" +
        "Pembayaran: " + pembayaran
    );

    formCheckout.reset();
    keranjang = [];
    tampilkanKeranjang();
});

// JALANKAN
tampilkanProduk();
tampilkanKeranjang();
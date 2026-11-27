// Menampilkan tahun otomatis di footer

const footer = document.querySelector("footer p");

footer.innerHTML =
    `© ${new Date().getFullYear()} My Creative Portfolio. All Rights Reserved.`;


// Efek muncul ketika halaman dibuka

window.addEventListener("load", function () {

    document.querySelector(".hero").style.opacity = "1";

   
});
 // ==================================
// FITUR FOTO BISA DIPERBESAR
// ==================================

const lightbox = document.createElement("div");

lightbox.className = "lightbox";

lightbox.innerHTML = `
    <button class="lightbox-close">&times;</button>
    <img src="" alt="Foto diperbesar">
`;

document.body.appendChild(lightbox);

const lightboxImage = lightbox.querySelector("img");
const closeButton = lightbox.querySelector(".lightbox-close");

// Mengambil semua gambar galeri
const galleryImages = document.querySelectorAll(
    ".gallery-item img"
);

// Membuka foto ketika diklik
galleryImages.forEach(function(image) {

    image.addEventListener("click", function() {

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});

// Menutup foto
function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "";

}

// Tombol close
closeButton.addEventListener("click", closeLightbox);

// Klik area gelap untuk menutup
lightbox.addEventListener("click", function(event) {

    if (event.target === lightbox) {
        closeLightbox();
    }

});

// Tombol Escape untuk menutup
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeLightbox();
    }

});
// ==================================
// ANIMASI SAAT SCROLL
// ==================================

const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});

// Mengamati setiap section
sections.forEach(function(section) {

    observer.observe(section);

});
// =================================
// PHOTOGRAPHY CATEGORY FILTER
// =================================

const filterButtons = document.querySelectorAll(".filter-btn");

const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Menghapus status aktif dari semua tombol
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        // Mengaktifkan tombol yang dipilih
        button.classList.add("active");

        // Mengambil kategori
        const category = button.dataset.filter;

        // Memeriksa setiap foto
        galleryItems.forEach(function(item) {

            const itemCategory = item.dataset.category;

            if (category === "all" || category === itemCategory) {

                item.classList.remove("hide");

                item.classList.remove("show-filter");

                void item.offsetWidth;

                item.classList.add("show-filter");

            } else {

                item.classList.add("hide");

            }

        });

    });

});
// ======================================
// PHOTOGRAPHY CATEGORY FILTER
// ======================================

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.filter;

        // Ambil ulang foto setiap tombol diklik
        const currentGalleryItems = document.querySelectorAll(
            ".gallery-item"
        );

        currentGalleryItems.forEach(function(item) {

            const itemCategory = item.dataset.category;

            if (
                category === "all" ||
                category === itemCategory
            ) {

                item.classList.remove("hide");
                item.classList.add("show-filter");

            } else {

                item.classList.add("hide");
                item.classList.remove("show-filter");

            }

        });

    });

});
// ======================================
// ADD PHOTO FEATURE
// ======================================

const photoInput = document.getElementById("photoInput");
const photoCategory = document.getElementById("photoCategory");
const addPhotoBtn = document.getElementById("addPhotoBtn");

// Cari wadah galeri
const galleryContainer =
    document.querySelector("#photography .gallery") ||
    document.querySelector("#photography .gallery-container") ||
    document.querySelector("#photography .gallery-grid") ||
    document.querySelector(".gallery-item")?.parentElement;
if (!galleryContainer) {
    console.error("Wadah galeri tidak ditemukan!");
}

// Tempat penyimpanan foto
const STORAGE_KEY = "myPortfolioPhotos";

// Membaca foto yang tersimpan
function getSavedPhotos() {

    return JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
    );

}

// Membuat elemen foto
function createPhotoElement(photo) {

    const item = document.createElement("div");

    item.className = "gallery-item";
    item.dataset.category = photo.category;

    const img = document.createElement("img");

    img.src = photo.src;
    img.alt = "Foto portfolio";

    // Agar foto baru bisa diperbesar
    img.addEventListener("click", function() {

        lightboxImage.src = img.src;
        lightboxImage.alt = img.alt;

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";

    });

    // Tombol hapus
    const deleteBtn = document.createElement("button");

    deleteBtn.className = "delete-photo";
    deleteBtn.textContent = "×";
    deleteBtn.title = "Hapus foto";

    deleteBtn.addEventListener("click", function(event) {

        event.stopPropagation();

        if (confirm("Yakin ingin menghapus foto ini?")) {

            item.remove();

            const savedPhotos = getSavedPhotos();

            const updatedPhotos = savedPhotos.filter(function(p) {
                return p.id !== photo.id;
            });

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(updatedPhotos)
            );

        }

    });

    item.appendChild(img);
    item.appendChild(deleteBtn);

    return item;

}


// Menampilkan foto tersimpan
function loadSavedPhotos() {

    const savedPhotos = getSavedPhotos();

    savedPhotos.forEach(function(photo) {

        galleryContainer.appendChild(
            createPhotoElement(photo)
        );

    });

}


// Mengubah ukuran foto agar penyimpanan lebih ringan
function compressPhoto(file) {

    return new Promise(function(resolve, reject) {

        const image = new Image();

        image.onload = function() {

            const canvas = document.createElement("canvas");

            const maxSize = 1200;

            let width = image.width;
            let height = image.height;

            if (width > maxSize || height > maxSize) {

                const ratio = Math.min(
                    maxSize / width,
                    maxSize / height
                );

                width = width * ratio;
                height = height * ratio;

            }

            canvas.width = width;
            canvas.height = height;

            const context = canvas.getContext("2d");

            context.drawImage(
                image,
                0,
                0,
                width,
                height
            );

            resolve(
                canvas.toDataURL("image/jpeg", 0.75)
            );

        };

        image.onerror = reject;

        image.src = URL.createObjectURL(file);

    });

}


// Tombol tambah foto
addPhotoBtn.addEventListener("click", async function() {

    const file = photoInput.files[0];

    if (!file) {

        alert("Pilih foto terlebih dahulu!");

        return;

    }

    if (!file.type.startsWith("image/")) {

        alert("File harus berupa gambar!");

        return;

    }

    try {

        const compressedImage = await compressPhoto(file);

        const newPhoto = {

            id: Date.now(),

            src: compressedImage,

            category: photoCategory.value

        };

        const savedPhotos = getSavedPhotos();

        savedPhotos.push(newPhoto);

        // Simpan ke browser
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(savedPhotos)
        );

        // Tambahkan ke galeri
        galleryContainer.appendChild(
            createPhotoElement(newPhoto)
        );

        photoInput.value = "";

        alert("Foto berhasil ditambahkan!");

   } catch (error) {

    console.error("Upload gagal:", error);

    alert("Foto gagal ditambahkan: " + error.message);

}

});


// Muat foto ketika website dibuka
loadSavedPhotos();

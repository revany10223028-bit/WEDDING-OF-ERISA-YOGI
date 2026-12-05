// =====================================================
// KONFIGURASI UNDANGAN - UBAH DATA DI BAGIAN INI
// =====================================================
const CONFIG = {
    weddingDate: "2027-01-03T09:00:00+07:00",
    // URL WEB APP GOOGLE APPS SCRIPT ANDA:
    googleScriptUrl: "https://script.google.com/macros/s/AKfycbyIfvSz9vuKBuFBupfYvrd7mJk-y0hxThPwb0nJeqXbvORC5Vrl72sFExo8cK05n1VJGA/exec"
};

// Nama tamu otomatis dari URL: index.html?to=Nama%20Tamu
const params = new URLSearchParams(window.location.search);
const guest = params.get("to");
const guestName = guest ? guest.replace(/\+/g, " ").trim() : "Bapak/Ibu/Saudara/i";
document.getElementById("guestNameCover").textContent = guestName || "Bapak/Ibu/Saudara/i";

// =====================================================
// BUKA UNDANGAN & KONTROL MUSIK
// =====================================================
const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const slideNavigation = document.getElementById("slideNavigation");
const slideCounter = document.getElementById("slideCounter");

document.getElementById("openInvitation").addEventListener("click", async() => {
    document.getElementById("openingScreen").classList.add("is-hidden");
    document.getElementById("mainContent").classList.remove("is-hidden");
    musicToggle.classList.remove("is-hidden");
    document.getElementById("backTop").classList.remove("is-hidden");
    slideNavigation.classList.remove("is-hidden");

    window.scrollTo({ top: 0, behavior: "instant" });
    updateSlideControls();

    try {
        await music.play();
        musicToggle.classList.add("playing");
    } catch (error) {
        console.info("Musik belum dapat diputar. Tamu bisa menekan tombol musik.");
    }
});

musicToggle.addEventListener("click", async() => {
    if (music.paused) {
        try {
            await music.play();
            musicToggle.classList.add("playing");
        } catch (error) {
            alert("Musik belum bisa diputar. Periksa file music/wedding.mp3.");
        }
    } else {
        music.pause();
        musicToggle.classList.remove("playing");
    }
});

// =====================================================
// COUNTDOWN
// =====================================================
const targetTime = new Date(CONFIG.weddingDate).getTime();

function updateCountdown() {
    const distance = targetTime - Date.now();
    if (distance <= 0) {
        ["days", "hours", "minutes", "seconds"].forEach(id => {
            document.getElementById(id).textContent = "00";
        });
        document.getElementById("countdownMessage").textContent = "Hari bahagia telah tiba!";
        return;
    }
    const values = {
        days: Math.floor(distance / 86400000),
        hours: Math.floor((distance % 86400000) / 3600000),
        minutes: Math.floor((distance % 3600000) / 60000),
        seconds: Math.floor((distance % 60000) / 1000)
    };
    Object.entries(values).forEach(([id, value]) => {
        document.getElementById(id).textContent = String(value).padStart(2, "0");
    });
}

updateCountdown();
setInterval(updateCountdown, 1000);

// =====================================================
// ANIMASI REVEAL SAAT SCROLL
// =====================================================
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// =====================================================
// GALLERY LIGHTBOX
// =====================================================
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

document.querySelectorAll(".gallery-photo-full").forEach(button => {
    button.addEventListener("click", () => {
        lightboxImage.src = button.dataset.full;
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
    });
});

function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";
}

document.getElementById("closeLightbox").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", e => {
    if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeLightbox();
});

// =====================================================
// SALIN NOMOR REKENING & ALAMAT KADO
// =====================================================
document.querySelectorAll(".copy-btn").forEach(button => {
    button.addEventListener("click", async() => {
        const textToCopy = button.dataset.copy;
        if (!textToCopy) return;

        try {
            await navigator.clipboard.writeText(textToCopy);
            const originalText = button.textContent;
            button.textContent = "Berhasil disalin ✓";
            setTimeout(() => {
                button.textContent = originalText;
            }, 2500);
        } catch {
            alert("Salin informasi ini:\n" + textToCopy);
        }
    });
});

// =====================================================
// RSVP & UCAPAN (TERHUBUNG KE GOOGLE SHEETS)
// =====================================================
const form = document.getElementById("rsvpForm");
const wishesList = document.getElementById("wishesList");
const formNote = document.getElementById("formNote");
const submitBtn = form.querySelector("button[type='submit']");

function renderWishes(wishes) {
    wishesList.innerHTML = "";
    if (!wishes || wishes.length === 0) {
        wishesList.innerHTML = `<p class="small-note" style="padding: 15px 0; text-align: center;">Belum ada ucapan. Jadilah yang pertama mengirimkan doa!</p>`;
        return;
    }

    wishes.slice().reverse().forEach(item => {
        const article = document.createElement("article");
        article.className = "wish-item";

        const title = document.createElement("strong");
        title.textContent = item.name;

        const status = document.createElement("span");
        status.textContent = item.attendance;

        const message = document.createElement("p");
        message.textContent = item.message || "Semoga menjadi keluarga yang sakinah, mawaddah, warahmah.";

        article.append(title, status, message);
        wishesList.appendChild(article);
    });
}

async function loadWishes() {
    if (!CONFIG.googleScriptUrl || CONFIG.googleScriptUrl.includes("PASTE_URL")) {
        formNote.textContent = "URL Google Sheets belum dipasang di script.js.";
        return;
    }

    formNote.textContent = "Memuat ucapan tamu...";
    try {
        const response = await fetch(CONFIG.googleScriptUrl);
        const wishes = await response.json();
        renderWishes(wishes);
        formNote.textContent = "";
    } catch (error) {
        console.error("Gagal memuat ucapan:", error);
        formNote.textContent = "Gagal memuat daftar ucapan. Periksa koneksi internet Anda.";
    }
}

loadWishes();

form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!CONFIG.googleScriptUrl || CONFIG.googleScriptUrl.includes("PASTE_URL")) {
        alert("URL Google Apps Script belum diatur di script.js.");
        return;
    }

    const formData = new FormData(form);
    const name = String(formData.get("name")).trim();
    const attendance = formData.get("attendance");
    if (!name || !attendance) return;

    submitBtn.disabled = true;
    submitBtn.textContent = "Mengirim...";
    formNote.textContent = "Sedang menyimpan konfirmasi & ucapan Anda...";

    try {
        const paramsBody = new URLSearchParams();
        paramsBody.append("name", name);
        paramsBody.append("attendance", attendance);
        paramsBody.append("guests", formData.get("guests"));
        paramsBody.append("message", String(formData.get("message")).trim());

        await fetch(CONFIG.googleScriptUrl, {
            method: "POST",
            mode: "no-cors",
            body: paramsBody
        });

        form.reset();
        formNote.textContent = "Terima kasih! Konfirmasi dan doa Anda telah tersimpan.";

        // Muat ulang daftar ucapan setelah 1 detik agar data baru tampil
        setTimeout(loadWishes, 1000);
    } catch (error) {
        console.error("Gagal mengirim RSVP:", error);
        formNote.textContent = "Terjadi kesalahan saat mengirim. Silakan coba lagi.";
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Kirim Konfirmasi";
    }
});

// =====================================================
// KEMBALI KE ATAS & NAVIGASI SLIDE
// =====================================================
document.getElementById("backTop").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

const slideElements = [
    document.getElementById("home"),
    document.querySelector(".intro"),
    document.querySelector(".countdown-section"),
    document.getElementById("mempelai"),
    document.getElementById("story"),
    document.getElementById("detail"),
    document.getElementById("gallery"),
    document.getElementById("gift"),
    document.getElementById("rsvp"),
    document.querySelector(".closing-section")
].filter(Boolean);

let currentSlide = 0;

function goToSlide(index) {
    currentSlide = Math.max(0, Math.min(index, slideElements.length - 1));
    slideElements[currentSlide].scrollIntoView({ behavior: "smooth", block: "start" });
    updateSlideControls();
}

function updateSlideControls() {
    slideCounter.textContent = `${String(currentSlide + 1).padStart(2, "0")} / ${String(slideElements.length).padStart(2, "0")}`;
    document.getElementById("previousSlide").disabled = currentSlide === 0;
    document.getElementById("nextSlide").disabled = currentSlide === slideElements.length - 1;
}

document.getElementById("previousSlide").addEventListener("click", () => goToSlide(currentSlide - 1));
document.getElementById("nextSlide").addEventListener("click", () => goToSlide(currentSlide + 1));

const slideObserver = new IntersectionObserver(entries => {
    const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (visible) {
        const index = slideElements.indexOf(visible.target);
        if (index >= 0) {
            currentSlide = index;
            updateSlideControls();
        }
    }
}, { threshold: [0.25, 0.5, 0.75] });

slideElements.forEach(element => slideObserver.observe(element));
updateSlideControls();
<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

// State Management
const activeAccordion = ref(null);
const currentGalleryIndex = ref(0);
let galleryInterval = null;

// Template Ref for Scroll Container
const scrollContainer = ref(null);

// Drag to Scroll State 
let isDown = false;
let startX = 0;
let scrollLeftVal = 0;

// Shadow Visibility State
const canScrollLeft = ref(false);
const canScrollRight = ref(false);

// Target akumulasi scroll
let targetScroll = null;
let snapTimeout = null;
let isDragging = false;
let resizeObserver = null;
let animationFrameId = null;

// --- WA FLOATING BUTTON STATE ---
const showWaButton = ref(false);
const showWaPopup = ref(true);

const handleGlobalScroll = () => {
    // Tombol WA akan muncul setelah user scroll ke bawah lebih dari 300px
    showWaButton.value = window.scrollY > 300;
};

// Data Mobil (Statis)


const cars = [
    {
        id: 1,
        name: "Avanza FWD",
        price: "400.000",
        seats: "7 Sheet",
        img: "https://images.unsplash.com/photo-1590362891991-f776e747a588?q=80&w=800"
    },
    {
        id: 2,
        name: "Innova Reborn",
        price: "650.000",
        seats: "7 Sheet",
        img: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=800"
    },
    {
        id: 3,
        name: "Alphard Gen 3",
        price: "2.000.000",
        seats: "6 Sheet",
        img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=800"
    },
];

// Dulu bernama testimonials, sekarang diubah jadi brandQuotes agar sesuai fungsinya
const brandQuotes = [
    { id: 1, title: 'Kebersihan Terjamin', text: 'Setiap armada kami melalui proses pembersihan ganda sebelum menjemput Anda. Kenyamanan bernapas adalah kemewahan pertama.' },
    { id: 2, title: 'Ketepatan Waktu', text: 'Waktu Anda sangat berharga. Kami berkomitmen untuk selalu hadir 15 menit lebih awal dari jadwal yang telah disepakati bersama.' },
    { id: 3, title: 'Standar Hospitality', text: 'Supir kami bukan sekadar pengemudi, melainkan pemandu yang dilatih dengan standar kesopanan budaya keraton yang luhur.' }
];

const galleryImages = [
    'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1200',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200',
    'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1200'
];

// FAQs Data
const faqs = [
    {
        id: 'visi',
        title: 'Visi & Misi Nava Rent Car',
        description: 'Visi kami adalah menghadirkan standar transportasi baru yang mengedepankan nilai-nilai tradisional dalam pelayanan modern. Misi kami melayani setiap tamu dengan rasa hormat, keamanan penuh, dan kenyamanan tanpa kompromi.'
    },
    {
        id: 'pesan',
        title: 'Cara Pemesanan Mobil',
        description: 'Pilih unit kendaraan yang Anda inginkan melalui katalog kami, tentukan lokasi penjemputan, dan tim admin kami akan segera mengonfirmasi pesanan Anda melalui WhatsApp dalam waktu singkat.'
    },
    {
        id: 'supir',
        title: 'Layanan Lepas Kunci',
        description: 'Selain layanan dengan supir, kami juga menyediakan opsi lepas kunci untuk pelanggan yang menginginkan privasi lebih. Syarat dan ketentuan berlaku untuk menjamin keamanan bersama.'
    }
];

// City Data
const cities = [
    { name: 'Magelang', desc: 'Kota Sejuta Bunga dengan banyak tempat wisata menarik', img: 'https://images.unsplash.com/photo-1596438459194-f275f413d6ff?q=80&w=800' },
    { name: 'Muntilan', desc: 'Gerbang utama menuju kemegahan Candi Borobudur', img: 'https://images.unsplash.com/photo-1626244670050-488825c8989c?q=80&w=800' },
    { name: 'Yogyakarta', desc: 'Kota Budaya yang selalu merindukan untuk dikunjungi', img: 'https://images.unsplash.com/photo-1584810359583-96fc3448beaa?q=80&w=800' },
    { name: 'Semarang', desc: 'Harmoni sejarah kolonial dan kuliner pesisir Jawa', img: 'https://images.unsplash.com/photo-1627844007810-7212459e9842?q=80&w=800' },
    { name: 'Solo', desc: 'Pusat tradisi Jawa yang kental dengan keramahan', img: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?q=80&w=800' },
    { name: 'Bandung', desc: 'Paris van Java yang sejuk dan penuh tren gaya hidup', img: 'https://images.unsplash.com/photo-1596438459194-f275f413d6ff?q=80&w=800' }
];

// --- NEW DATA: Customer Reviews (Testimonial Pembeli Asli) ---
const customerReviews = [
    { id: 1, name: 'Bapak Hendra', role: 'Wisatawan Keluarga dari Jakarta', rating: 5, text: 'Luar biasa! Supir hafal jalan tikus di Jogja-Magelang sehingga terhindar dari macet parah liburan. Mobil Avanzanya juga wangi dari awal sampai akhir.' },
    { id: 2, name: 'Ibu Sarah', role: 'Perjalanan Dinas', rating: 5, text: 'Sangat terbantu dengan layanan penjemputan bandara yang on-time. Drivernya rapi dan sangat sopan. Pengalaman yang berkelas dengan harga terjangkau.' },
    { id: 3, name: 'Keluarga Wijaya', role: 'Turis Mancanegara', rating: 5, text: 'Mobil sangat terawat, AC dingin maksimal padahal di luar sedang sangat terik. Kami sangat merekomendasikan Nafa Rent Car untuk keliling Candi.' },
    { id: 4, name: 'Mas Reza', role: 'Fotografer Lepas', rating: 5, text: 'Pelayanan fleksibel dan supir sangat mengerti rute-rute estetik. Perjalanan jadi seru dan menyenangkan. Pasti akan berlangganan lagi!' }
];

// Mengelompokkan ulasan menjadi 2 per halaman (2-2)
const reviewPages = [];
for (let i = 0; i < customerReviews.length; i += 2) {
    reviewPages.push(customerReviews.slice(i, i + 2));
}

const currentReviewIndex = ref(0);
let reviewInterval = null;

const nextReview = () => {
    currentReviewIndex.value = (currentReviewIndex.value + 1) % reviewPages.length;
};

const startReviewTimer = () => {
    reviewInterval = setInterval(nextReview, 4000); // Ganti tiap 4 detik
};

const stopReviewTimer = () => {
    if (reviewInterval) clearInterval(reviewInterval);
};

const changeReview = (index) => {
    currentReviewIndex.value = index;
    stopReviewTimer();
    startReviewTimer();
};

const toggleAccordion = (id) => {
    activeAccordion.value = activeAccordion.value === id ? null : id;
};
toggleAccordion('visi'); // Buka accordion pertama secara default
// --- LOGIC GALLERY ---
const isGalleryAnimating = ref(false);

const nextGallery = () => {
    if (isGalleryAnimating.value) return;
    currentGalleryIndex.value = (currentGalleryIndex.value + 1) % galleryImages.length;
};

const startGalleryTimer = () => {
    galleryInterval = setInterval(nextGallery, 2500);
};

const stopGalleryTimer = () => {
    if (galleryInterval) clearInterval(galleryInterval);
};

const changeGallery = (index) => {
    if (currentGalleryIndex.value === index || isGalleryAnimating.value) return;
    currentGalleryIndex.value = index;
    stopGalleryTimer();
    startGalleryTimer();
};

const onGalleryAnimStart = () => { isGalleryAnimating.value = true; };
const onGalleryAnimEnd = () => { isGalleryAnimating.value = false; };

// --- FUNGSI ANIMASI KUSTOM ---
const customSmoothScroll = (container, start, end, duration) => {
    if (animationFrameId) cancelAnimationFrame(animationFrameId);

    const startTime = performance.now();
    const change = end - start;
    const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

    const animate = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        container.scrollLeft = start + change * easeOutQuart(progress);

        if (progress < 1) {
            animationFrameId = requestAnimationFrame(animate);
        } else {
            container.scrollLeft = end;
        }
    };

    animationFrameId = requestAnimationFrame(animate);
};

// --- LOGIC CITY SCROLL ---
const getMoveAmount = () => {
    if (!scrollContainer.value) return 312;
    const cards = scrollContainer.value.querySelectorAll('.city-card');
    if (cards.length > 1) {
        return cards[1].offsetLeft - cards[0].offsetLeft;
    }
    return (cards[0]?.offsetWidth || 280) + 32;
};

const updateScrollState = () => {
    if (!scrollContainer.value) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainer.value;

    canScrollLeft.value = Math.ceil(scrollLeft) > 2;
    canScrollRight.value = Math.ceil(scrollLeft + clientWidth) < scrollWidth - 2;
};

const scrollOneCard = (direction) => {
    if (!scrollContainer.value) return;
    const container = scrollContainer.value;
    const moveAmount = getMoveAmount();

    if (targetScroll === null) {
        const currentIndex = Math.round(container.scrollLeft / moveAmount);
        targetScroll = currentIndex * moveAmount;
    }

    if (direction === 'right') {
        targetScroll += moveAmount;
    } else {
        targetScroll -= moveAmount;
    }

    const maxScroll = container.scrollWidth - container.clientWidth;
    targetScroll = Math.max(0, Math.min(targetScroll, maxScroll));

    container.style.scrollSnapType = 'none';

    customSmoothScroll(container, container.scrollLeft, targetScroll, 600);

    clearTimeout(snapTimeout);
    snapTimeout = setTimeout(() => {
        container.style.scrollSnapType = 'x mandatory';
        targetScroll = null;
    }, 650);
};

// Drag Mouse Logic
const handleMouseDown = (e) => {
    isDown = true;
    isDragging = false;
    const container = scrollContainer.value;
    startX = e.pageX - container.offsetLeft;
    scrollLeftVal = container.scrollLeft;

    container.style.scrollSnapType = 'none';
    container.classList.add('cursor-grabbing');

    if (animationFrameId) cancelAnimationFrame(animationFrameId);
    targetScroll = null;
    clearTimeout(snapTimeout);
};

const handleMouseMove = (e) => {
    if (!isDown) return;
    isDragging = true;
    e.preventDefault();
    const container = scrollContainer.value;
    const x = e.pageX - container.offsetLeft;
    const walk = (x - startX) * 1.5;

    container.scrollLeft = scrollLeftVal - walk;
};

const endDrag = () => {
    if (!isDown) return;
    isDown = false;
    const container = scrollContainer.value;
    container.classList.remove('cursor-grabbing');

    if (!isDragging) {
        container.style.scrollSnapType = 'x mandatory';
        return;
    }

    const moveAmount = getMoveAmount();
    const nearestIndex = Math.round(container.scrollLeft / moveAmount);
    const calcTarget = nearestIndex * moveAmount;

    const maxScroll = container.scrollWidth - container.clientWidth;
    targetScroll = Math.max(0, Math.min(calcTarget, maxScroll));

    customSmoothScroll(container, container.scrollLeft, targetScroll, 500);

    clearTimeout(snapTimeout);
    snapTimeout = setTimeout(() => {
        container.style.scrollSnapType = 'x mandatory';
        targetScroll = null;
    }, 550);
};

onMounted(() => {
    startGalleryTimer();
    startReviewTimer(); // Mulai timer auto-slide review

    // Event Listener untuk Scroll Global (Wa Button)
    window.addEventListener('scroll', handleGlobalScroll);
    handleGlobalScroll(); // Cek posisi awal saat dirender

    if (scrollContainer.value) {
        resizeObserver = new ResizeObserver(() => {
            updateScrollState();
        });
        resizeObserver.observe(scrollContainer.value);
    }

    setTimeout(updateScrollState, 100);
});

onUnmounted(() => {
    stopGalleryTimer();
    stopReviewTimer();
    window.removeEventListener('scroll', handleGlobalScroll);
    if (resizeObserver) resizeObserver.disconnect();
});
</script>

<template>
   <section class="relative min-h-[87vh] w-full overflow-hidden flex items-center justify-center pb-20 pt-30 sm:pt-20 lg:pt-25">

        <div class="absolute inset-0 scale-105">
            <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2000"
                class="h-full w-full object-cover grayscale-[15%] brightness-[0.65]" alt="Mobil Mewah di Jalan" />
        </div>

        <div class="absolute inset-0 bg-gradient-to-b from-black/30 via-[#1A3C34]/60 to-[#1A3C34]/80"></div>

        <div
            class="absolute -top-20 md:-top-40 left-1/2 h-[300px] w-[300px] md:h-[500px] md:w-[500px] -translate-x-1/2 rounded-full bg-[#C5A059]/20 blur-[80px] md:blur-[120px]">
        </div>

        <div class="relative z-10 w-full text-center px-6 md:px-12">

          <h1 class="font-['Cormorant_Garamond'] text-5xl md:text-7xl font-semibold italic leading-tight text-white">
                Jelajah Kota<br />
                <span class="text-[#C5A059]">Lebih Nyaman</span>
            </h1>

            <div
                class="mt-5 md:mt-6 inline-grid grid-cols-[auto_1px_1fr] items-center gap-3 border border-[#C5A059]/50 bg-white/5 px-4 py-2 backdrop-blur-md mx-1">

                <span class="text-[10px] font-bold tracking-[0.2em] uppercase text-[#C5A059] whitespace-nowrap">
                    Tersedia di
                </span>

                <span class="w-px h-4 bg-white/20"></span>

                <span class="text-[10px] md:text-[10.5px] tracking-[0.08em] md:tracking-[0.15em] uppercase text-white">
                    Magelang • Jogja • Solo • Surabaya • Bali
                </span>
            </div>

            <p class="mt-6 md:mt-7 max-w-xl mx-auto text-sm md:text-base text-white/70 leading-relaxed px-2">
                Pengalaman berkendara premium dengan kenyamanan, fleksibilitas, dan kendaraan terbaik untuk setiap
                perjalanan.
            </p>

            <div
                class="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4.5 sm:gap-4 w-full max-w-md mx-auto">
                <NuxtLink to="/car"
                    class="w-full max-w-70 sm:w-auto rounded-full bg-[#C5A059] px-8 py-3.5 text-sm font-semibold text-black hover:scale-105 transition">
                    Lihat Mobil
                </NuxtLink>
                <a href="https://wa.me/6281234567890"
                    class="w-full max-w-70 sm:w-auto rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-sm text-white backdrop-blur-md hover:bg-white/10 transition">
                    Hubungi Kami
                </a>
            </div>

        </div>

    </section>

  <!-- 3. SEWA MOBIL SECTION -->
    <section class="pb-32 pt-24 px-8 bg-white">
        <div class="mx-auto max-w-7xl">

            <!-- HEADER -->
            <div class="mb-20 text-center max-w-3xl mx-auto">
                <h2
                    class="font-['Cormorant_Garamond'] text-4xl font-bold md:text-5xl text-[#306658] mb-8 leading-tight">
                    Sewa Mobil untuk Berwisata <br /> <span class="italic font-normal text-[#C5A059]">Di Kota Yang Anda
                        Butuhkan</span>
                </h2>
                <div class="w-16 h-[1px] bg-[#C5A059] mx-auto mb-8"></div>
                <p class="mb-10 text-[#6A6658] leading-relaxed tracking-wide">Pilihlah unit kendaraan terbaik
                    kami untuk menemani perjalanan Anda. Setiap unit telah melalui inspeksi ketat dan didampingi
                    oleh supir profesional untuk memastikan kenyamanan Anda tetap terjaga.</p>
                <div class="w-16 h-[1px] bg-[#C5A059] mx-auto"></div>
            </div>

            <!-- ROW UTAMA: Tampil semua (3 card). Mobile 1 kolom ke bawah, Desktop 3 kolom menyamping -->
            <div class="grid grid-cols-1 gap-16 md:grid-cols-3">
                <!-- LOGIKA HIDDEN DIHAPUS DI SINI -->
                <div v-for="car in cars.slice(0, 3)" :key="car.id" class="group flex flex-col items-center text-center">

                    <div
                        class="relative w-full aspect-[6/5] mb-8 overflow-hidden border border-[#E5E1D8] p-3 bg-white transition-shadow duration-100 group-hover:shadow-xl">
                        <img :src="car.img" :alt="car.name"
                            class="h-full w-full object-cover transition-transform duration-600 group-hover:scale-110" />
                    </div>
                    <h3
                        class="font-['Cormorant_Garamond'] text-2xl font-bold text-[#1A3C34] mb-2 uppercase tracking-wide">
                        {{ car.name }}
                    </h3>
                    <div class="space-y-1 mb-6">
                        <p class="text-[11px] font-semibold text-[#9A9483] tracking-widest uppercase">Tarif: <span
                                class="text-[#1A3C34]">IDR {{ car.price }} / Hari</span></p>
                        <p class="text-[11px] font-semibold text-[#9A9483] tracking-widest uppercase">Seats: <span
                                class="text-[#1A3C34]">{{ car.seats }}</span></p>
                        <p class="text-[10px] font-bold italic text-[#C5A059] mt-2 tracking-[0.2em]">*SUDAH TERMASUK
                            SUPIR</p>
                    </div>
                    <NuxtLink :to="`/car/${car.id}`"
                        class="px-8 py-3 border border-[#1A3C34] text-[#1A3C34] text-xs font-bold tracking-[0.2em] hover:bg-[#1A3C34] hover:text-white transition-all uppercase">
                        Detail Unit
                    </NuxtLink>
                </div>
            </div>

            <!-- AREA TEASER: Setengah Badan dengan Gradasi Blur -->
            <div class="relative w-full h-[190px] md:h-[150px] lg:h-[180px] xl:h-[190px] mt-16 overflow-hidden">

                <!-- Dummy Cards Grid -->
                <!-- Di sini logika hidden TETAP ADA agar efek bayangan di mobile tidak terlalu panjang -->
                <div
                    class="absolute top-0 left-0 w-full grid grid-cols-1 gap-16 md:grid-cols-3 pointer-events-none select-none">
                    <div v-for="(car, index) in (cars.length > 3 ? cars.slice(3, 6) : cars.slice(0, 3))"
                        :key="'dummy-' + car.id"
                        :class="['flex-col items-center text-center', index === 0 ? 'flex' : 'hidden md:flex']">
                        <div
                            class="relative w-full aspect-[6/5] mb-8 overflow-hidden border border-[#E5E1D8] p-3 bg-white">
                            <img :src="car.img" class="h-full w-full object-cover opacity-80" />
                        </div>
                    </div>
                </div>

                <!-- OVERLAY GRADASI BLUR -->
                <div class="absolute inset-0 z-10 pointer-events-none bg-white/30 backdrop-blur-[6px]" style="
                        -webkit-mask-image: linear-gradient(to bottom, transparent 50%, black 100%); 
                        mask-image: linear-gradient(to bottom, transparent 50%, black 100%);
                     ">
                </div>

                <!-- LAPISAN SOLID PUTIH BAWAH -->
                <div
                    class="absolute bottom-0 left-0 w-full h-13 bg-gradient-to-t from-white to-transparent z-10 pointer-events-none">
                </div>
            </div>

            <!-- TOMBOL LIHAT LAINNYA DI BAWAH EFEK BLUR -->
            <div class="flex justify-center mt-4 relative z-20">
                <NuxtLink to="/car"
                    class="px-10 py-4 border-2 border-[#C5A059] text-[#8c6c2f] text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 hover:bg-[#1A3C34] hover:text-white hover:border-[#1A3C34] hover:-translate-y-1 hover:shadow-xl flex items-center gap-3">
                    Lihat Mobil Lainnya
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                </NuxtLink>
            </div>

        </div>
    </section>

    <!-- 4. CITY LIST SECTION (Moved Here & Adjusted BG for contrast) -->
    <section class="py-30 px-6 relative overflow-hidden bg-[#F9F7F2]">
        <!-- Title Container -->
        <div class="max-w-7xl mx-auto mb-5 text-center">
            <span class="text-xs uppercase tracking-[0.3em] text-[#1A3C34]/80 font-medium mb-3 block">
                Pilih Kota Berlibur Anda
            </span>
            <h2
                class="font-['Cormorant_Garamond'] text-[2.1rem] md:text-4xl font-bold text-[#306658] drop-shadow italic">
                Kota yang Mungkin Anda Sedang Kunjungi
            </h2>
        </div>

        <div class="my-8 w-30 h-[3px] bg-[#C5A059]/40 mx-auto"></div>

        <div class="max-w-6xl mx-auto mt-16">
            <div class="h-fit w-full relative">
                <!-- Slim Dynamic Shadows adjusting to new BG -->
                <transition name="fade">
                    <div v-if="!canScrollRight"
                        class="pointer-events-none absolute left-0 top-0 z-30 h-full w-10 bg-gradient-to-r from-[#F9F7F2] to-transparent">
                    </div>
                </transition>

                <transition name="fade">
                    <div v-if="canScrollRight"
                        class="pointer-events-none absolute right-0 top-0 z-30 h-full w-10 bg-gradient-to-l from-[#F9F7F2] to-transparent">
                    </div>
                </transition>

                <!-- SCROLL CONTAINER -->
                <div ref="scrollContainer"
                    class="relative flex gap-3 md:gap-8 overflow-x-auto no-scrollbar py-8 cursor-grab select-none snap-x snap-mandatory"
                    @mousedown="handleMouseDown" @mouseleave="endDrag" @mouseup="endDrag" @mousemove="handleMouseMove"
                    @scroll="updateScrollState">
                    <div v-for="(city, i) in cities" :key="i"
                        class="city-card min-w-[280px] md:min-w-[280px] aspect-[3/4.2] border-[1.5px] border-[#598579]/30 p-2 overflow-hidden group bg-white shadow-lg transition-all duration-700 hover:border-[#C5A059]/50 snap-start">

                        <div class="relative w-full h-full overflow-hidden pointer-events-none">
                            <img :src="city.img"
                                class="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />

                            <div class="absolute inset-0 bg-black/25 transition-opacity group-hover:opacity-40">
                            </div>

                            <div
                                class="relative z-10 h-full flex flex-col justify-end p-8 text-white font-['Cormorant_Garamond'] text-center">
                                <h1 class="text-3xl font-bold mb-3 tracking-wide">{{ city.name }}</h1>
                                <p class="text-lg italic font-medium opacity-90 leading-tight">
                                    {{ city.desc }}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Navigation Control -->
            <div class="mt-6 flex items-center justify-between">
                <div class="flex gap-3">
                    <button @click="scrollOneCard('left')" :disabled="!canScrollLeft" :class="[
                        'w-13 h-13 flex items-center justify-center bg-white shadow-2xl border-2 border-[#E5E1D8] transition-all text-3xl font-light hover:bg-[#1A3C34] hover:text-white active:scale-90',
                        !canScrollLeft ? 'opacity-40 cursor-not-allowed' : 'opacity-100'
                    ]">
                        ‹
                    </button>

                    <button @click="scrollOneCard('right')" :disabled="!canScrollRight" :class="[
                        'w-13 h-13 flex items-center justify-center bg-white shadow-2xl border-2 border-[#E5E1D8] transition-all text-3xl font-light hover:bg-[#1A3C34] hover:text-white active:scale-90',
                        !canScrollRight ? 'opacity-40 cursor-not-allowed' : 'opacity-100'
                    ]">
                        ›
                    </button>
                </div>

                <div
                    class="hidden lg:flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[#1A3C34]/40 italic">
                    <span class="w-12 h-[1px] bg-[#1A3C34]/20"></span>
                    Gunakan Navigasi atau Tahan & Geser
                </div>
            </div>
        </div>
    </section>

    <!-- 5. QUOTES SECTION (Formerly Testimonial/Quotes - Moved Down) -->
    <section class="py-30 bg-[#1A3C34] text-[#F9F7F2]">
        <div class="mx-auto max-w-7xl px-8">
            <div class="flex flex-col md:flex-row items-start justify-start mb-16 gap-8">
                <div class="max-w-xl text-left mb-3">
                    <span class="text-xs font-bold tracking-[0.4em] text-[#C5A059] uppercase block mb-4">Nilai
                        Kami</span>
                    <h2 class="font-['Cormorant_Garamond'] text-4xl md:text-5xl font-bold leading-tight">Perjalanan
                        Nyaman <br /> <span class="italic font-normal">Penuh Komitmen.</span></h2>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
                <div v-for="quote in brandQuotes" :key="quote.id"
                    class="p-10 border border-white/10 bg-white/5 relative overflow-hidden group hover:bg-white/10 transition-colors duration-500">
                    <div class="absolute -right-4 -top-4 text-white/5 text-8xl font-serif select-none">“</div>
                    <div class="flex items-center gap-4  mb-4">
                        <div class="w-8 h-[1px] bg-[#C5A059]"></div>
                        <span class="text-xs font-bold tracking-[0.2em] text-[#C5A059] uppercase">{{ quote.title
                        }}</span>
                    </div>
                    <p class="text-lg italic leading-relaxed text-[#D1D1D1] font-['Cormorant_Garamond'] font-medium">
                        "{{ quote.text }}"</p>
                </div>
            </div>
        </div>
    </section>

    <!-- 6. GALERI SECTION -->
    <section class="py-30 px-2 bg-[#fffbf8]">
        <div class="max-w-6xl mx-auto">

            <div class="relative">
                <!-- Title -->
                <div class="text-center mb-5">
                    <h2 class="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-bold text-[#306658] drop-shadow">
                        Arsip <span class="italic font-normal text-[#457569]">Perjalanan</span>
                    </h2>
                </div>

                <div class="mb-10 mt-7 w-20 h-[3px] bg-[#306658]/60 mx-auto"></div>

                <!-- Strip Indicator -->
                <div class="absolute bottom-4 left-0 w-full flex z-20 px-8 md:px-30">
                    <button v-for="(_, i) in galleryImages" :key="i" @click="changeGallery(i)" :class="[
                        'flex-1 px-1 md:px-1.5 py-3 focus:outline-none transition-opacity',
                        isGalleryAnimating ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
                    ]" :disabled="isGalleryAnimating">
                        <div :class="[
                            'h-[5px] w-full transition-all duration-500',
                            i === currentGalleryIndex ? 'bg-[#306658]' : 'bg-white/80'
                        ]"></div>
                    </button>
                </div>

                <!-- Image -->
                <div
                    class="relative aspect-[4/4.5] md:aspect-[3.7/2] w-full overflow-hidden border border-[#E5E1D8] bg-white shadow-lg">
                    <transition name="crossfade" @before-enter="onGalleryAnimStart" @after-enter="onGalleryAnimEnd">
                        <img :key="currentGalleryIndex" :src="galleryImages[currentGalleryIndex]"
                            class="p-3 md:p-4 absolute inset-0 w-full h-full object-cover" alt="Gallery Image" />
                    </transition>
                </div>
            </div>

        </div>
    </section>

    <!-- 7. NEW TESTIMONIAL SECTION (Review dari Pembeli - 2 Cards per Display) -->
    <section class="py-30 bg-[#F2F0E9] px-6">
        <div class="max-w-6xl mx-auto text-center">
            <span class="text-xs uppercase tracking-[0.3em] text-[#1A3C34]/80 font-medium mb-3 block">
                Ulasan Pelanggan
            </span>
            <h2
                class="font-['Cormorant_Garamond'] text-[2.1rem] md:text-4xl font-bold text-[#306658] drop-shadow italic mb-16">
                Cerita Mereka Bersama Nafa
            </h2>

            <!-- Animated Card Container -->
            <div
                class="relative min-h-[320px] md:min-h-[280px] w-full overflow-hidden flex items-center justify-center">
                <transition name="slide-fade" mode="out-in">
                    <!-- Grid 2 Kolom untuk Desktop, 1 Kolom untuk Mobile -->
                    <div :key="currentReviewIndex" class="w-full grid grid-cols-1 md:grid-cols-2 gap-6">

                        <!-- Looping 2 card per halaman -->
                        <div v-for="review in reviewPages[currentReviewIndex]" :key="review.id"
                            class="bg-white p-8 md:p-12 border border-[#E5E1D8] shadow-xl w-full relative flex flex-col h-full justify-between">

                            <div>
                                <!-- Bintang 5 -->
                                <div class="flex justify-center mb-6 gap-1">
                                    <span v-for="n in review.rating" :key="n" class="text-[#C5A059] text-xl">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
                                            class="w-6 h-6">
                                            <path fill-rule="evenodd"
                                                d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
                                                clip-rule="evenodd" />
                                        </svg>
                                    </span>
                                </div>

                                <!-- Teks Review -->
                                <p
                                    class="text-lg md:text-xl italic font-['Cormorant_Garamond'] text-[#6A6658] leading-relaxed mb-8">
                                    "{{ review.text }}"
                                </p>
                            </div>

                            <!-- Profil Singkat (Dibuat mt-auto agar selalu rata bawah jika teks ulasannya panjang) -->
                            <div class="mt-auto">
                                <div class="w-12 h-[1px] bg-[#C5A059] mx-auto mb-4"></div>
                                <h4 class="text-sm font-bold tracking-widest text-[#1A3C34] uppercase">
                                    {{ review.name }}
                                </h4>
                                <p class="text-[11px] text-[#9A9483] tracking-widest mt-2 uppercase">
                                    {{ review.role }}
                                </p>
                            </div>
                        </div>

                    </div>
                </transition>
            </div>

            <!-- Indicator Dots -->
            <div class="flex justify-center gap-3 mt-10">
                <button v-for="(_, i) in reviewPages" :key="i" @click="changeReview(i)" :class="[
                    'w-2 h-2 rounded-full transition-all duration-300',
                    i === currentReviewIndex ? 'bg-[#1A3C34] w-6' : 'bg-[#1A3C34]/30 hover:bg-[#1A3C34]/50'
                ]"></button>
            </div>
        </div>
    </section>

    <!-- 8. ACCORDION SECTION (Moved Down, Adjusted BG) -->
    <section class="py-30 px-6 md:px-12 bg-[#fffcf7] border-t border-[#E5E1D8]/50" id="informasi">
        <div class="max-w-4xl mx-auto">
            <!-- Header Section -->
            <div class="mb-12 text-center">
                <span class="text-xs uppercase tracking-[0.3em] text-[#1A3C34]/90 font-medium mb-4 block">Tekan Topik yang ingin diketahui</span>
                <h1
                    class="font-['Cormorant_Garamond'] text-[2.1rem] md:text-[2.9rem] font-bold text-[#1A3C34] leading-tight">
                    Telusuri Informasi yang <br class="hidden md:block"> Sering Ditanyakan
                </h1>
                               <div class="my-8 w-30 h-[3px] bg-[#C5A059]/60 mx-auto"></div>
            </div>

            <!-- Accordion Container Dinamis -->
            <div class="space-y-2">
                <div v-for="(faq, index) in faqs" :key="faq.id"
                    class="group border-b border-[#b0aea5]/60 transition-colors duration-300 hover:border-[#1A3C34]/50">

                    <!-- Accordion Header -->
                    <button @click="toggleAccordion(faq.id)"
                        class="flex w-full items-center justify-between py-10 text-left focus:outline-none group cursor-pointer">
                        <span class="flex items-center gap-6">
                            <span class="text-xs font-medium text-[#1A3C34]/40 font-mono italic">
                                {{ (index + 1).toString().padStart(2, '0') }}
                            </span>
                            <h3
                                class="font-['Cormorant_Garamond'] pr-5 text-2xl md:text-3xl font-bold text-[#306658] transition-all duration-500 group-hover:pl-2">
                                {{ faq.title }}
                            </h3>
                        </span>

                        <!-- Icon Plus/Minus -->
                        <div class="relative w-6 h-6 flex items-center justify-center">
                            <div class="absolute w-full h-[1px] bg-[#1A3C34] transition-transform duration-500"
                                :class="activeAccordion === faq.id ? 'rotate-180' : ''"></div>
                            <div class="absolute h-full w-[1px] bg-[#1A3C34] transition-transform duration-500"
                                :class="activeAccordion === faq.id ? 'rotate-90 scale-0' : ''"></div>
                        </div>
                    </button>

                    <!-- Accordion Content -->
                    <transition enter-active-class="transition-all duration-500 ease-in-out"
                        leave-active-class="transition-all duration-300 ease-in-out"
                        enter-from-class="max-h-0 opacity-0" enter-to-class="max-h-[500px] opacity-100"
                        leave-from-class="max-h-[500px] opacity-100" leave-to-class="max-h-0 opacity-0">
                        <div v-if="activeAccordion === faq.id" class="overflow-hidden">
                            <div class="pb-10 pl-8 pr-4 text-[#5f5c4f] leading-relaxed max-w-3xl font-medium">
                                {{ faq.description }}
                            </div>
                        </div>
                    </transition>
                </div>
            </div>
        </div>
    </section>

    <!-- 9. FOOTER -->
    <footer class="bg-white pt-16 pb-11 px-8 border-t border-[#E5E1D8] text-center">
        <div class="text-3xl font-['Cormorant_Garamond'] font-bold tracking-[0.3em] uppercase text-[#1A3C34] mb-12">
            Nafa Rent Car</div>
        <div class="flex justify-center gap-8 md:gap-12 mb-12">
            <a v-for="sm in ['Instagram', 'TikTok', 'WhatsApp']" :key="sm" href="#"
                class="text-xs font-bold uppercase tracking-widest text-[#9A9483] hover:text-[#1A3C34]">{{ sm }}</a>
        </div>
        <p class="text-[11px] font-medium text-[#9A9483] tracking-[0.2em] uppercase italic text-center w-full">©
            Copyright 2026
            PT. Nafa Makmur Abadi. All Rights Reserved.
        </p>
    </footer>

    <!-- 10. FLOATING WHATSAPP BUTTON & POPUP -->
    <transition name="wa-slide">
        <div v-show="showWaButton" class="fixed bottom-4 right-4 md:right-6 z-50 flex flex-col items-end">

            <!-- Chat Popup Bubble -->
            <transition name="fade">
                <div v-if="showWaPopup"
                    class="mb-4 relative bg-white p-5 rounded-2xl shadow-[0_10px_40px_-10px_rgba(26,60,52,0.3)] border border-[#E5E1D8] w-[220px]">
                    <!-- Tombol Silang (Close) -->
                    <button @click.prevent="showWaPopup = false"
                        class="absolute top-3 right-3 text-[#9A9483] hover:text-red-500 transition-colors bg-white rounded-full p-1 z-10">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5"
                            stroke="currentColor" class="w-4 h-4">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    <!-- Konten Popup -->
                    <h4 class="font-['Cormorant_Garamond'] text-[#1A3C34] font-bold text-xl leading-tight pr-4 mb-1">
                        Butuh Bantuan?
                    </h4>
                    <p class="text-[11px] text-[#6A6658] tracking-wide leading-relaxed">
                        Silakan kontak kami bila ada hal yang ingin ditanyakan.
                    </p>

                    <!-- Segitiga penunjuk ke bawah -->
                    <div
                        class="absolute -bottom-2 right-6 w-4 h-4 bg-white border-b border-r border-[#E5E1D8] transform rotate-45">
                    </div>
                </div>
            </transition>

            <!-- WhatsApp Icon Button -->
            <a href="https://wa.me/6281234567890" target="_blank"
                class="flex items-center justify-center w-[55px] h-[55px] bg-[#1b9d4bd1] text-white rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 group">

                <!-- WhatsApp Icon SVG -->
                <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" viewBox="0 0 16 16">
                    <path
                        d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z" />
                </svg>

                <!-- Tooltip Hover Effect (Sembunyikan kalau popup bubble masih kebuka agar tidak balapan) -->
                <span v-if="!showWaPopup"
                    class="absolute right-[80px] bg-white text-[#1A3C34] text-[11px] uppercase tracking-widest font-bold px-4 py-2 rounded-sm shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap border border-[#E5E1D8]">
                    Hubungi Kami
                </span>
            </a>
        </div>
    </transition>

</template>

<style scoped>
/* Transisi untuk bayangan dinamis */
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}

/* Transisi Gallery (Crossfade Gambar) */
.crossfade-enter-active,
.crossfade-leave-active {
    transition: opacity 0.8s ease-in-out;
}

.crossfade-enter-from,
.crossfade-leave-to {
    opacity: 0;
}

/* Transisi Testimonial Baru (Slide & Fade Text/Card) */
.slide-fade-enter-active {
    transition: all 0.5s ease-out;
}

.slide-fade-leave-active {
    transition: all 0.3s cubic-bezier(1, 0.5, 0.8, 1);
}

.slide-fade-enter-from,
.slide-fade-leave-to {
    transform: translateY(15px);
    opacity: 0;
}

/* Transisi WA Muncul dari Bawah (Efek Bouncy/Kenyal) */
.wa-slide-enter-active,
.wa-slide-leave-active {
    transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.wa-slide-enter-from,
.wa-slide-leave-to {
    opacity: 0;
    transform: translateY(50px) scale(0.8);
}

/* Fallback no-scrollbar */
.no-scrollbar::-webkit-scrollbar {
    display: none;
}

.no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
}
</style>
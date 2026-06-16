<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';

// Mock Data Kendaraan (Nantinya bisa di-fetch dari API / props vue-router)
const car = ref({
    id: 1,
    name: "Avanza Grand Luxury",
    price: 250000,
    area: ["Jogja", "Magelang", "Solo"],
    description: "Avanza Grand Luxury adalah pilihan sempurna untuk perjalanan keluarga atau kelompok kecil yang menginginkan kenyamanan dan kepraktisan. Dengan kapasitas 7 penumpang, mobil ini menawarkan ruang yang cukup untuk semua orang dan barang bawaan. Dilengkapi dengan transmisi matic, Anda dapat menikmati perjalanan yang mulus tanpa repot mengganti gigi. BBM bensin memberikan performa yang baik dan efisiensi bahan bakar yang optimal. Selain itu, layanan sewa sudah termasuk supir berpengalaman yang akan memastikan perjalanan Anda aman dan menyenangkan. Cocok untuk berbagai keperluan seperti wisata, acara keluarga, atau perjalanan bisnis di wilayah Jogja, Magelang, dan Solo.",
    features: [
        { icon: 'seat', label: '7 Kursi Penumpang' },
        { icon: 'transmission', label: 'Transmisi Matic' },
        { icon: 'fuel', label: 'BBM Bensin' },
        { icon: 'driver', label: 'Termasuk Supir' }
    ],
    // 3 Foto sesuai permintaan
    images: [
        "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1200&auto=format&fit=crop", // Foto Utama (Eksterior)
        "https://images.unsplash.com/photo-1605810731215-081033ceabf6?q=80&w=800&auto=format&fit=crop", // Foto 2 (Interior)
        "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800&auto=format&fit=crop"  // Foto 3 (Detail / Samping)
    ]
});

// State untuk Galeri Slide
const activeImageIndex = ref(0);

const nextImage = () => {
    activeImageIndex.value = (activeImageIndex.value + 1) % car.value.images.length;
};

const prevImage = () => {
    activeImageIndex.value = (activeImageIndex.value - 1 + car.value.images.length) % car.value.images.length;
};

// State untuk Kalkulator Harga
const rentalDays = ref(1);

const incrementDays = () => rentalDays.value++;
const decrementDays = () => {
    if (rentalDays.value > 1) rentalDays.value--;
};

// Computed property untuk menghitung total
const totalPrice = computed(() => {
    return car.value.price * rentalDays.value;
});

// Fungsi Format Rupiah
const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(number);
};

// UI Helpers (Navbar Background Fix)
const isScrolled = ref(false);

const handleScroll = () => {
    isScrolled.value = window.scrollY > 20;
};

onMounted(() => {
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Cek posisi scroll saat halaman pertama kali dirender
});

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
});

// --- TAMBAHAN: State & Fungsi untuk Modal Pemesanan WhatsApp ---
const isModalOpen = ref(false);
const cities = ["Magelang", "Jogja", "Solo", "Surabaya", "Bali"];

// Modifikasi: Default kosong, tambah state alamat dan validasi error
const selectedCity = ref("");
const address = ref("");
const isCityError = ref(false);

const sendWhatsApp = () => {
    // Verifikasi Client: Cegah kirim jika kota kosong
    if (!selectedCity.value) {
        isCityError.value = true;
        return;
    }
    isCityError.value = false;

    const phoneNumber = "6281234567890"; // Silakan ganti dengan nomor WA tujuan

    // Rangkai Pesan
    let message = `Halo, saya ingin memesan unit:\n\nMobil: ${car.value.name}\nKota Penjemputan: ${selectedCity.value}\n`;
    if (address.value) {
        message += `Alamat Lengkap: ${address.value}\n`;
    }
    message += `Durasi: ${rentalDays.value} Hari\nTotal Estimasi: ${formatRupiah(totalPrice.value)}`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    isModalOpen.value = false;
};

</script>

<template>
    <!-- TAMBAHAN: Dibungkus dengan Transisi Vue -->
    <Transition name="modal">
        <!-- TAMBAHAN: Event @click pada background untuk menutup modal -->
        <div v-if="isModalOpen" @click="isModalOpen = false"
            class="fixed inset-0 z-[100] overflow-y-auto bg-black/60 backdrop-blur-sm cursor-pointer">
            <div class="flex min-h-full items-start justify-center p-4 pt-13 pb-24 md:items-center md:pt-4 md:pb-4">

                <!-- Kotak Form Modal (TAMBAHAN: @click.stop agar tidak tertutup saat kotak form diklik & cursor-default agar tidak terkesan bisa diklik) -->
                <div @click.stop
                    class="modal-content cursor-default bg-[#F9F7F2] w-full max-w-sm p-6 relative border border-[#E5E1D8] shadow-2xl">
                    <!-- Tombol Close -->
                    <button @click="isModalOpen = false"
                        class="absolute top-4 right-4 text-[#9A9483] hover:text-[#1A3C34] text-xl font-bold focus:outline-none cursor-pointer">&times;</button>

                    <h3 class="font-['Cormorant_Garamond'] text-2xl font-bold text-[#1A3C34] mb-1">Form Pemesanan</h3>
                    <p
                        class="text-[10px] font-bold uppercase tracking-widest text-[#9A9483] mb-5 pb-4 border-b border-[#E5E1D8]">
                        {{ car.name }}
                    </p>

                    <div class="space-y-4">
                        <!-- Pilihan Daerah -->
                        <div>
                            <label class="text-[10px] font-bold uppercase tracking-widest text-[#9A9483] block mb-2">
                                Kota / Daerah <span class="text-red-500">*</span>
                            </label>
                            <select v-model="selectedCity" @change="isCityError = false"
                                :class="['w-full border bg-white p-3 text-[#1A3C34] text-sm font-bold focus:outline-none cursor-pointer transition-colors', isCityError ? 'border-red-500' : 'border-[#E5E1D8] focus:border-[#1A3C34]']">
                                <option value="" disabled>- Pilih Kota -</option>
                                <option v-for="city in cities" :key="city" :value="city">{{ city }}</option>
                            </select>
                            <!-- Pesan Error -->
                            <span v-if="isCityError" class="text-red-500 text-[10px] mt-1 block">Silakan pilih kota
                                terlebih dahulu.</span>
                        </div>

                        <!-- Textbox Alamat (Opsional) -->
                        <div>
                            <label class="text-[10px] font-bold uppercase tracking-widest text-[#9A9483] block mb-2">
                                Alamat Lengkap (Opsional)
                            </label>
                            <input type="text" v-model="address" placeholder="Contoh: Jl. Merdeka No. 10"
                                class="w-full border border-[#E5E1D8] bg-white p-3 text-[#1A3C34] text-sm focus:outline-none focus:border-[#1A3C34] transition-colors cursor-text" />
                        </div>

                        <!-- Durasi (Tersinkronisasi) -->
                        <div>
                            <label
                                class="text-[10px] font-bold uppercase tracking-widest text-[#9A9483] block mb-2">Durasi
                                (Hari)</label>
                            <div class="flex items-center border border-[#E5E1D8] bg-white">
                                <button @click="decrementDays"
                                    class="w-12 h-10 flex items-center justify-center text-[#1A3C34] text-xl hover:bg-[#F9F7F2] transition active:scale-95 border-r border-[#E5E1D8] focus:outline-none cursor-pointer">-</button>
                                <input type="text" :value="rentalDays"
                                    class="w-full text-center font-bold text-[#1A3C34] bg-transparent focus:outline-none"
                                    readonly>
                                <button @click="incrementDays"
                                    class="w-12 h-10 flex items-center justify-center text-[#1A3C34] text-xl hover:bg-[#F9F7F2] transition active:scale-95 border-l border-[#E5E1D8] focus:outline-none cursor-pointer">+</button>
                            </div>
                        </div>

                        <!-- Total Estimasi Harga -->
                        <div class="bg-white p-4 border border-[#E5E1D8] text-center mt-2">
                            <span
                                class="text-[10px] font-bold tracking-widest text-[#9A9483] uppercase block mb-1">Total
                                Estimasi</span>
                            <p class="text-2xl font-bold text-[#1A3C34] transition-all">{{ formatRupiah(totalPrice) }}
                            </p>
                        </div>

                        <div class="text-[10px] text-[#9A9483] text-left">*Bila Daerah tidak ada bisa kontak kami untuk
                            lebih lanjut</div>

                        <!-- Tombol Lanjut WA -->
                        <button @click="sendWhatsApp"
                            class="w-full py-3.5 bg-[#1A3C34] text-[#F9F7F2] text-[11px] font-bold tracking-[0.2em] hover:bg-[#254d43] transition-all uppercase active:scale-95 flex items-center justify-center gap-2 mt-2 cursor-pointer">
                            Lanjut ke WhatsApp
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </Transition>

    <!-- Dummy Header Background agar teks Navbar putih dari App.vue tetap terlihat saat di paling atas -->
    <div :class="[
        'fixed top-0 left-0 w-full h-[79px] md:h-[80px] z-40 transition-opacity duration-300',
        isScrolled ? 'opacity-0 pointer-events-none' : 'bg-[#1A3C34] opacity-100'
    ]"></div>

    <!-- Wrapper Utama: Tambahan pb-[200px] pada mobile agar teks bawah tidak tertutup sticky footer -->
    <div class="pt-32 pb-[200px] md:pb-24 px-6 md:px-12 max-w-7xl mx-auto bg-[#F9F7F2] min-h-screen">

        <!-- Breadcrumbs (Navigasi Alur) -->
        <div
            class="mb-8 text-[10px] md:text-xs font-bold uppercase tracking-widest text-[#9A9483] flex flex-wrap items-center gap-x-3 gap-y-2">
            <router-link to="/"
                class="hover:text-[#1A3C34] transition-colors whitespace-nowrap cursor-pointer">Beranda</router-link>
            <span>/</span>
            <router-link to="/car"
                class="hover:text-[#1A3C34] transition-colors whitespace-nowrap cursor-pointer">Katalog
                Mobil</router-link>
            <span>/</span>
            <span class="text-[#1A3C34] whitespace-nowrap">{{ car.name }}</span>
        </div>

        <!-- Header Mobil -->
        <div class="mb-10">
            <h1
                class="font-['Cormorant_Garamond'] text-4xl md:text-5xl font-bold text-[#1A3C34] uppercase tracking-wide mb-3">
                {{ car.name }}
            </h1>
            <p class="text-[#9A9483] font-bold text-[11px] md:text-xs tracking-widest uppercase">
                Cakupan Wilayah: <span class="text-[#1A3C34]">Magelang • Jogja • Solo • Surabaya • Bali</span>
            </p>
        </div>

        <!-- GALERI GAMBAR SLIDE -->
        <div class="relative w-full h-[350px] md:h-[500px] mb-16 border border-[#E5E1D8] overflow-hidden bg-white">
            <!-- Gambar -->
            <transition-group name="fade" tag="div" class="relative w-full h-full">
                <img v-for="(img, idx) in car.images" :key="img" v-show="activeImageIndex === idx" :src="img"
                    class="absolute inset-0 w-full h-full object-cover" :alt="`Foto ${car.name} ${idx + 1}`" />
            </transition-group>

            <!-- Navigasi Kiri / Kanan (Selalu Muncul, Bentuk < dan > Minimalis) -->
            <button @click="prevImage"
                class="absolute left-4 top-1/2 -translate-y-1/2 flex items-center justify-center text-white/80 hover:text-white text-4xl md:text-5xl font-light drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)] transition-colors focus:outline-none z-10 cursor-pointer">
                &#10094;
            </button>
            <button @click="nextImage"
                class="absolute right-4 top-1/2 -translate-y-1/2 flex items-center justify-center text-white/80 hover:text-white text-4xl md:text-5xl font-light drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)] transition-colors focus:outline-none z-10 cursor-pointer">
                &#10095;
            </button>

            <!-- Indikator Slide -->
            <div class="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
                <button v-for="(_, idx) in car.images" :key="idx" @click="activeImageIndex = idx"
                    class="h-1.5 transition-all duration-300 focus:outline-none shadow-sm cursor-pointer"
                    :class="activeImageIndex === idx ? 'w-8 bg-[#1A3C34]' : 'w-3 bg-white/80'"></button>
            </div>
        </div>

        <!-- Konten Detail & Kalkulator Box -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-12 relative items-start">

            <!-- Kolom Kiri: Informasi Kendaraan -->
            <div class="lg:col-span-2 space-y-12">

                <!-- Fasilitas / Fitur -->
                <section>
                    <h3 class="font-['Cormorant_Garamond'] text-3xl font-bold text-[#1A3C34] mb-6">Fasilitas Unit</h3>
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div v-for="(feat, idx) in car.features" :key="idx"
                            class="border border-[#E5E1D8] p-5 text-center bg-white flex flex-col items-center justify-center gap-3 transition-colors hover:border-[#C5A059]/50 shadow-sm">
                            <span
                                class="text-[10px] font-bold tracking-widest uppercase text-[#1A3C34] leading-relaxed">
                                {{ feat.label }}
                            </span>
                        </div>
                    </div>
                </section>

                <div class="w-full h-[1px] bg-[#E5E1D8]"></div>

                <!-- Kebijakan Sewa -->
                <section>
                    <h3 class="font-['Cormorant_Garamond'] text-3xl font-bold text-[#1A3C34] mb-5">Kebijakan Sewa</h3>
                    <ul class="space-y-3 text-[#6A6658] font-medium text-sm">
                        <li class="flex items-start gap-3">
                            <span class="text-[#C5A059] font-bold mt-0.5">•</span>
                            Tarif di atas sudah termasuk biaya supir (BBM, Parkir, & Tol ditanggung penyewa).
                        </li>
                        <li class="flex items-start gap-3">
                            <span class="text-[#C5A059] font-bold mt-0.5">•</span>
                            Durasi pemakaian per hari adalah 12 jam atau maksimal hingga pukul 23:59 WIB.
                        </li>
                        <li class="flex items-start gap-3">
                            <span class="text-[#C5A059] font-bold mt-0.5">•</span>
                            Overtime dikenakan biaya 10% dari harga sewa per jam.
                        </li>
                    </ul>
                </section>
            </div>

            <!-- Kolom Kanan: Kalkulator Harga & Tombol Pesan -->
            <div class="relative w-full">
                <!-- 
                  Di desktop: Sticky normal di samping.
                  Di mobile: Fixed di bawah layar.
                -->
                <div
                    class="fixed bottom-0 left-0 w-full z-50 bg-white border-t border-[#E5E1D8] p-5 shadow-[0_-5px_15px_-3px_rgba(0,0,0,0.1)] 
                            md:sticky md:top-28 md:border md:shadow-xl md:p-8 md:block md:w-auto md:z-auto md:rounded-none">

                    <!-- Harga Dasar (Disembunyikan atau dikecilkan di Mobile) -->
                    <div class="hidden md:block border-b border-[#E5E1D8] pb-6 mb-6">
                        <p class="text-[10px] font-bold tracking-[0.2em] text-[#9A9483] uppercase mb-2">Tarif Sewa</p>
                        <p class="text-3xl font-bold text-[#1A3C34] font-['Montserrat']">
                            {{ formatRupiah(car.price) }}
                            <span class="text-[10px] text-[#9A9483] font-bold tracking-widest uppercase ml-1">/
                                Hari</span>
                        </p>
                    </div>

                    <!-- Kalkulator Durasi & Hasil -->
                    <div class="flex flex-col md:space-y-6 mb-4 md:mb-8">

                        <!-- Layout Flex pada Mobile agar kompak -->
                        <div class="flex justify-between items-center md:flex-col md:items-start md:space-y-0">
                            <!-- Input Durasi -->
                            <div class="w-[130px] md:w-full">
                                <label
                                    class="text-[10px] md:text-[11px] font-bold uppercase tracking-widest text-[#9A9483] block mb-2 md:mb-3">
                                    Durasi (Hari)
                                </label>
                                <div class="flex items-center border border-[#E5E1D8]">
                                    <button @click="decrementDays"
                                        class="w-10 h-10 md:w-14 md:h-12 flex items-center justify-center text-[#1A3C34] text-xl hover:bg-[#F9F7F2] transition active:scale-95 border-r border-[#E5E1D8] focus:outline-none cursor-pointer">-</button>
                                    <input type="text" :value="rentalDays"
                                        class="w-full text-center font-bold text-[#1A3C34] bg-transparent focus:outline-none"
                                        readonly>
                                    <button @click="incrementDays"
                                        class="w-10 h-10 md:w-14 md:h-12 flex items-center justify-center text-[#1A3C34] text-xl hover:bg-[#F9F7F2] transition active:scale-95 border-l border-[#E5E1D8] focus:outline-none cursor-pointer">+</button>
                                </div>
                            </div>

                            <!-- Total Estimasi Khusus Mobile -->
                            <div class="md:hidden text-right">
                                <span
                                    class="text-[9px] font-bold tracking-widest text-[#9A9483] uppercase block mb-1">Total
                                    Estimasi</span>
                                <p class="text-xl font-bold text-[#1A3C34]">{{ formatRupiah(totalPrice) }}</p>
                            </div>
                        </div>

                        <!-- Hasil Kalkulasi Khusus Desktop -->
                        <div class="hidden md:block bg-[#F9F7F2] p-5 border border-[#E5E1D8]/50">
                            <div class="flex justify-between items-center mb-2">
                                <span class="text-[11px] font-bold text-[#9A9483] tracking-widest uppercase">Total
                                    Estimasi</span>
                            </div>
                            <p class="text-2xl font-bold text-[#1A3C34] text-right">
                                {{ formatRupiah(totalPrice) }}
                            </p>
                        </div>
                    </div>

                    <!-- TAMBAHAN: Tombol Pesan memicu Modal (@click="isModalOpen = true") -->
                    <button @click="isModalOpen = true"
                        class="w-full py-3.5 md:py-4 bg-[#1A3C34] text-[#F9F7F2] text-[11px] md:text-xs font-bold tracking-[0.2em] hover:bg-[#254d43] transition-all uppercase active:scale-95 flex items-center justify-center gap-3 cursor-pointer">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor"
                            viewBox="0 0 16 16">
                            <path
                                d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232" />
                        </svg>
                        Pesan Sekarang
                    </button>

                </div>
            </div>

        </div>
    </div>
</template>

<style scoped>
/* CSS Animasi Crossfade untuk Galeri Slide */
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}

/* --- TAMBAHAN: Transisi Modal (Fade & Slide) --- */
.modal-enter-active,
.modal-leave-active {
    transition: opacity 0.3s ease;
}

/* Transisi untuk bagian dalam modal (Scale & Slide) */
.modal-enter-active .modal-content,
.modal-leave-active .modal-content {
    transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.1) ease-out;
}

.modal-enter-from,
.modal-leave-to {
    opacity: 0;
}

</style>
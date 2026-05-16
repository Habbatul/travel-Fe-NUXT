<script setup>
import { ref, onMounted, onUnmounted } from "vue"

// Data Kendaraan Sesuai Request Terbaru
const cars = ref([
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
    {
        id: 4,
        name: "Alphard Gen 4",
        price: "3.000.000",
        seats: "6 Sheet",
        img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=800"
    },
    {
        id: 5,
        name: "Hi-ace Commuter",
        price: "800.000",
        seats: "14 Sheet",
        img: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=800"
    },
    {
        id: 6,
        name: "Hi-ace Premio",
        price: "1.000.000",
        seats: "14 Sheet",
        img: "https://images.unsplash.com/photo-1596438459194-f275f413d6ff?q=80&w=800"
    },
    {
        id: 7,
        name: "Medium Bus",
        price: "2.000.000",
        seats: "33 Sheet",
        img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=800"
    }
])

// UI State
const searchBarRef = ref(null);
const showFloatingFilter = ref(false);
const isFilterModalOpen = ref(false);
let observer = null;

onMounted(() => {
    observer = new IntersectionObserver((entries) => {
        showFloatingFilter.value = !entries[0].isIntersecting;
    }, {
        threshold: 0,
        rootMargin: "-250px 0px 0px 0px"
    });

    if (searchBarRef.value) observer.observe(searchBarRef.value);
});

onUnmounted(() => {
    if (observer && searchBarRef.value) observer.unobserve(searchBarRef.value);
});
</script>

<template>
    <!-- HERO SECTION -->
    <section class="relative h-[40vh] w-full overflow-hidden flex items-center justify-center bg-[#1A3C34]">
        <div class="absolute inset-0">
            <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2000"
                class="h-full w-full object-cover opacity-40 grayscale-[30%]" alt="Katalog Nafa" />
        </div>
        <div class="relative z-10 text-center text-white">
            <span class="block text-[10px] md:text-xs font-bold uppercase tracking-[0.4em] text-[#C5A059] mb-3">Pilihan
                Armada</span>
            <h1 class="font-['Cormorant_Garamond'] text-4xl md:text-6xl font-bold italic">Katalog Mobil</h1>
        </div>
    </section>

    <!-- ANCHOR UNTUK FLOATING FILTER -->
    <div ref="searchBarRef" class="h-1 w-full bg-transparent"></div>

    <!-- CAR LIST SECTION -->
    <section class="py-20 px-4 md:px-12 bg-[#F9F7F2]">
        <div class="max-w-7xl mx-auto">

            <!-- Grid Kendaraan: 2 Kolom di Mobile, 4 di Desktop -->
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
                <div v-for="car in cars" :key="car.id"
                    class="group flex flex-col h-full bg-white border border-[#E5E1D8] transition-all duration-500 hover:shadow-xl">

                    <!-- Box Gambar -->
                    <div class="relative w-full aspect-[4/3] overflow-hidden bg-[#F2F0E9]">
                        <img :src="car.img" :alt="car.name"
                            class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>

                    <!-- Info Kendaraan -->
                    <div class="p-4 md:p-6 flex flex-col flex-1">
                        <h1
                            class="font-['Cormorant_Garamond'] text-lg md:text-2xl font-bold text-[#1A3C34] uppercase tracking-wide leading-tight mb-1">
                            {{ car.name }}
                        </h1>

                        <span class="text-[9px] md:text-[10px] font-bold text-[#C5A059] tracking-widest uppercase mb-4">
                            {{ car.seats }}
                        </span>

                        <div class="mt-auto space-y-3">
                            <div class="flex justify-between items-center border-b border-[#F2F0E9] pb-2">
                                <span
                                    class="text-[8px] md:text-[9px] font-bold text-[#9A9483] tracking-widest uppercase">Tarif</span>
                                <span class="text-[10px] md:text-sm font-bold text-[#1A3C34]">IDR {{ car.price }}</span>
                            </div>

                            <p class="text-[8px] md:text-[10px] font-medium text-[#6A6658] italic leading-tight">
                                *Sudah include supir, detail lainnya bisa chat admin
                            </p>

                            <NuxtLink :to="`/car/${car.id}`"
                                class="block text-center w-full py-3 md:py-4 border border-[#1A3C34] text-[#1A3C34] text-[9px] md:text-[11px] font-bold tracking-[0.2em] hover:bg-[#1A3C34] hover:text-white transition-all uppercase">
                                Pesan
                            </NuxtLink>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- FOOTER -->
    <footer class="bg-white pt-20 pb-10 px-8 border-t border-[#E5E1D8] text-center">
        <div class="text-2xl font-['Cormorant_Garamond'] font-bold tracking-[0.3em] uppercase text-[#1A3C34] mb-8">
            Nafa Rent Car
        </div>
        <div class="flex justify-center gap-6 mb-8">
            <a v-for="sm in ['Instagram', 'TikTok', 'WhatsApp']" :key="sm" href="#"
                class="text-[10px] font-bold uppercase tracking-widest text-[#9A9483] hover:text-[#1A3C34] transition-colors">
                {{ sm }}
            </a>
        </div>
        <p class="text-[10px] font-medium text-[#9A9483] tracking-[0.2em] uppercase italic">
            © 2026 PT. Nafa Makmur Abadi.
        </p>
    </footer>

    <!-- FLOATING FILTER BUTTON -->
    <transition name="fade-up">
        <button v-if="showFloatingFilter" @click="isFilterModalOpen = true"
            class="fixed bottom-6 right-5 z-40 bg-[#1A3C34] text-white p-4 shadow-2xl flex items-center gap-3 hover:bg-[#254d43] transition-all border border-[#C5A059]/40 rounded-full md:rounded-none">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
                stroke="currentColor" class="w-5 h-5">
                <path stroke-linecap="round" stroke-linejoin="round"
                    d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
            </svg>
            <span class="text-[10px] font-bold tracking-[0.2em] uppercase hidden md:inline">Filter</span>
        </button>
    </transition>

    <!-- MODAL FILTER SIMPLE -->
    <transition name="fade">
        <div v-if="isFilterModalOpen"
            class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-6"
            @click="isFilterModalOpen = false">
            <div class="bg-white w-full max-w-sm p-8 shadow-2xl" @click.stop>
                <div class="flex justify-between items-center mb-8">
                    <h3 class="font-['Cormorant_Garamond'] text-2xl font-bold text-[#1A3C34]">Filter Armada</h3>
                    <button @click="isFilterModalOpen = false" class="text-[#9A9483]">&times;</button>
                </div>
                <div class="space-y-6">
                    <div class="space-y-2">
                        <label class="text-[10px] font-bold uppercase tracking-widest text-[#9A9483]">Kapasitas</label>
                        <select class="w-full border-b border-[#E5E1D8] py-2 text-sm focus:outline-none">
                            <option>Semua Kapasitas</option>
                            <option>Di bawah 10 Sheet</option>
                            <option>10 - 20 Sheet</option>
                            <option>Di atas 20 Sheet</option>
                        </select>
                    </div>
                    <button @click="isFilterModalOpen = false"
                        class="w-full bg-[#1A3C34] text-white py-4 text-[10px] font-bold tracking-widest uppercase transition-colors hover:bg-[#254d43]">
                        Terapkan
                    </button>
                </div>
            </div>
        </div>
    </transition>
</template>

<style scoped>
.fade-up-enter-active,
.fade-up-leave-active {
    transition: all 0.4s ease;
}

.fade-up-enter-from,
.fade-up-leave-to {
    opacity: 0;
    transform: translateY(20px);
}

.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>
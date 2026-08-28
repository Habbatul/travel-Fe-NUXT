<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";

const cars = ref([]);
const loading = ref(true);

const searchBarRef = ref(null);
const showFloatingFilter = ref(false);
let observer = null;

const config = useRuntimeConfig();
const domain = config.public.domain;

const { data: response, pending, error } = await useFetch(`${domain}/home`, {
    headers: {
        accept: "application/json"
    }
});

const pageData = computed(() => response.value?.data || {});

const heroImage2 = computed(() => {
    const image = pageData.value.heroImage2;

    return typeof image === "string" && image.trim()
        ? `${domain}${image.trim()}`
        : "";
});

const fetchCars = async (seatFilter = "") => {
    loading.value = true;

    try {
        const targetUrl = new URL(`${domain}/cars`);

        if (seatFilter) {
            targetUrl.searchParams.append("seat_filter", seatFilter);
        }

        console.log("Mencoba fetch ke URL:", targetUrl.toString());

        const res = await fetch(targetUrl.toString(), {
            headers: {
                accept: "application/json"
            },
            cache: "no-store"
        });

        const result = await res.json();

        console.log("Hasil respon API:", result);

        if (result.data?.data) {
            cars.value = result.data.data;
        } else {
            cars.value = [];
        }
    } catch (err) {
        console.error("Gagal mengambil data mobil:", err);
        cars.value = [];
    } finally {
        loading.value = false;
    }
};

const handleApplyFilter = (filterValue) => {
    console.log("Menerima trigger filter dengan value:", filterValue);
    fetchCars(filterValue);
};

onMounted(() => {
    fetchCars();

    observer = new IntersectionObserver(
        (entries) => {
            showFloatingFilter.value = !entries[0].isIntersecting;
        },
        {
            threshold: 0,
            rootMargin: "-250px 0px 0px 0px"
        }
    );

    if (searchBarRef.value) {
        observer.observe(searchBarRef.value);
    }
});

onUnmounted(() => {
    if (observer) {
        observer.disconnect();
        observer = null;
    }
});


//seo
useSeoMeta({
    title: 'Pilihan Mobil Rental untuk Wisata | NafaRent',

    description:
        'Temukan pilihan mobil rental NafaRent untuk kebutuhan wisata dan perjalanan dengan armada yang nyaman dan siap digunakan.',

    ogTitle: 'Pilihan Mobil Rental untuk Wisata | NafaRent',

    ogDescription:
        'Temukan pilihan mobil rental NafaRent untuk kebutuhan wisata dan perjalanan dengan armada yang nyaman dan siap digunakan.',

    ogType: 'website',

    ogUrl: 'https://nafarent.com/car',

    twitterCard: 'summary_large_image'
});

useHead({
    link: [
        {
            rel: 'canonical',
            href: 'https://nafarent.com/car'
        }
    ]
});

</script>

<template>
    <main>
        <CarIndexHero :hero-img2="heroImage2" />

        <div ref="searchBarRef" class="h-1 w-full bg-transparent"></div>

        <section class="py-20 px-4 md:px-12 bg-[#F9F7F2]">
            <div class="max-w-7xl mx-auto">

                <div v-if="loading" class="flex flex-col items-center justify-center py-32 space-y-4">
                    <div class="w-12 h-12 border-4 border-[#E5E1D8] border-t-[#C5A059] rounded-full animate-spin"></div>
                    <p
                        class="font-['Cormorant_Garamond'] text-xl md:text-2xl font-bold text-[#1A3C34] tracking-wider animate-pulse">
                        Memuat data armada...
                    </p>
                </div>

                <div v-else-if="cars.length > 0" class="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
                    <CarIndexCarCard v-for="car in cars" :key="car.id" :car="car" />
                </div>

                <div v-else
                    class="flex flex-col items-center justify-center py-20 px-6 bg-white border border-[#E5E1D8] shadow-sm text-center">
                    <div
                        class="w-16 h-16 mb-6 rounded-full bg-[#F2F0E9] flex items-center justify-center text-[#C5A059]">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                            stroke="currentColor" class="w-8 h-8">
                            <path stroke-linecap="round" stroke-linejoin="round"
                                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                        </svg>
                    </div>

                    <h3 class="font-['Cormorant_Garamond'] text-2xl md:text-3xl font-bold text-[#1A3C34] mb-3">
                        Armada Tidak Ditemukan
                    </h3>
                    <p class="text-[11px] md:text-sm font-medium text-[#9A9483] mb-8 max-w-md mx-auto leading-relaxed">
                        Maaf, mobil dengan kapasitas yang Anda cari saat ini belum tersedia di garasi kami. Silakan coba
                        filter dengan kapasitas lainnya.
                    </p>

                    <button @click="handleApplyFilter('')"
                        class="py-3 px-8 border border-[#1A3C34] text-[#1A3C34] text-[9px] md:text-[11px] font-bold tracking-[0.2em] hover:bg-[#1A3C34] hover:text-white transition-all uppercase cursor-pointer">
                        Tampilkan Semua Armada
                    </button>
                </div>

            </div>
        </section>

        <CarIndexFilter :showFloatingButton="showFloatingFilter" @apply-filter="handleApplyFilter" />
    </main>
</template>
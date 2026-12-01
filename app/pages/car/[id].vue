<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const carId = route.params.id;

const apiBaseUrl = (useRuntimeConfig().public.domain || '').toString().replace(/\/+$/, '');

const { data, pending, error } = await useAsyncData(`car-detail-${carId}`, async () => {
    const [carRes, policyRes, locRes] = await Promise.all([
        $fetch(`${apiBaseUrl}/cars/id`, { params: { id: carId } }),
        $fetch(`${apiBaseUrl}/policies`),
        $fetch(`${apiBaseUrl}/home/locations`).catch(() => ({ data: [] }))
    ]);
    return { carRes, policyRes, locRes };
});

const car = computed(() => {
    if (!data.value?.carRes?.data) return null;
    const rawData = data.value.carRes.data;

    const features = [
        { label: `${rawData.seats} Kursi Penumpang` }
    ];
    if (rawData.facilities) {
        rawData.facilities.forEach(fac => {
            features.push({ label: fac });
        });
    }

    const images = rawData.images ? rawData.images.map(img => `${apiBaseUrl}${img}`) : [];

    return {
        id: rawData.id,
        name: rawData.name,
        price: rawData.price,
        features: features,
        images: images
    };
});

const policies = computed(() => {
    if (!data.value?.policyRes?.data) return [];
    return data.value.policyRes.data;
});

const locations = computed(() => {
    const raw = data.value?.locRes?.data;
    const valid = Array.isArray(raw) ? raw.map(l => String(l).trim()).filter(Boolean) : [];
    return valid.length ? valid : ['Magelang', 'Jogja', 'Solo', 'Surabaya', 'Bali'];
});

const isScrolled = ref(false);

const handleScroll = () => {
    isScrolled.value = window.scrollY > 20;
};

onMounted(() => {
    window.addEventListener('scroll', handleScroll);
    handleScroll();
});

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
});



//seo
useSeoMeta({
    title: () =>
        car.value
            ? `${car.value.name} untuk Wisata | NafaRent`
            : 'Detail Mobil Rental | NafaRent',

    description: () =>
        car.value
            ? `Sewa ${car.value.name} untuk kebutuhan wisata dan perjalanan bersama NafaRent.`
            : 'Pilihan mobil rental untuk kebutuhan wisata dan perjalanan bersama NafaRent.',

    ogTitle: () =>
        car.value
            ? `${car.value.name} untuk Wisata | NafaRent`
            : 'Detail Mobil Rental | NafaRent',

    ogDescription: () =>
        car.value
            ? `Sewa ${car.value.name} untuk kebutuhan wisata dan perjalanan bersama NafaRent.`
            : 'Pilihan mobil rental untuk kebutuhan wisata dan perjalanan bersama NafaRent.',

    ogType: 'website',

    ogUrl: () =>
        `https://nafarent.com/car/${carId}`,

    ogImage: () =>
        car.value?.images?.[0],

    twitterCard: 'summary_large_image'
});

useHead({
    link: [
        {
            rel: 'canonical',
            href: `https://nafarent.com/car/${carId}`
        }
    ]
});


</script>

<template>
    <div>
        <div v-if="pending" class="min-h-screen flex items-center justify-center bg-[#F9F7F2]">
            <p class="text-[#1A3C34] font-bold">Memuat...</p>
        </div>
        <div v-else-if="error" class="min-h-screen flex items-center justify-center bg-[#F9F7F2]">
            <p class="text-red-500 font-bold">Gagal memuat data</p>
        </div>

        <div v-else-if="car">
           <div :class="['sticky top-0 left-0 w-full z-40 transition-colors duration-300', isScrolled ? 'bg-white/40' : 'bg-[#1A3C34] opacity-100' ]" :style="{ height: 'var(--navbar-height)' }"></div>

            <div class="pt-11 pb-16 md:pb-24 px-6 md:px-12 max-w-7xl mx-auto bg-[#F9F7F2] min-h-screen">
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

                <div class="mb-10">
                    <h1
                        class="font-['Cormorant_Garamond'] text-4xl md:text-5xl font-bold text-[#1A3C34] uppercase tracking-wide mb-3">
                        {{ car.name }}
                    </h1>
                    <p class="text-[#9A9483] font-bold text-[11px] md:text-xs tracking-widest uppercase">
                        Cakupan Wilayah: <span class="text-[#1A3C34]">{{ locations.join(' • ') }}</span>
                    </p>
                </div>

                <CarDetailGallery :images="car.images" :carName="car.name" />

                <div class="grid grid-cols-1 lg:grid-cols-3 gap-5 relative items-start">
                    <div class="lg:col-span-2 space-y-12">
                        <section>
                            <h3 class="font-['Cormorant_Garamond'] text-3xl lg:text-4xl font-semibold text-[#1A3C34] mb-6">Fasilitas
                                Unit</h3>
                            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div v-for="(feat, idx) in car.features" :key="idx"
                                    class="border border-[#E5E1D8] p-4 text-center bg-white flex flex-col items-center justify-center gap-3 transition-colors hover:border-[#C5A059]/50 shadow-sm">
                                    <span
                                        class="text-[10px] font-bold tracking-widest uppercase text-[#1A3C34] leading-relaxed">
                                        {{ feat.label }}
                                    </span>
                                </div>
                            </div>
                        </section>

                        <div class="w-full h-[1px] bg-[#cecac1]"></div>

                        <section>
                            <h3 class="font-['Cormorant_Garamond'] text-3xl lg:text-4xl font-semibold text-[#1A3C34] mb-5">Kebijakan
                                Sewa</h3>

                            <ul v-if="policies.length > 0" class="space-y-3 text-[#6A6658] font-medium text-sm md:mr-5">
                                <li v-for="item in policies" :key="item.id" class="flex items-start gap-3">
                                    <span class="text-[#C5A059] font-bold mt-0.5 shrink-0">•</span>
                                    <div class="leading-relaxed [&_a]:text-[#1A3C34] [&_a]:underline hover:[&_a]:text-[#C5A059] transition-colors"
                                        v-html="item.policy"></div>
                                </li>
                            </ul>

                        </section>
                    </div>

                    <CarDetailSidebar :car="car" :locations="locations" />
                </div>
            </div>
        </div>
    </div>
</template>
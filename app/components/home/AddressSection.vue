<script setup>
import { ref, computed, watch } from 'vue';

const props = defineProps({
    addresses: {
        type: Array,
        default: () => []
    },
    isError: Boolean
});

const activeIndex = ref(0);

watch(
    () => props.addresses,
    (list) => {
        if (!list || list.length === 0) {
            activeIndex.value = 0;
            return;
        }
        const firstWithEmbed = list.findIndex(item => Boolean(item.embed_link && String(item.embed_link).trim()));
        activeIndex.value = firstWithEmbed >= 0 ? firstWithEmbed : 0;
    },
    { immediate: true }
);

const hasAnyEmbed = computed(() => {
    return props.addresses.some(item => Boolean(item.embed_link && String(item.embed_link).trim()));
});

const activeAddress = computed(() => {
    return props.addresses[activeIndex.value] || props.addresses[0] || null;
});

const formatExternalUrl = (url) => {
    if (!url) return '#';
    const trimmed = String(url).trim();
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return `https://${trimmed}`;
};
</script>

<template>
    <section
        v-if="!isError && addresses.length > 0"
        class="py-24 md:py-28 px-6 md:px-8 bg-white border-b border-[#E5E1D8]/70"
    >
        <div class="mx-auto max-w-6xl">
            <div class="mb-14 text-center max-w-2xl mx-auto">
                <span class="block text-[11px] font-bold uppercase tracking-[0.3em] text-[#C5A059] mb-3">
                    Alamat &amp; Cabang
                </span>
                <h2 class="font-['Cormorant_Garamond'] text-4xl md:text-5xl font-bold text-[#2c5b51] leading-tight">
                    Daftar Lokasi <span class="italic font-normal text-[#C5A059]">Kami</span>
                </h2>
                <div class="w-16 h-[2px] bg-[#C5A059] mx-auto my-6"></div>
                <p class="text-xs md:text-sm text-[#6A6658] leading-relaxed tracking-wide">
                    Pilih area di bawah ini untuk melihat alamat lengkap cabang kami dan rute menuju lokasi.
                </p>
            </div>

            <div v-if="hasAnyEmbed" class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div class="lg:col-span-5 space-y-3">
                    <button
                        v-for="(item, idx) in addresses"
                        :key="item.id || idx"
                        type="button"
                        @click="activeIndex = idx"
                        :class="[
                            'w-full text-left border p-5 transition-all duration-300 relative cursor-pointer',
                            activeIndex === idx
                                ? 'border-[#1A3C34] bg-[#F9F7F2] shadow-md'
                                : 'border-[#E5E1D8] bg-white hover:border-[#C5A059]/70 hover:bg-[#F9F7F2]/50'
                        ]"
                    >
                        <span
                            v-if="activeIndex === idx"
                            class="absolute inset-y-0 left-0 w-[3px] bg-[#C5A059]"
                        ></span>

                        <div class="flex items-start justify-between gap-3">
                            <div class="min-w-0 flex-1">
                                <p class="text-[9px] font-bold uppercase tracking-[0.22em] text-[#9A9483] mb-1">
                                    Lokasi {{ String(idx + 1).padStart(2, '0') }}
                                </p>
                                <h3 class="font-['Cormorant_Garamond'] text-2xl font-bold text-[#1A3C34] leading-snug">
                                    {{ item.area }}
                                </h3>
                                <p v-if="item.full_address" class="mt-1.5 text-xs text-[#6A6658] leading-relaxed">
                                    {{ item.full_address }}
                                </p>
                            </div>

                            <a
                                :href="formatExternalUrl(item.link)"
                                target="_blank"
                                rel="noopener noreferrer"
                                @click.stop
                                title="Buka di Google Maps"
                                class="flex h-9 w-9 shrink-0 items-center justify-center border border-[#E5E1D8] bg-white text-[#1A3C34] transition hover:border-[#1A3C34] hover:bg-[#1A3C34] hover:text-white"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H8M17 7v9" />
                                </svg>
                            </a>
                        </div>
                    </button>
                </div>

                <div v-if="activeAddress" class="lg:col-span-7 border border-[#E5E1D8] bg-[#F9F7F2] overflow-hidden shadow-sm">
                    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#E5E1D8] bg-white px-5 py-4">
                        <div class="min-w-0">
                            <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C5A059]">
                                {{ activeAddress.area }}
                            </p>
                            <p v-if="activeAddress.full_address" class="mt-0.5 text-xs text-[#6A6658] leading-relaxed">
                                {{ activeAddress.full_address }}
                            </p>
                        </div>
                        <a
                            :href="formatExternalUrl(activeAddress.link)"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="inline-flex shrink-0 items-center justify-center gap-2 border border-[#1A3C34] bg-[#1A3C34] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white transition hover:bg-[#254d43]"
                        >
                            Buka Maps
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H8M17 7v9" />
                            </svg>
                        </a>
                    </div>

                    <iframe
                        v-if="activeAddress.embed_link"
                        :key="activeAddress.id || activeAddress.embed_link"
                        :src="activeAddress.embed_link"
                        class="w-full h-[320px] md:h-[400px] border-0 block"
                        loading="lazy"
                        referrerpolicy="no-referrer-when-downgrade"
                        allowfullscreen
                    ></iframe>

                    <div
                        v-else
                        class="flex h-[280px] flex-col items-center justify-center px-6 text-center bg-[#F9F7F2]"
                    >
                        <p class="font-['Cormorant_Garamond'] text-2xl font-bold text-[#1A3C34]">
                            {{ activeAddress.area }}
                        </p>
                        <p v-if="activeAddress.full_address" class="mt-2 max-w-md text-xs text-[#6A6658] leading-relaxed">
                            {{ activeAddress.full_address }}
                        </p>
                        <a
                            :href="formatExternalUrl(activeAddress.link)"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="mt-5 inline-flex items-center gap-2 border border-[#1A3C34] px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#1A3C34] transition hover:bg-[#1A3C34] hover:text-white"
                        >
                            Lihat di Google Maps
                        </a>
                    </div>
                </div>
            </div>

            <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                <a
                    v-for="(item, idx) in addresses"
                    :key="item.id || idx"
                    :href="formatExternalUrl(item.link)"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="group relative flex items-center justify-between gap-4 border border-[#E5E1D8] bg-[#F9F7F2]/60 p-6 transition-all duration-300 hover:border-[#C5A059] hover:bg-white hover:-translate-y-0.5 hover:shadow-lg"
                >
                    <span class="pointer-events-none absolute top-0 left-0 h-[2px] w-0 bg-[#C5A059] transition-all duration-300 group-hover:w-full"></span>

                    <div class="flex items-center gap-4 min-w-0">
                        <div class="flex h-12 w-12 shrink-0 items-center justify-center border border-[#E5E1D8] bg-white text-[#1A3C34] transition-colors duration-300 group-hover:border-[#C5A059]/60 group-hover:bg-[#1A3C34] group-hover:text-[#C5A059]">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>

                        <div class="min-w-0">
                            <p class="text-[9px] font-bold uppercase tracking-[0.22em] text-[#9A9483] mb-1">
                                Lokasi {{ String(idx + 1).padStart(2, '0') }}
                            </p>
                            <h3 class="font-['Cormorant_Garamond'] text-2xl font-bold text-[#1A3C34] truncate leading-snug">
                                {{ item.area }}
                            </h3>
                            <p v-if="item.full_address" class="mt-1 text-xs text-[#6A6658] leading-relaxed line-clamp-2">
                                {{ item.full_address }}
                            </p>
                            <p class="mt-1.5 text-[11px] font-medium text-[#6A6658] group-hover:text-[#1A3C34] transition-colors">
                                Buka di Google Maps
                            </p>
                        </div>
                    </div>

                    <div class="flex h-9 w-9 shrink-0 items-center justify-center border border-[#E5E1D8] bg-white text-[#9A9483] transition-all duration-300 group-hover:border-[#1A3C34] group-hover:bg-[#1A3C34] group-hover:text-white">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H8M17 7v9" />
                        </svg>
                    </div>
                </a>
            </div>
        </div>
    </section>
</template>

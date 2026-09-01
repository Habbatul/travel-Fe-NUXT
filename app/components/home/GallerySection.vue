<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const props = defineProps({
    images: {
        type: Array,
        default: () => []
    },
    isError: Boolean
});

const sectionRef = ref(null);
const currentGalleryIndex = ref(0);
let galleryInterval = null;
const isGalleryAnimating = ref(false);
let sectionObserver = null;
let isSectionVisible = false;

const nextGallery = () => {
    if (!props.images.length || isGalleryAnimating.value) return;

    currentGalleryIndex.value =
        (currentGalleryIndex.value + 1) % props.images.length;
};

const prevGallery = () => {
    if (!props.images.length || isGalleryAnimating.value) return;

    currentGalleryIndex.value =
        (currentGalleryIndex.value - 1 + props.images.length) % props.images.length;
};

const handleNext = () => {
    nextGallery();
    stopGalleryTimer();
    if (isSectionVisible) startGalleryTimer();
};

const handlePrev = () => {
    prevGallery();
    stopGalleryTimer();
    if (isSectionVisible) startGalleryTimer();
};

const startGalleryTimer = () => {
    stopGalleryTimer();

    if (props.images.length > 1 && isSectionVisible && typeof document !== 'undefined' && !document.hidden) {
        galleryInterval = setInterval(nextGallery, 3500);
    }
};

const stopGalleryTimer = () => {
    if (galleryInterval) {
        clearInterval(galleryInterval);
        galleryInterval = null;
    }
};

const changeGallery = (index) => {
    if (
        currentGalleryIndex.value === index ||
        isGalleryAnimating.value
    ) return;

    currentGalleryIndex.value = index;

    stopGalleryTimer();
    if (isSectionVisible) startGalleryTimer();
};

const onGalleryAnimStart = () => {
    isGalleryAnimating.value = true;
};

const onGalleryAnimEnd = () => {
    isGalleryAnimating.value = false;
};

const handleVisibilityChange = () => {
    if (document.hidden) {
        stopGalleryTimer();
    } else if (isSectionVisible) {
        startGalleryTimer();
    }
};

onMounted(() => {
    if (typeof IntersectionObserver !== 'undefined' && sectionRef.value) {
        sectionObserver = new IntersectionObserver((entries) => {
            const entry = entries[0];
            isSectionVisible = !!entry?.isIntersecting;
            if (isSectionVisible) {
                startGalleryTimer();
            } else {
                stopGalleryTimer();
            }
        }, { threshold: 0.1 });

        sectionObserver.observe(sectionRef.value);
    } else {
        isSectionVisible = true;
        startGalleryTimer();
    }

    if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', handleVisibilityChange);
    }
});

onUnmounted(() => {
    stopGalleryTimer();
    sectionObserver?.disconnect();
    if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', handleVisibilityChange);
    }
});
</script>

<template>
    <section ref="sectionRef" class="relative pb-25 pt-24 md:py-30 px-4 sm:px-6 bg-[#fffbf8] overflow-hidden">

        <div
            class="absolute -top-32 left-1/2 -translate-x-1/2 w-[380px] h-[380px] rounded-full bg-[#C5A059]/[0.05] blur-[100px] pointer-events-none">
        </div>

        <div class="relative max-w-6xl mx-auto">

            <div v-if="isError || !images.length"
                class="text-center py-20 text-[#306658] opacity-50 border border-dashed border-[#E5E1D8]">
                Arsip Perjalanan Gagal Dimuat
            </div>

            <div v-else>

                <div class="text-center">

                    <div class="flex items-center justify-center gap-3 mb-4">
                        <span class="w-8 h-px bg-[#C5A059]/60"></span>

                        <span class="text-[11px] tracking-[0.32em] uppercase text-[#C5A059] font-semibold">
                            Perjalanan Kami
                        </span>

                        <span class="w-8 h-px bg-[#C5A059]/60"></span>
                    </div>

                    <h2 class="font-['Cormorant_Garamond'] text-4xl md:text-5xl font-bold text-[#306658] leading-none">
                        Arsip
                        <span class="italic font-normal text-[#457569]">
                            Perjalanan
                        </span>
                    </h2>

                    <div class="mt-5 mb-9 w-12 h-[2px] bg-[#C5A059]/70 mx-auto"></div>
                </div>

                <div class="relative">

                    <div class="absolute -inset-2 md:-inset-3 border border-[#C5A059]/20 pointer-events-none">
                    </div>

                    <div
                        class="relative aspect-[4/3] sm:aspect-[16/10] md:aspect-[2/1] w-full overflow-hidden bg-[#ebe6df] border border-[#E5E1D8] shadow-[0_18px_50px_rgba(48,54,49,0.12)]">

                        <transition name="crossfade" @before-enter="onGalleryAnimStart" @after-enter="onGalleryAnimEnd">
                            <img
                                :key="currentGalleryIndex"
                                :src="images[currentGalleryIndex]"
                                class="absolute inset-0 w-full h-full object-cover scale-[1.015]"
                                alt="Dokumentasi Perjalanan NafaRent"
                                loading="lazy"
                                decoding="async"
                                width="1200"
                                height="600"
                            />
                        </transition>

                        <div
                            class="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/5 pointer-events-none">
                        </div>

                        <div class="absolute inset-3 md:inset-4 border border-white/20 pointer-events-none">
                        </div>

                        <div
                            class="absolute top-5 right-5 md:top-6 md:right-6 z-10 flex items-center gap-2 px-2 py-1.5 bg-black/25 backdrop-blur-md border border-white/15 text-white">

                            <button v-if="images.length > 1" @click="handlePrev" type="button"
                                aria-label="Gambar sebelumnya" :disabled="isGalleryAnimating"
                                class="w-5 h-5 flex items-center justify-center rounded-sm text-white/75 hover:text-[#E5C788] hover:bg-white/10 active:scale-90 transition-all duration-200 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
                                    stroke="currentColor" class="w-3 h-3">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="M15.75 19.5 8.25 12l7.5-7.5" />
                                </svg>
                            </button>

                            <div class="flex items-center gap-1.5 select-none px-0.5">
                                <span class="text-[10px] tracking-[0.15em] font-medium text-[#E5C788]">
                                    {{ String(currentGalleryIndex + 1).padStart(2, '0') }}
                                </span>

                                <span class="w-2.5 h-px bg-white/40"></span>

                                <span class="text-[10px] tracking-[0.15em] font-medium opacity-70">
                                    {{ String(images.length).padStart(2, '0') }}
                                </span>
                            </div>

                            <button v-if="images.length > 1" @click="handleNext" type="button"
                                aria-label="Gambar berikutnya" :disabled="isGalleryAnimating"
                                class="w-5 h-5 flex items-center justify-center rounded-sm text-white/75 hover:text-[#E5C788] hover:bg-white/10 active:scale-90 transition-all duration-200 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
                                    stroke="currentColor" class="w-3 h-3">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                                </svg>
                            </button>
                        </div>

                        <div v-if="images.length > 1"
                            class="absolute bottom-5 md:bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-3 py-2 bg-black/15 backdrop-blur-sm border border-white/10">
                            <button v-for="(_, i) in images" :key="i" @click="changeGallery(i)"
                                :disabled="isGalleryAnimating" :aria-label="`Lihat gambar ${i + 1}`" :class="[
                                    'h-[2px] transition-all duration-500 focus:outline-none',
                                    i === currentGalleryIndex
                                        ? 'w-9 bg-[#E5C788]'
                                        : 'w-4 bg-white/50 hover:bg-white/80',
                                    isGalleryAnimating
                                        ? 'cursor-not-allowed'
                                        : 'cursor-pointer'
                                ]" />
                        </div>
                    </div>

                    <div class="absolute -bottom-2 -left-2 md:-bottom-3 md:-left-3 w-14 md:w-20 h-[2px] bg-[#C5A059]">
                    </div>

                    <div
                        class="absolute -bottom-2 -right-2 md:-bottom-3 md:-right-3 w-2 md:w-3 h-14 md:h-20 bg-[#C5A059]">
                    </div>
                </div>

                <div class="relative mt-7 flex items-center justify-center text-[#306658]/80">

                    <span class="w-1/2 pr-5 text-right text-[11px] uppercase tracking-[0.28em]">
                        Perjalanan Tak Terlupakan
                    </span>

                    <span
                        class="absolute left-1/2 top-1/2 size-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C5A059]">
                    </span>

                    <span class="w-1/2 pl-5 text-left text-[11px] uppercase tracking-[0.28em]">
                        Bersama Nafa Rental
                    </span>

                </div>

            </div>
        </div>
    </section>
</template>

<style scoped>
.crossfade-enter-active,
.crossfade-leave-active {
    transition: opacity 0.9s ease-in-out;
}

.crossfade-enter-from,
.crossfade-leave-to {
    opacity: 0;
}
</style>
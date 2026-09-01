<script setup>
import { ref, watch, nextTick, onMounted, onUnmounted } from 'vue';

const props = defineProps({
    reviews: {
        type: Array,
        default: () => []
    },
    isError: {
        type: Boolean,
        default: false
    }
});

const sectionRef = ref(null);
const currentReviewIndex = ref(0);
const isPaused = ref(false);

const indicatorContainer = ref(null);
const indicatorButtons = ref([]);

let reviewTimer = null;
let sectionObserver = null;
let isSectionVisible = false;

const AUTOPLAY_DELAY = 10000;

const hasReviews = () => props.reviews.length > 0;
const hasMultipleReviews = () => props.reviews.length > 1;

const clearReviewTimer = () => {
    if (reviewTimer !== null) {
        clearTimeout(reviewTimer);
        reviewTimer = null;
    }
};

const scheduleNextReview = () => {
    clearReviewTimer();

    if (!hasMultipleReviews() || isPaused.value || !isSectionVisible) return;
    if (typeof document !== 'undefined' && document.hidden) return;

    reviewTimer = setTimeout(() => {
        nextReview();
    }, AUTOPLAY_DELAY);
};

const pauseReviewTimer = () => {
    clearReviewTimer();
};

const resumeReviewTimer = () => {
    if (!isPaused.value && isSectionVisible) {
        scheduleNextReview();
    }
};

const centerActiveIndicator = async () => {
    await nextTick();

    const container = indicatorContainer.value;
    const button = indicatorButtons.value[currentReviewIndex.value];

    if (!container || !button) return;

    const containerRect = container.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();

    const containerCenter =
        containerRect.left + containerRect.width / 2;

    const buttonCenter =
        buttonRect.left + buttonRect.width / 2;

    const offset = buttonCenter - containerCenter;

    container.scrollLeft += offset;
};

const setReview = (index, { restartTimer = true } = {}) => {
    const total = props.reviews.length;

    if (!total) return;

    const normalizedIndex =
        ((index % total) + total) % total;

    currentReviewIndex.value = normalizedIndex;

    centerActiveIndicator();

    if (restartTimer) {
        scheduleNextReview();
    }
};

const nextReview = () => {
    if (!hasMultipleReviews()) return;

    setReview(currentReviewIndex.value + 1);
};

const prevReview = () => {
    if (!hasMultipleReviews()) return;

    setReview(currentReviewIndex.value - 1);
};

const changeReview = (index) => {
    if (
        !Number.isInteger(index) ||
        index < 0 ||
        index >= props.reviews.length
    ) {
        return;
    }

    setReview(index);
};

const togglePause = () => {
    isPaused.value = !isPaused.value;

    if (isPaused.value) {
        clearReviewTimer();
        return;
    }

    scheduleNextReview();
};

const handleVisibilityChange = () => {
    if (document.hidden) {
        clearReviewTimer();
    } else if (isSectionVisible && !isPaused.value) {
        scheduleNextReview();
    }
};

watch(
    () => props.reviews.length,
    async (newLength) => {
        if (newLength === 0) {
            currentReviewIndex.value = 0;
            clearReviewTimer();
            return;
        }

        if (currentReviewIndex.value >= newLength) {
            currentReviewIndex.value = 0;
        }

        await nextTick();

        centerActiveIndicator();
        if (isSectionVisible) {
            scheduleNextReview();
        }
    }
);

onMounted(async () => {
    if (!hasReviews()) return;

    await nextTick();
    centerActiveIndicator();

    if (typeof IntersectionObserver !== 'undefined' && sectionRef.value) {
        sectionObserver = new IntersectionObserver((entries) => {
            const entry = entries[0];
            isSectionVisible = !!entry?.isIntersecting;
            if (isSectionVisible) {
                scheduleNextReview();
            } else {
                clearReviewTimer();
            }
        }, { threshold: 0.1 });

        sectionObserver.observe(sectionRef.value);
    } else {
        isSectionVisible = true;
        scheduleNextReview();
    }

    if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', handleVisibilityChange);
    }
});

onUnmounted(() => {
    clearReviewTimer();
    sectionObserver?.disconnect();
    if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', handleVisibilityChange);
    }
});
</script>

<template>
    <section ref="sectionRef" class="py-24 md:py-30 bg-[#F2F0E9] px-4 sm:px-6 overflow-hidden">
        <div class="max-w-3xl mx-auto text-center">
            <div v-if="isError || !reviews.length"
                class="text-center py-20 text-[#306658]/50 border border-dashed border-[#E5E1D8]"> Ulasan Gagal Dimuat
            </div> <template v-else> <span
                    class="text-xs uppercase tracking-[0.3em] text-[#1A3C34]/80 font-medium mb-3 block"> Ulasan
                    Pelanggan </span>
                <h2
                    class="font-['Cormorant_Garamond'] text-[2.1rem] md:text-4xl font-bold text-[#306658] italic leading-tight">
                    Cerita Mereka Bersama Nafa </h2>
                <div class="relative mt-10">
                    <div class="absolute -inset-2 border border-[#C5A059]/30 pointer-events-none"></div>
                    <Transition name="slide-fade" mode="out-in">
                        <div :key="currentReviewIndex" @mouseenter="pauseReviewTimer" @mouseleave="resumeReviewTimer"
                            @touchstart="pauseReviewTimer" @touchend="resumeReviewTimer"
                            class="relative bg-white border border-[#E5E1D8] shadow-[0_18px_50px_rgba(48,54,49,0.09)] px-5 py-7 sm:px-8 sm:py-9 md:px-12 md:py-10">
                            <div class="absolute top-4 right-5 text-[9px] tracking-[0.2em] text-[#1A3C34]/35"> {{
                                String(currentReviewIndex + 1).padStart(2, '0') }} / {{
                                    String(reviews.length).padStart(2, '0') }} </div>
                            <div class="flex justify-center gap-1 mb-5"> <span
                                    v-for="n in Number(reviews[currentReviewIndex].rating || 0)" :key="n"
                                    class="text-[#C5A059]"> <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                                        fill="currentColor" class="w-4 h-4 sm:w-5 sm:h-5">
                                        <path fill-rule="evenodd"
                                            d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
                                            clip-rule="evenodd" />
                                    </svg> </span> </div>
                            <div class="relative border border-[#d7caac] bg-[#FAF9F6] text-left rounded-[2px]">
                                <div class="flex items-center justify-between px-4 py-2.5 border-b border-[#d7caac]">
                                    <span class="text-[10px] uppercase tracking-[0.2em] text-[#306658]/70 font-medium">
                                        Customer Review </span> <span class="text-[11px] md:text-[12px] text-[#8A846F]/80 tracking-wide">
                                        Scroll to read </span> </div>
                               <div
                                    class="min-h-[278px] max-h-[278px] md:min-h-[255px] md:max-h-[255px] overflow-y-auto overscroll-contain px-5 py-5 pr-4 text-center shadow-inside review-scroll">
                                    <p
                                        class="font-['Cormorant_Garamond'] text-[1.05rem] sm:text-[1.1rem] md:text-[1.2rem] leading-[1.6] text-[#44423c]">
                                        "{{ reviews[currentReviewIndex].text }}"
                                    </p>
                                </div>
                            </div>
                            <div class="mt-7 mb-2">
                                <div class="w-9 h-px bg-[#C5A059] mx-auto mb-3"></div>
                                <h4 class="text-sm font-bold tracking-[0.2em] text-[#1A3C34] uppercase"> {{
                                    reviews[currentReviewIndex].name }} </h4>
                                <p class="text-xs text-[#9A9483] tracking-[0.18em] mt-1.5 uppercase"> {{
                                    reviews[currentReviewIndex].role }} </p>
                            </div>
                        </div>
                    </Transition>

                    <div v-if="reviews.length > 1" class="mt-7 flex items-center justify-center gap-2">

                        <button type="button" @click="prevReview" aria-label="Ulasan sebelumnya"
                            class="cursor-pointer shrink-0 size-8 flex items-center justify-center border border-[#1A3C34]/15 bg-white/60 text-[#1A3C34]/65 hover:bg-white hover:text-[#1A3C34] transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="1.7" class="size-4">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>

                        <div ref="indicatorContainer"
                            class="min-w-0 max-w-[min(60vw,22rem)] overflow-x-auto overflow-y-hidden px-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                            <div class="flex items-center justify-center gap-2 min-w-max px-1 ">
                                <button v-for="(_, i) in reviews" :key="i" :ref="el => indicatorButtons[i] = el"
                                    type="button" @click="changeReview(i)" :aria-label="`Lihat ulasan ${i + 1}`" :class="[
                                        'shrink-0 rounded-full transition-all duration-300 ease-out cursor-pointer',
                                        i === currentReviewIndex
                                            ? 'w-7 h-1.5 bg-[#1A3C34]'
                                            : 'w-1.5 h-1.5 bg-[#1A3C34]/25 hover:bg-[#1A3C34]/50'
                                    ]"></button>
                            </div>
                        </div>

                        <button type="button" @click="nextReview" aria-label="Ulasan berikutnya"
                            class="cursor-pointer shrink-0 size-8 flex items-center justify-center border border-[#1A3C34]/15 bg-white/60 text-[#1A3C34]/65 hover:bg-white hover:text-[#1A3C34] transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="1.7" class="size-4">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                        </button>

                        <button type="button" @click="togglePause"
                            :aria-label="isPaused ? 'Mulai autoplay' : 'Jeda autoplay'"
                            :title="isPaused ? 'Mulai autoplay' : 'Jeda autoplay'"
                            class="shrink-0 size-8 flex items-center justify-center border border-[#1A3C34]/15 bg-white/60 text-[#1A3C34]/65 hover:bg-white hover:text-[#1A3C34] transition-colors cursor-pointer">
                            <svg v-if="!isPaused" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                                fill="currentColor" class="size-3.5">
                                <path
                                    d="M8.25 5.25a.75.75 0 0 1 .75.75v12a.75.75 0 0 1-1.5 0V6a.75.75 0 0 1 .75-.75Zm7.5 0a.75.75 0 0 1 .75.75v12a.75.75 0 0 1-1.5 0V6a.75.75 0 0 1 .75-.75Z" />
                            </svg>

                            <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
                                class="size-3.5">
                                <path fill-rule="evenodd"
                                    d="M4.5 5.653c0-1.427 1.581-2.315 2.806-1.578l11.54 6.947c1.194.719 1.194 2.448 0 3.167l-11.54 6.947C6.08 21.874 4.5 20.986 4.5 19.559V5.653Z"
                                    clip-rule="evenodd" />
                            </svg>
                        </button>

                    </div>

                    <p v-if="reviews.length > 3" class="mt-4 text-[9.5px] uppercase tracking-[0.2em] text-[#1A3C34]/45">
                        Review dari {{ reviews.length }} Pelanggan Kami </p>
                </div>
            </template>
        </div>
    </section>
</template>
<style
    scoped>

    /* Review transition */
    .slide-fade-enter-active {
        transition: opacity 0.2s ease, transform 0.2s ease;
    }

    .slide-fade-leave-active {
        transition: opacity 0.2s ease, transform 0.2s ease;
    }

    .slide-fade-enter-from {
        opacity: 0;
        transform: translateY(10px);
    }

    .slide-fade-leave-to {
        opacity: 0.2;
        transform: translateY(-6px);
    }

    /* .review-scroll {
        scrollbar-width: thin;
        scrollbar-color: rgba(197, 160, 89, 0.45) transparent;
    } */

    .review-scroll::-webkit-scrollbar {
        width: 2px;
    }

    .review-scroll::-webkit-scrollbar-track {
        background: transparent;
    }

    .review-scroll::-webkit-scrollbar-thumb {
        background: rgba(197, 160, 89, 0.45);
        border-radius: 9999px;
    }

    .review-scroll::-webkit-scrollbar-thumb:hover {
        background: rgba(197, 160, 89, 0.7);
    }
</style>

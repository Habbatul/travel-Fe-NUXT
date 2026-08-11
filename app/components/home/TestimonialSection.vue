<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';

const props = defineProps({
    reviews: {
        type: Array,
        default: () => []
    },
    isError: Boolean
});


const reviewPages = computed(() => {
    const pages = [];
    for (let i = 0; i < props.reviews.length; i += 2) {
        pages.push(props.reviews.slice(i, i + 2));
    }
    return pages;
});

const currentReviewIndex = ref(0);
let reviewInterval = null;

const nextReview = () => {
    if (!reviewPages.value.length) return;
    currentReviewIndex.value = (currentReviewIndex.value + 1) % reviewPages.value.length;
};

const startReviewTimer = () => {
    reviewInterval = setInterval(nextReview, 4000);
};

const stopReviewTimer = () => {
    if (reviewInterval) clearInterval(reviewInterval);
};

const changeReview = (index) => {
    currentReviewIndex.value = index;
    stopReviewTimer();
    startReviewTimer();
};

onMounted(() => {
    startReviewTimer();
});

onUnmounted(() => {
    stopReviewTimer();
});
</script>

<template>
    <section class="py-30 bg-[#F2F0E9] px-6">
        <div class="max-w-6xl mx-auto text-center">
            <div v-if="isError || !reviews.length"
                class="text-center py-20 text-[#306658] opacity-50 border border-dashed border-[#E5E1D8]">Ulasan Gagal
                Dimuat</div>
            <template v-else>
                <span class="text-xs uppercase tracking-[0.3em] text-[#1A3C34]/80 font-medium mb-3 block">
                    Ulasan Pelanggan
                </span>
                <h2
                    class="font-['Cormorant_Garamond'] text-[2.1rem] md:text-4xl font-bold text-[#306658] drop-shadow italic mb-16">
                    Cerita Mereka Bersama Nafa
                </h2>

                <div
                    class="relative min-h-[320px] md:min-h-[280px] w-full overflow-hidden flex items-center justify-center">
                    <transition name="slide-fade" mode="out-in">
                        <div v-if="reviewPages.length" :key="currentReviewIndex"
                            class="w-full grid grid-cols-1 md:grid-cols-2 gap-6">

                            <div v-for="review in reviewPages[currentReviewIndex]" :key="review.id"
                                class="bg-white p-8 md:p-12 border border-[#E5E1D8] shadow-xl w-full relative flex flex-col h-full justify-between">

                                <div>
                                    <div class="flex justify-center mb-6 gap-1">
                                        <span v-for="n in review.rating" :key="n" class="text-[#C5A059] text-xl">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                                                fill="currentColor" class="w-6 h-6">
                                                <path fill-rule="evenodd"
                                                    d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
                                                    clip-rule="evenodd" />
                                            </svg>
                                        </span>
                                    </div>

                                    <p
                                        class="text-lg md:text-xl italic font-['Cormorant_Garamond'] text-[#6A6658] leading-relaxed mb-8">
                                        "{{ review.text }}"
                                    </p>
                                </div>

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

                <div class="flex justify-center gap-3 mt-10">
                    <button v-for="(_, i) in reviewPages" :key="i" @click="changeReview(i)" :class="[
                        'w-2 h-2 rounded-full transition-all duration-300',
                        i === currentReviewIndex ? 'bg-[#1A3C34] w-6' : 'bg-[#1A3C34]/30 hover:bg-[#1A3C34]/50'
                    ]"></button>
                </div>
            </template>
        </div>
    </section>
</template>

<style scoped>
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
</style>
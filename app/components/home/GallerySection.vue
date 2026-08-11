<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const props = defineProps({
    images: {
        type: Array,
        default: () => []
    },
    isError: Boolean
});

const currentGalleryIndex = ref(0);
let galleryInterval = null;
const isGalleryAnimating = ref(false);

const nextGallery = () => {
    if (isGalleryAnimating.value) return;
    currentGalleryIndex.value = (currentGalleryIndex.value + 1) % props.images.length;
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

onMounted(() => {
    startGalleryTimer();
});

onUnmounted(() => {
    stopGalleryTimer();
});
</script>

<template>
    <section class="py-30 px-2 bg-[#fffbf8]">
        <div class="max-w-6xl mx-auto">
            <div v-if="isError || !images.length"
                class="text-center py-20 text-[#306658] opacity-50 border border-dashed border-[#E5E1D8]">Arsip
                Perjalanan Gagal Dimuat</div>
            <div v-else class="relative">
                <div class="text-center mb-5">
                    <h2 class="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-bold text-[#306658] drop-shadow">
                        Arsip <span class="italic font-normal text-[#457569]">Perjalanan</span>
                    </h2>
                </div>

                <div class="mb-10 mt-7 w-20 h-[3px] bg-[#306658]/60 mx-auto"></div>

                <div class="absolute bottom-4 left-0 w-full flex z-20 px-8 md:px-30">
                    <button v-for="(_, i) in images" :key="i" @click="changeGallery(i)" :class="[
                        'flex-1 px-1 md:px-1.5 py-3 focus:outline-none transition-opacity',
                        isGalleryAnimating ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
                    ]" :disabled="isGalleryAnimating">
                        <div :class="[
                            'h-[5px] w-full transition-all duration-500',
                            i === currentGalleryIndex ? 'bg-[#306658]' : 'bg-white/80'
                        ]"></div>
                    </button>
                </div>

                <div
                    class="relative aspect-[4/4.5] md:aspect-[3.7/2] w-full overflow-hidden border border-[#E5E1D8] bg-white shadow-lg">
                    <transition name="crossfade" @before-enter="onGalleryAnimStart" @after-enter="onGalleryAnimEnd">
                        <img :key="currentGalleryIndex" :src="images[currentGalleryIndex]"
                            class="p-3 md:p-4 absolute inset-0 w-full h-full object-cover" alt="Gallery Image" />
                    </transition>
                </div>
            </div>

        </div>
    </section>
</template>

<style scoped>
.crossfade-enter-active,
.crossfade-leave-active {
    transition: opacity 0.8s ease-in-out;
}

.crossfade-enter-from,
.crossfade-leave-to {
    opacity: 0;
}
</style>
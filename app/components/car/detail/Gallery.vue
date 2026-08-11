<script setup>
import { ref } from 'vue';

const props = defineProps({
    images: { type: Array, required: true },
    carName: { type: String, required: true }
});

const activeImageIndex = ref(0);

const nextImage = () => {
    if (!props.images?.length) return;
    activeImageIndex.value = (activeImageIndex.value + 1) % props.images.length;
};

const prevImage = () => {
    if (!props.images?.length) return;
    activeImageIndex.value = (activeImageIndex.value - 1 + props.images.length) % props.images.length;
};
</script>

<template>
    <div class="relative w-full h-[350px] md:h-[500px] mb-16 border border-[#E5E1D8] overflow-hidden bg-white">
        <transition-group name="fade" tag="div" class="relative w-full h-full">
            <img v-for="(img, idx) in images" :key="idx" v-show="activeImageIndex === idx" :src="img"
                class="absolute inset-0 w-full h-full object-cover" :alt="`Foto ${carName} ${idx + 1}`" />
        </transition-group>

        <button @click="prevImage"
            class="absolute left-4 top-1/2 -translate-y-1/2 flex items-center justify-center text-white/80 hover:text-white text-4xl md:text-5xl font-light drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)] transition-colors focus:outline-none z-10 cursor-pointer">
            &#10094;
        </button>
        <button @click="nextImage"
            class="absolute right-4 top-1/2 -translate-y-1/2 flex items-center justify-center text-white/80 hover:text-white text-4xl md:text-5xl font-light drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)] transition-colors focus:outline-none z-10 cursor-pointer">
            &#10095;
        </button>

        <div class="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
            <button v-for="(_, idx) in images" :key="idx" @click="activeImageIndex = idx"
                class="h-1.5 transition-all duration-300 focus:outline-none shadow-sm cursor-pointer"
                :class="activeImageIndex === idx ? 'w-8 bg-[#1A3C34]' : 'w-3 bg-white/80'"></button>
        </div>
    </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>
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
    <section class=" relative w-full aspect-[4/3] sm:aspect-[3/2] lg:aspect-[12/5] xl:aspect-[4.5/2] mb-12 md:mb-15 overflow-hidden border border-[#E5E1D8] bg-[#F9F7F2] shadow-[0_12px_40px_rgba(26,60,52,0.06)] "
        aria-label="Galeri foto"> 
        <transition-group name="fade" tag="div" class="relative w-full h-full"> <img
                v-for="(img, idx) in images" v-show="activeImageIndex === idx" :key="idx" :src="img"
                :alt="`Foto ${carName} ${idx + 1}`" class=" absolute inset-0 w-full h-full object-cover select-none "
                loading="lazy" draggable="false" />
        </transition-group>
        <div class=" absolute inset-0 pointer-events-none bg-gradient-to-t from-black/20 via-transparent to-black/10 "></div> 
        <button @click="prevImage" type="button" aria-label="Foto sebelumnya"
            class=" group absolute left-1 sm:left-3 lg:left-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11 flex items-center justify-center border border-white/30 bg-black/20 backdrop-blur-md text-white/90 hover:bg-[#1A3C34]/85 hover:text-white hover:border-[#1A3C34] active:scale-95 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 cursor-pointer ">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                stroke="currentColor"
                class=" w-4 h-4 sm:w-5 sm:h-5 lg:w-5.5 lg:h-5.5 transition-transform duration-300 group-hover:-translate-x-0.5 ">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
            </svg> 
        </button> 
        <button @click="nextImage" type="button" aria-label="Foto berikutnya"
            class=" group absolute right-1 sm:right-3 lg:right-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11 flex items-center justify-center border border-white/30 bg-black/20 backdrop-blur-md text-white/90 hover:bg-[#1A3C34]/85 hover:text-white hover:border-[#1A3C34] active:scale-95 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 cursor-pointer ">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                stroke="currentColor"
                class=" w-4 h-4 sm:w-5 sm:h-5 lg:w-5.5 lg:h-5.5 transition-transform duration-300 group-hover:translate-x-0.5 ">
                <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg> 
        </button>
        <div class=" absolute inset-x-0 bottom-0 z-10 ">
            <div class=" flex items-center justify-between gap-3 px-3 sm:px-5 lg:px-8 pb-3 sm:pb-4 lg:pb-5 ">
                <div
                    class=" shrink-0 px-2.5 py-1.5 sm:px-3 sm:py-1.5 border border-white/20 bg-black/25 backdrop-blur-md text-white text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap ">
                    {{ String(activeImageIndex + 1).padStart(2, '0') }} <span class="mx-1 text-white/50"> / </span> {{
                        String(images.length).padStart(2, '0') }} </div>
                <div
                    class=" flex items-center justify-end gap-1 sm:gap-1.5 lg:gap-2 max-w-[70%] sm:max-w-[75%] overflow-hidden ">
                    <button v-for="(_, idx) in images" :key="idx" @click="activeImageIndex = idx" type="button"
                        :aria-label="`Lihat foto ${idx + 1}`"
                        :aria-current="activeImageIndex === idx ? 'true' : undefined"
                        class=" group flex items-center justify-center h-6 sm:h-7 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 ">
                        <span class=" block h-1 transition-all duration-300 "
                            :class="activeImageIndex === idx ? 'w-6 sm:w-7 lg:w-8 bg-white' : 'w-1.5 sm:w-2 bg-white/45 group-hover:bg-white/80'">
                        </span>
                    </button>
                </div>
            </div>
        </div>
    </section>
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
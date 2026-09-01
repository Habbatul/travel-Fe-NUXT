<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

defineProps({
    cities: {
        type: Array,
        required: true
    }
});

const scrollContainer = ref(null);

let isDown = false;
let startX = 0;
let scrollLeftVal = 0;

const canScrollLeft = ref(false);
const canScrollRight = ref(false);

let targetScroll = null;
let snapTimeout = null;
let isDragging = false;
let resizeObserver = null;
let animationFrameId = null;

const customSmoothScroll = (container, start, end, duration) => {
    if (animationFrameId) cancelAnimationFrame(animationFrameId);

    const startTime = performance.now();
    const change = end - start;
    const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

    const animate = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        container.scrollLeft = start + change * easeOutQuart(progress);

        if (progress < 1) {
            animationFrameId = requestAnimationFrame(animate);
        } else {
            container.scrollLeft = end;
        }
    };

    animationFrameId = requestAnimationFrame(animate);
};

const getMoveAmount = () => {
    if (!scrollContainer.value) return 312;
    const cards = scrollContainer.value.querySelectorAll('.city-card');
    if (cards.length > 1) {
        return cards[1].offsetLeft - cards[0].offsetLeft;
    }
    return (cards[0]?.offsetWidth || 280) + 32;
};

const updateScrollState = () => {
    if (!scrollContainer.value) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainer.value;

    canScrollLeft.value = Math.ceil(scrollLeft) > 2;
    canScrollRight.value = Math.ceil(scrollLeft + clientWidth) < scrollWidth - 2;
};

const scrollOneCard = (direction) => {
    if (!scrollContainer.value) return;
    const container = scrollContainer.value;
    const moveAmount = getMoveAmount();

    if (targetScroll === null) {
        const currentIndex = Math.round(container.scrollLeft / moveAmount);
        targetScroll = currentIndex * moveAmount;
    }

    if (direction === 'right') {
        targetScroll += moveAmount;
    } else {
        targetScroll -= moveAmount;
    }

    const maxScroll = container.scrollWidth - container.clientWidth;
    targetScroll = Math.max(0, Math.min(targetScroll, maxScroll));

    container.style.scrollSnapType = 'none';

    customSmoothScroll(container, container.scrollLeft, targetScroll, 600);

    clearTimeout(snapTimeout);
    snapTimeout = setTimeout(() => {
        container.style.scrollSnapType = 'x mandatory';
        targetScroll = null;
    }, 650);
};

const handleMouseDown = (e) => {
    isDown = true;
    isDragging = false;
    const container = scrollContainer.value;
    startX = e.pageX - container.offsetLeft;
    scrollLeftVal = container.scrollLeft;

    container.style.scrollSnapType = 'none';
    container.classList.add('cursor-grabbing');

    if (animationFrameId) cancelAnimationFrame(animationFrameId);
    targetScroll = null;
    clearTimeout(snapTimeout);
};

const handleMouseMove = (e) => {
    if (!isDown) return;
    isDragging = true;
    e.preventDefault();
    const container = scrollContainer.value;
    const x = e.pageX - container.offsetLeft;
    const walk = (x - startX) * 1.5;

    container.scrollLeft = scrollLeftVal - walk;
};

const endDrag = () => {
    if (!isDown) return;
    isDown = false;
    const container = scrollContainer.value;
    container.classList.remove('cursor-grabbing');

    if (!isDragging) {
        container.style.scrollSnapType = 'x mandatory';
        return;
    }

    const moveAmount = getMoveAmount();
    const nearestIndex = Math.round(container.scrollLeft / moveAmount);
    const calcTarget = nearestIndex * moveAmount;

    const maxScroll = container.scrollWidth - container.clientWidth;
    targetScroll = Math.max(0, Math.min(calcTarget, maxScroll));

    customSmoothScroll(container, container.scrollLeft, targetScroll, 500);

    clearTimeout(snapTimeout);
    snapTimeout = setTimeout(() => {
        container.style.scrollSnapType = 'x mandatory';
        targetScroll = null;
    }, 550);
};

onMounted(() => {
    if (scrollContainer.value) {
        resizeObserver = new ResizeObserver(() => {
            updateScrollState();
        });
        resizeObserver.observe(scrollContainer.value);
    }
    setTimeout(updateScrollState, 100);
});

onUnmounted(() => {
    if (resizeObserver) resizeObserver.disconnect();
});
</script>

<template>
    <section class="py-30 px-6 relative overflow-hidden bg-[#F9F7F2]">
        <div class="max-w-7xl mx-auto mb-5 text-center">
            <span class="text-xs uppercase tracking-[0.3em] text-[#1A3C34]/80 font-medium mb-3 block">
                Pilih Kota Berlibur Anda
            </span>
            <h2
                class="font-['Cormorant_Garamond'] text-[2.1rem] md:text-4xl font-bold text-[#306658] drop-shadow italic">
                Kota yang Mungkin Anda Sedang Kunjungi
            </h2>
        </div>

        <div class="my-8 w-30 h-[3px] bg-[#C5A059]/40 mx-auto"></div>

        <div class="max-w-6xl mx-auto mt-16">
            <div class="h-fit w-full relative">
                <transition name="fade">
                    <div v-if="!canScrollRight"
                        class="pointer-events-none absolute left-0 top-0 z-30 h-full w-10 bg-gradient-to-r from-[#F9F7F2] to-transparent">
                    </div>
                </transition>

                <transition name="fade">
                    <div v-if="canScrollRight"
                        class="pointer-events-none absolute right-0 top-0 z-30 h-full w-10 bg-gradient-to-l from-[#F9F7F2] to-transparent">
                    </div>
                </transition>

                <div ref="scrollContainer"
                    class="relative flex gap-3 md:gap-8 overflow-x-auto no-scrollbar py-8 cursor-grab select-none snap-x snap-mandatory"
                    @mousedown="handleMouseDown" @mouseleave="endDrag" @mouseup="endDrag" @mousemove="handleMouseMove"
                    @scroll="updateScrollState">
                    <div v-for="(city, i) in cities" :key="i"
                        class="city-card min-w-[280px] md:min-w-[280px] aspect-[3/4.2] border-[1.5px] border-[#598579]/30 p-2 overflow-hidden group bg-white shadow-lg transition-all duration-700 hover:border-[#C5A059]/50 snap-start">

                        <div class="relative w-full h-full overflow-hidden pointer-events-none">
                            <img :src="city.img"
                                class="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />

                            <div class="absolute inset-0 bg-black/25 transition-opacity group-hover:opacity-40">
                            </div>

                            <div
                                class="relative z-10 h-full flex flex-col justify-end p-8 text-white font-['Cormorant_Garamond'] text-center">
                                <h1 class="text-3xl font-bold mb-3 tracking-wide">{{ city.name }}</h1>
                                <p class="text-lg italic font-medium opacity-90 leading-tight">
                                    {{ city.desc }}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="mt-6 flex items-center justify-between">
                <div class="flex gap-3">
                    <button @click="scrollOneCard('left')" :disabled="!canScrollLeft" :class="[
                        'w-13 h-13 flex items-center justify-center bg-white shadow-2xl border-2 border-[#E5E1D8] transition-all text-3xl font-light hover:bg-[#1A3C34] hover:text-white active:scale-90',
                        !canScrollLeft ? 'opacity-40 cursor-not-allowed' : 'opacity-100'
                    ]">
                        ‹
                    </button>

                    <button @click="scrollOneCard('right')" :disabled="!canScrollRight" :class="[
                        'w-13 h-13 flex items-center justify-center bg-white shadow-2xl border-2 border-[#E5E1D8] transition-all text-3xl font-light hover:bg-[#1A3C34] hover:text-white active:scale-90',
                        !canScrollRight ? 'opacity-40 cursor-not-allowed' : 'opacity-100'
                    ]">
                        ›
                    </button>
                </div>

                <div
                    class="hidden lg:flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[#1A3C34]/40 italic">
                    <span class="w-12 h-[1px] bg-[#1A3C34]/20"></span>
                    Gunakan Navigasi atau Tahan & Geser
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}

.no-scrollbar::-webkit-scrollbar {
    display: none;
}

.no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
}
</style>
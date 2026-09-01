<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';

const showWaButton = ref(false);
const showWaPopup = ref(true);

const { whatsappUri } = useRentalContacts();
const whatsappHref = computed(() => whatsappUri.value || '#');

let isScrollTicking = false;
const handleGlobalScroll = () => {
    if (!isScrollTicking) {
        window.requestAnimationFrame(() => {
            showWaButton.value = window.scrollY > 300;
            isScrollTicking = false;
        });
        isScrollTicking = true;
    }
};

onMounted(() => {
    window.addEventListener('scroll', handleGlobalScroll, { passive: true });
    handleGlobalScroll();
});

onUnmounted(() => {
    window.removeEventListener('scroll', handleGlobalScroll);
});
</script>

<template>
     <transition name="wa-slide">
        <div v-show="showWaButton" class="fixed bottom-4 right-4 md:right-6 z-50 flex flex-col items-end">

            <transition name="fade">
                <div v-if="showWaPopup"
                    class="mb-4 relative bg-white p-5 rounded-2xl shadow-[0_10px_40px_-10px_rgba(26,60,52,0.3)] border border-[#E5E1D8] w-[220px]">
                    <button @click.prevent="showWaPopup = false"
                        class="absolute top-3 right-3 text-[#9A9483] hover:text-red-500 transition-colors bg-white rounded-full p-1 z-10">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5"
                            stroke="currentColor" class="w-4 h-4">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    <h4 class="font-['Cormorant_Garamond'] text-[#1A3C34] font-bold text-xl leading-tight pr-4 mb-1">
                        Butuh Bantuan?
                    </h4>
                    <p class="text-[11px] text-[#6A6658] tracking-wide leading-relaxed">
                        Silakan kontak kami bila ada hal yang ingin ditanyakan.
                    </p>

                    <div
                        class="absolute -bottom-2 right-6 w-4 h-4 bg-white border-b border-r border-[#E5E1D8] transform rotate-45">
                    </div>
                </div>
            </transition>

            <a :href="whatsappHref" target="_blank" rel="noopener noreferrer"
                class="flex items-center justify-center w-[55px] h-[55px] bg-[#1b9d4bd1] text-white rounded-full shadow-2xl hover:scale-105 transition-transform duration-300 group"
                aria-label="Hubungi kami melalui WhatsApp">

                <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" viewBox="0 0 16 16">
                    <path
                        d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z" />
                </svg>

                <span v-if="!showWaPopup"
                    class="absolute right-[80px] bg-white text-[#1A3C34] text-[11px] uppercase tracking-widest font-bold px-4 py-2 rounded-sm shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap border border-[#E5E1D8]">
                    Hubungi Kami
                </span>
            </a>
        </div>
    </transition>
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

.wa-slide-enter-active,
.wa-slide-leave-active {
    transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.wa-slide-enter-from,
.wa-slide-leave-to {
    opacity: 0;
    transform: translateY(50px) scale(0.8);
}
</style>
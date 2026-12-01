<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
    car: {
        type: Object,
        required: true
    },
    locations: {
        type: Array,
        default: () => []
    }
});

const rentalDays = ref(1);
const isModalOpen = ref(false);

const incrementDays = () => rentalDays.value++;
const decrementDays = () => {
    if (rentalDays.value > 1) rentalDays.value--;
};

const hasNumericPrice = computed(() => isNumericPrice(props.car?.price));

const totalPrice = computed(() => {
    const unitPrice = parseNumericPrice(props.car?.price);
    if (unitPrice !== null) {
        return unitPrice * rentalDays.value;
    }
    return props.car?.price ? String(props.car.price).trim() : '-';
});
</script>

<template>
   <div class="relative w-full h-full pb-0">
       <div class="fixed bottom-0 left-0 w-full z-50 bg-white border-t border-[#E5E1D8] px-5 py-3 shadow-[0_-8px_30px_-12px_rgba(26,60,52,0.28),0_-2px_8px_-4px_rgba(0,0,0,0.08)] md:static md:sticky md:top-[calc(var(--navbar-height)+1.5rem)] md:inset-auto md:bottom-auto md:left-auto md:border md:shadow-xl md:p-8 md:w-full md:z-20 md:rounded-none md:max-h-[calc(100dvh-var(--navbar-height)-3rem)] md:overflow-y-auto sidebar-scroll">

            <div class="hidden md:block border-b border-[#E5E1D8] pb-6 mb-6 md:mt-2">
                <p class="text-[10px] font-bold tracking-[0.2em] text-[#9A9483] uppercase mb-2">Tarif Sewa</p>
                <p class="text-3xl font-bold text-[#1A3C34] font-['Montserrat']">
                    {{ formatRupiahOrText(car.price) }}
                    <span v-if="hasNumericPrice" class="text-[10px] text-[#9A9483] font-bold tracking-widest uppercase ml-1">/ Hari</span>
                </p>
            </div>

            <div class="flex flex-col md:space-y-6 mb-4 md:mb-8">
                <div class="flex justify-between items-center md:flex-col md:items-start md:space-y-0">
                    <div class="w-[130px] md:w-full">
                        <label
                            class="text-[10px] md:text-[11px] font-bold uppercase tracking-widest text-[#9A9483] block mb-2 md:mb-3">
                            Durasi (Hari)
                        </label>
                        <div class="flex items-center border border-[#E5E1D8] bg-white">
                            <button @click="decrementDays"
                                class="w-10 h-8 md:w-14 md:h-12 flex items-center justify-center text-[#1A3C34] text-xl hover:bg-[#F9F7F2] transition active:scale-95 border-r border-[#E5E1D8] focus:outline-none cursor-pointer">-</button>
                            <input type="text" :value="rentalDays"
                                class="w-full text-center font-bold text-[#1A3C34] bg-transparent focus:outline-none"
                                readonly>
                            <button @click="incrementDays"
                                class="w-10 h-8 md:w-14 md:h-12 flex items-center justify-center text-[#1A3C34] text-xl hover:bg-[#F9F7F2] transition active:scale-95 border-l border-[#E5E1D8] focus:outline-none cursor-pointer">+</button>
                        </div>
                    </div>

                    <div class="md:hidden text-right">
                        <span class="text-[9px] font-bold tracking-widest text-[#9A9483] uppercase block mb-1">{{ hasNumericPrice ? 'Total Estimasi' : 'Info Tarif' }}</span>
                        <p class="text-lg md:text-xl font-bold text-[#1A3C34]">{{ formatRupiahOrText(totalPrice) }}</p>
                    </div>
                </div>

                <div class="hidden md:block bg-[#F9F7F2] p-5 border border-[#E5E1D8]/50">
                    <div class="flex justify-between items-center mb-2">
                        <span class="text-[11px] font-bold text-[#9A9483] tracking-widest uppercase">{{ hasNumericPrice ? 'Total Estimasi' : 'Info Tarif' }}</span>
                    </div>
                    <p class="text-2xl font-bold text-[#1A3C34] text-right">
                        {{ formatRupiahOrText(totalPrice) }}
                    </p>
                </div>
            </div>

            <button @click="isModalOpen = true"
                class="w-full py-3.5 md:py-4 bg-[#1A3C34] text-[#F9F7F2] text-[11px] md:text-xs font-bold tracking-[0.2em] hover:bg-[#254d43] transition-all uppercase active:scale-95 flex items-center justify-center gap-3 cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                    <path
                        d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232" />
                </svg>
                Pesan Sekarang
            </button>
        </div>

        <CarDetailModal :isOpen="isModalOpen" @close="isModalOpen = false" :carName="car.name" :rentalDays="rentalDays"
            :totalPrice="totalPrice" :cities="locations" />
    </div>
</template>

<style scoped>
.sidebar-scroll {
    scrollbar-width: thin;
    scrollbar-color: #E5E1D8 transparent;
}
.sidebar-scroll::-webkit-scrollbar {
    width: 4px;
}
.sidebar-scroll::-webkit-scrollbar-track {
    background: transparent;
}
.sidebar-scroll::-webkit-scrollbar-thumb {
    background: #E5E1D8;
    border-radius: 4px;
}
</style>
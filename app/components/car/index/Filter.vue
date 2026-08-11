<script setup>
import { ref } from 'vue';

defineProps({
    showFloatingButton: {
        type: Boolean,
        default: false
    }
});

const emit = defineEmits(['apply-filter']);

const isFilterModalOpen = ref(false);
const selectedSeatFilter = ref('');

const applyFilter = () => {
    emit('apply-filter', selectedSeatFilter.value);
    isFilterModalOpen.value = false;
};
</script>

<template>
    <div>
        <transition name="fade-up">
            <button v-if="showFloatingButton" @click="isFilterModalOpen = true"
                class="fixed bottom-6 right-5 z-40 bg-[#1A3C34] text-white p-4 shadow-2xl flex items-center gap-3 hover:bg-[#254d43] transition-all border border-[#C5A059]/40 rounded-full md:rounded-none">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
                    stroke="currentColor" class="w-5 h-5">
                    <path stroke-linecap="round" stroke-linejoin="round"
                        d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
                </svg>
                <span class="text-[10px] font-bold tracking-[0.2em] uppercase hidden md:inline">Filter</span>
            </button>
        </transition>

        <transition name="fade">
            <div v-if="isFilterModalOpen"
                class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-6"
                @click="isFilterModalOpen = false">
                <div class="bg-white w-full max-w-sm p-8 shadow-2xl" @click.stop>
                    <div class="flex justify-between items-center mb-8">
                        <h3 class="font-['Cormorant_Garamond'] text-2xl font-bold text-[#1A3C34]">Filter Armada</h3>
                        <button @click="isFilterModalOpen = false" class="text-[#9A9483] text-2xl">&times;</button>
                    </div>
                    <div class="space-y-6">
                        <div class="space-y-2">
                            <label
                                class="text-[10px] font-bold uppercase tracking-widest text-[#9A9483]">Kapasitas</label>
                            <select v-model="selectedSeatFilter"
                                class="w-full border-b border-[#E5E1D8] py-2 text-sm focus:outline-none">
                                <option value="">Semua Kapasitas</option>
                                <option value="LT10">Di bawah 10 Sheet</option>
                                <option value="10_20">10 - 20 Sheet</option>
                                <option value="GT20">Di atas 20 Sheet</option>
                            </select>
                        </div>
                        <button @click="applyFilter"
                            class="w-full bg-[#1A3C34] text-white py-4 text-[10px] font-bold tracking-widest uppercase transition-colors hover:bg-[#254d43]">
                            Terapkan
                        </button>
                    </div>
                </div>
            </div>
        </transition>
    </div>
</template>

<style scoped>
.fade-up-enter-active,
.fade-up-leave-active {
    transition: all 0.4s ease;
}

.fade-up-enter-from,
.fade-up-leave-to {
    opacity: 0;
    transform: translateY(20px);
}

.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>
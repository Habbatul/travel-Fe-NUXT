<script setup>
import { computed } from 'vue';

const props = defineProps({
    car: {
        type: Object,
        required: true
    }
});

const formattedPrice = computed(() => {
    return formatIdrNumber(props.car.price);
});

const numericPrice = computed(() => isNumericPrice(props.car.price));

const getImageUrl = computed(() => {
    if (props.car.images && props.car.images.length > 0) {
        return `${useRuntimeConfig().public.domain}${props.car.images[0]}`;
    }
    return 'https://images.unsplash.com/photo-1590362891991-f776e747a588?q=80&w=800';
});
</script>

<template>
    <div
        class="group flex flex-col h-full bg-white border border-[#E5E1D8] transition-all duration-500 hover:shadow-xl">
        <div class="relative w-full aspect-[4/3] overflow-hidden bg-[#F2F0E9]">
            <img :src="getImageUrl" :alt="car.name"
                class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </div>

        <div class="p-4 md:p-6 flex flex-col flex-1">
            <h1
                class="font-['Cormorant_Garamond'] text-lg md:text-2xl font-bold text-[#1A3C34] uppercase tracking-wide leading-tight mb-1">
                {{ car.name }}
            </h1>

            <span class="text-[9px] md:text-[10px] font-bold text-[#C5A059] tracking-widest uppercase mb-4">
                {{ car.seats }} Sheet
            </span>

            <div class="mt-auto space-y-3">
                <div class="flex justify-between items-center border-b border-[#F2F0E9] pb-2">
                    <span
                        class="text-[8px] md:text-[9px] font-bold text-[#9A9483] tracking-widest uppercase">Tarif</span>
                    <span class="text-[10px] md:text-sm font-bold text-[#1A3C34]">{{ numericPrice ? `IDR ${formattedPrice}` : formattedPrice }}</span>
                </div>

                <p class="text-[8px] md:text-[10px] font-medium text-[#6A6658] italic leading-tight">
                    *Sudah include supir, detail lainnya bisa chat admin
                </p>

                <NuxtLink :to="`/car/${car.id}`"
                    class="block text-center w-full py-3 md:py-4 border border-[#1A3C34] text-[#1A3C34] text-[9px] md:text-[11px] font-bold tracking-[0.2em] hover:bg-[#1A3C34] hover:text-white transition-all uppercase">
                    Pesan
                </NuxtLink>
            </div>
        </div>
    </div>
</template>
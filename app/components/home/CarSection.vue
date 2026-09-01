<script setup>
defineProps({
    cars: {
        type: Array,
        default: () => []
    },
    sectionData: {
        type: Object,
        default: () => ({})
    },
    isError: Boolean
});
</script>

<template>
    <section class="pb-32 pt-24 px-8 bg-white">
        <div class="mx-auto max-w-7xl">

            <div v-if="isError || !cars.length"
                class="text-center py-20 text-[#1A3C34] opacity-50 font-bold tracking-widest uppercase text-sm border border-dashed border-[#E5E1D8]">
                Data Kendaraan Gagal Dimuat</div>
            <template v-else>
                <div class="mb-20 text-center max-w-3xl mx-auto">
                    <h2
                        class="font-['Cormorant_Garamond'] text-4xl font-bold md:text-5xl text-[#306658] mb-8">
                        <div class="leading-[1.15]">{{ sectionData?.title1 || 'Sewa Mobil untuk Berwisata' }}</div>
                         <div
                            class="italic font-normal text-[#C5A059] leading-[1.2] mt-1">{{ sectionData?.title2 }}</div>
                    </h2>
                    <div class="w-16 h-[1px] bg-[#C5A059] mx-auto mb-8"></div>
                    <p class="mb-10 text-[#6A6658] leading-relaxed tracking-wide">{{ sectionData?.description }}</p>
                    <div class="w-16 h-[1px] bg-[#C5A059] mx-auto"></div>
                </div>

                <div class="grid grid-cols-1 gap-16 md:grid-cols-3">
                    <div v-for="car in cars.slice(0, 3)" :key="car.id"
                        class="group flex flex-col items-center text-center">

                        <div
                            class="relative w-full aspect-[6/5] mb-8 overflow-hidden border border-[#E5E1D8] p-3 bg-white transition-shadow duration-100 group-hover:shadow-xl">
                            <img
                                :src="car.img"
                                :alt="car.name"
                                loading="lazy"
                                decoding="async"
                                width="600"
                                height="500"
                                class="h-full w-full object-cover transition-transform duration-600 group-hover:scale-110" />
                        </div>
                        <h3
                            class="font-['Cormorant_Garamond'] text-2xl font-bold text-[#1A3C34] mb-2 uppercase tracking-wide">
                            {{ car.name }}
                        </h3>
                        <div class="space-y-1 mb-6">
                            <p class="text-[11px] font-semibold text-[#9A9483] tracking-widest uppercase">Tarif: <span
                                    class="text-[#1A3C34]">IDR {{ car.price }} / Hari</span></p>
                            <p class="text-[11px] font-semibold text-[#9A9483] tracking-widest uppercase">Seats: <span
                                    class="text-[#1A3C34]">{{ car.seats }}</span></p>
                            <p class="text-[10px] font-bold italic text-[#C5A059] mt-2 tracking-[0.2em]">*SUDAH TERMASUK
                                SUPIR</p>
                        </div>
                        <NuxtLink :to="`/car/${car.id}`"
                            class="px-8 py-3 border border-[#1A3C34] text-[#1A3C34] text-xs font-bold tracking-[0.2em] hover:bg-[#1A3C34] hover:text-white transition-all uppercase">
                            Detail Unit
                        </NuxtLink>
                    </div>
                </div>

                <div class="relative w-full h-[190px] md:h-[150px] lg:h-[180px] xl:h-[190px] mt-16 overflow-hidden">

                    <div
                        class="absolute top-0 left-0 w-full grid grid-cols-1 gap-16 md:grid-cols-3 pointer-events-none select-none">
                        <div v-for="(car, index) in (cars.length > 3 ? cars.slice(3, 6) : cars.slice(0, 3))"
                            :key="'dummy-' + car.id"
                            :class="['flex-col items-center text-center', index === 0 ? 'flex' : 'hidden md:flex']">
                            <div
                                class="relative w-full aspect-[6/5] mb-8 overflow-hidden border border-[#E5E1D8] p-3 bg-[#F9F7F2]">
                                <img
                                    :src="car.img"
                                    :alt="car.name || 'Pilihan mobil NafaRent'"
                                    loading="lazy"
                                    decoding="async"
                                    width="600"
                                    height="500"
                                    class="h-full w-full object-cover opacity-80" />
                            </div>
                        </div>
                    </div>

                    <div class="absolute inset-0 z-10 pointer-events-none bg-white/30 backdrop-blur-[6px]" style="
                            -webkit-mask-image: linear-gradient(to bottom, transparent 50%, black 100%); 
                            mask-image: linear-gradient(to bottom, transparent 50%, black 100%);
                        ">
                    </div>

                    <div
                        class="absolute bottom-0 left-0 w-full h-13 bg-gradient-to-t from-white to-transparent z-10 pointer-events-none">
                    </div>
                </div>

                <div class="flex justify-center mt-4 relative z-20">
                    <NuxtLink to="/car"
                        class="px-10 py-4 border-2 border-[#C5A059] text-[#8c6c2f] text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 hover:bg-[#1A3C34] hover:text-white hover:border-[#1A3C34] hover:-translate-y-1 hover:shadow-xl flex items-center gap-3">
                        Lihat Mobil Lainnya
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </NuxtLink>
                </div>
            </template>

        </div>
    </section>
</template>
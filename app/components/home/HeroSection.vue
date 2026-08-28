<script setup>
import { computed } from 'vue'

const props = defineProps({
    data: {
        type: Object,
        default: () => ({})
    },
    heroImg: {
        type: String,
        default: ''
    },
    isError: {
        type: Boolean,
        default: false
    }
})

const heroImage = computed(() => {
    return props.heroImg?.trim() || 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2000'
})
// console.log('HeroSection.vue - heroImage:', props.heroImg, 'computed heroImage:', heroImage.value)
</script>

<template>
    <section
        class="relative min-h-[87vh] w-full overflow-hidden flex items-center justify-center pb-20 pt-30 sm:pt-20 lg:pt-25">
        <div class="absolute inset-0 scale-105">
           <img :src="heroImage" class="h-full w-full object-cover grayscale-[15%] brightness-[0.65]" alt="Mobil Mewah di Jalan" />
        </div>
        <div class="absolute inset-0 bg-gradient-to-b from-black/30 via-[#1A3C34]/60 to-[#1A3C34]/80"></div>
        <div
            class="absolute -top-20 md:-top-40 left-1/2 h-[300px] w-[300px] md:h-[500px] md:w-[500px] -translate-x-1/2 rounded-full bg-[#C5A059]/20 blur-[80px] md:blur-[120px]">
        </div>

        <div class="relative z-10 w-full text-center px-6 md:px-12">

            <div v-if="isError || !data?.title1"
                class="py-10 text-[#C5A059] font-['Cormorant_Garamond'] text-2xl animate-pulse">Gagal memuat data
                Hero...</div>
            <template v-else>
                <h1
                    class="font-['Cormorant_Garamond'] text-5xl md:text-7xl font-semibold italic leading-tight text-white">
                    {{ data.title1 }}<br />
                    <span class="text-[#C5A059]">{{ data.title2 }}</span>
                </h1>

                <div
                    class="mt-5 md:mt-6 inline-grid grid-cols-[auto_1px_1fr] items-center gap-3 border border-[#C5A059]/50 bg-white/5 px-4 py-2 backdrop-blur-md mx-1">
                    <span class="text-[10px] font-bold tracking-[0.2em] uppercase text-[#C5A059] whitespace-nowrap">
                        Tersedia di
                    </span>
                    <span class="w-px h-4 bg-white/20"></span>
                    <span
                        class="text-[10px] md:text-[10.5px] tracking-[0.08em] md:tracking-[0.15em] uppercase text-white">
                        Magelang • Jogja • Solo • Surabaya • Bali
                    </span>
                </div>

                <p class="mt-6 md:mt-7 max-w-xl mx-auto text-sm md:text-base text-white/70 leading-relaxed px-2">
                    {{ data.description }}
                </p>

                <div
                    class="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4.5 sm:gap-4 w-full max-w-md mx-auto">
                    <NuxtLink to="/car"
                        class="w-full max-w-70 sm:w-auto rounded-full bg-[#C5A059] px-8 py-3.5 text-sm font-semibold text-black hover:scale-105 transition">
                        Lihat Mobil
                    </NuxtLink>
                    <a :href="`https://wa.me/${useRuntimeConfig().public.phoneNumber}?text=Halo%20Nafa%20Rental,%20saya%20ingin%20memesan%20mobil.`"
                        class="w-full max-w-70 sm:w-auto rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-sm text-white backdrop-blur-md hover:bg-white/10 transition">
                        Hubungi Kami
                    </a>
                </div>
            </template>
        </div>
    </section>
</template>
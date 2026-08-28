<script setup>
const props = defineProps({
    heroImg2: {
        type: String,
        default: ''
    }
})

const heroImage2 = computed(() => {
    return props.heroImg2?.trim() || 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2000'
})

</script>

<template>
    <section class="relative h-[40vh] w-full overflow-hidden flex items-center justify-center bg-[#1A3C34]">
        <div class="absolute inset-0">
            <img :src="heroImage2" class="h-full w-full object-cover opacity-40 grayscale-[30%]" alt="Katalog Nafa" />
        </div>
        <div class="relative z-10 text-center text-white">
            <span class="block text-[10px] md:text-xs font-bold uppercase tracking-[0.4em] text-[#C5A059] mb-3">
                Pilihan Armada
            </span>
            <h1 class="font-['Cormorant_Garamond'] text-4xl md:text-6xl font-bold italic">Katalog Mobil</h1>
        </div>
    </section>
</template>
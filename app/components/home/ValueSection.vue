<script setup>
defineProps({
    quotes: {
        type: Array,
        default: () => []
    },
    headerQuotes: {
        type: String,
        default: ''
    },
    isError: Boolean
});
</script>

<template>
    <section class="py-30 bg-[#1A3C34] text-[#F9F7F2]">
        <div class="mx-auto max-w-7xl px-8">
            <div v-if="isError || !quotes.length"
                class="text-center py-20 opacity-50 border border-dashed border-white/20">Data Nilai Perusahaan Gagal
                Dimuat</div>
            <template v-else>
                <div v-if="headerQuotes" class="flex flex-col md:flex-row items-start justify-start mb-16 gap-8">
                    <div class="max-w-xl text-left mb-3">
                        <span class="text-xs font-bold tracking-[0.4em] text-[#C5A059] uppercase block mb-4">Nilai
                            Kami</span>
                        <div
                            class="header-quotes-html text-4xl md:text-5xl font-['Cormorant_Garamond'] leading-tight text-[#F9F7F2] "
                            v-html="headerQuotes"
                        ></div>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div v-for="quote in quotes" :key="quote.id"
                        class="p-10 border border-white/10 bg-white/5 relative overflow-hidden group hover:bg-white/10 transition-colors duration-500">
                        <div class="absolute -right-4 -top-4 text-white/5 text-8xl font-serif select-none">“</div>
                        <div class="flex items-center gap-4  mb-4">
                            <div class="w-8 h-[1px] bg-[#C5A059]"></div>
                            <span class="text-[0.75rem] md:text-xs font-bold tracking-[0.2em] text-[#C5A059] uppercase">{{ quote.title
                                }}</span>
                        </div>
                        <p
                            class="text-base md:text-lg md:leading-relaxed text-[#D1D1D1] font-['Cormorant_Garamond'] font-medium">
                            "{{ quote.text }}"</p>
                    </div>
                </div>
            </template>
        </div>
    </section>
</template>

<style scoped>
/* .header-quotes-html :deep(p) {
    margin: 0 0 0.5rem;
}

.header-quotes-html :deep(p:last-child) {
    margin-bottom: 0;
} */

.header-quotes-html :deep(em),
.header-quotes-html :deep(i) {
    color: #C5A059;
}
</style>
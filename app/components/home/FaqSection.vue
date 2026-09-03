<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
    faqs: {
        type: Array,
        default: () => []
    },
    isError: Boolean
});

const activeAccordion = ref(null);

watch(
    () => props.faqs,
    (newFaqs) => {
        if (newFaqs && newFaqs.length > 0 && activeAccordion.value === null) {
            activeAccordion.value = newFaqs[0].id;
        }
    },
    { immediate: true }
);

const toggleAccordion = (id) => {
    activeAccordion.value = activeAccordion.value === id ? null : id;
};
</script>

<template>
    <section class="py-30 px-6 md:px-12 bg-[#fffcf7] border-t border-[#E5E1D8]/50" id="informasi">
        <div class="max-w-4xl mx-auto">
            <div v-if="isError || !faqs.length"
                class="text-center py-20 text-[#306658] opacity-50 border border-dashed border-[#E5E1D8]">Data Informasi
                Gagal Dimuat</div>
            <template v-else>
                <div class="mb-12 text-center">
                    <span class="text-xs uppercase tracking-[0.3em] text-[#1A3C34]/90 font-medium mb-4 block">Tekan
                        Topik yang ingin diketahui</span>
                    <h2
                        class="font-['Cormorant_Garamond'] text-[2.1rem] md:text-[2.9rem] font-bold text-[#1A3C34] leading-tight">
                        Telusuri Informasi yang <br class="hidden md:block"> Sering Ditanyakan
                    </h2>
                    <div class="my-8 w-30 h-[3px] bg-[#C5A059]/60 mx-auto"></div>
                </div>

                <div class="space-y-2">
                    <div v-for="(faq, index) in faqs" :key="faq.id"
                        class="group border-b border-[#b0aea5]/60 transition-colors duration-300 hover:border-[#1A3C34]/50">

                        <button @click="toggleAccordion(faq.id)"
                            :aria-expanded="activeAccordion === faq.id"
                            class="flex w-full items-center justify-between py-8 text-left focus:outline-none group cursor-pointer">
                            <span class="flex items-center gap-6">
                                <span class="text-xs font-medium text-[#1A3C34]/40 font-mono italic">
                                    {{ (index + 1).toString().padStart(2, '0') }}
                                </span>
                                <h3
                                    class="font-['Noto_Serif'] font-[580] pr-5 text-xl md:text-[1.4rem] text-[#306658] transition-all duration-500 group-hover:pl-2">
                                    {{ faq.title }}
                                </h3>
                            </span>

                            <div class="relative w-6 h-6 flex items-center justify-center">
                                <div class="absolute w-full h-[1px] bg-[#1A3C34] transition-transform duration-500"
                                    :class="activeAccordion === faq.id ? 'rotate-180' : ''"></div>
                                <div class="absolute h-full w-[1px] bg-[#1A3C34] transition-transform duration-500"
                                    :class="activeAccordion === faq.id ? 'rotate-90 scale-0' : ''"></div>
                            </div>
                        </button>

                        <transition enter-active-class="transition-all duration-500 ease-in-out"
                            leave-active-class="transition-all duration-300 ease-in-out"
                            enter-from-class="max-h-0 opacity-0" enter-to-class="max-h-[500px] opacity-100"
                            leave-from-class="max-h-[500px] opacity-100" leave-to-class="max-h-0 opacity-0">
                            <div v-if="activeAccordion === faq.id" class="overflow-hidden px-1" lang="id">
                                <div class="pb-10 px-2 text-black/80 leading-relaxed font-medium text-[14px] md:text-[15.7px] mx-auto w-full
                                    [&_p]:mb-2 [&_p:last-child]:mb-0 [&_p]:text-justify [&_p]:hyphens-auto [&_p]:wrap-break-word

                                    [&_ol]:list-decimal [&_ol]:list-outside [&_ol]:ml-4 [&_ol]:space-y-1 [&_ol]:my-3
                                    [&_ol_li::marker]:text-black [&_ol_li::marker]:font-normal

                                    [&_ul]:list-disc [&_ul]:list-outside [&_ul]:ml-4 [&_ul]:space-y-1 [&_ul]:my-3
                                    [&_ul_li::marker]:text-black [&_ul_li::marker]:font-normal

                                    [&_li]:pl-2 [&_li]:leading-relaxed [&_li]:font-normal

                                    [&_strong]:font-bold [&_strong]:text-black
                                    [&_b]:font-bold [&_b]:text-black

                                    [&_a]:text-black [&_a]:underline hover:[&_a]:text-black/50 transition-colors" v-html="faq.description">
                                </div>
                            </div>
                        </transition>
                    </div>
                </div>
            </template>
        </div>
    </section>
</template>
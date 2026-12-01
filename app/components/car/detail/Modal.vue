<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
    isOpen: Boolean,
    carName: String,
    rentalDays: Number,
    totalPrice: [Number, String],
    cities: {
        type: Array,
        default: () => []
    }
});

const emit = defineEmits(['close']);

const cityOptions = computed(() => {
    const valid = (props.cities || []).map(c => String(c).trim()).filter(Boolean);
    return valid.length ? valid : ["Magelang", "Jogja", "Solo", "Surabaya", "Bali"];
});
const selectedCity = ref("");
const address = ref("");
const isCityError = ref(false);

const hasNumericTotal = computed(() => isNumericPrice(props.totalPrice));

const { whatsappUri } = useRentalContacts();

const sendWhatsApp = () => {
    if (!selectedCity.value) {
        isCityError.value = true;
        return;
    }
    isCityError.value = false;

    let message = `Halo, saya ingin memesan unit:\n\nMobil: ${props.carName}\nKota Penjemputan: ${selectedCity.value}\n`;
    if (address.value) {
        message += `Alamat Lengkap: ${address.value}\n`;
    }
    const priceLabel = hasNumericTotal.value ? 'Total Estimasi' : 'Tarif';
    message += `Durasi: ${props.rentalDays} Hari\n${priceLabel}: ${formatRupiahOrText(props.totalPrice)}`;

    if (whatsappUri.value) {
        const delimiter = whatsappUri.value.includes('?') ? '&' : '?';
        const whatsappUrl = `${whatsappUri.value}${delimiter}text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    }
    emit('close');
};
</script>

<template>
    <Transition name="modal">
        <div v-if="isOpen" @click="emit('close')"
            class="fixed inset-0 z-[100] overflow-y-auto bg-black/60 backdrop-blur-sm cursor-pointer">
            <div class="flex min-h-full items-start justify-center p-4 pt-13 pb-24 md:items-center md:pt-4 md:pb-4">

                <div @click.stop
                    class="modal-content cursor-default bg-[#F9F7F2] w-full max-w-sm p-6 relative border border-[#E5E1D8] shadow-2xl">
                    <button @click="emit('close')"
                        class="absolute top-4 right-4 text-[#9A9483] hover:text-[#1A3C34] text-xl font-bold focus:outline-none cursor-pointer">&times;</button>

                    <h3 class="font-['Cormorant_Garamond'] text-2xl font-bold text-[#1A3C34] mb-1">Form Pemesanan</h3>
                    <p
                        class="text-[10px] font-bold uppercase tracking-widest text-[#9A9483] mb-5 pb-4 border-b border-[#E5E1D8]">
                        {{ carName }}
                    </p>

                    <div class="space-y-4">
                        <div>
                            <label class="text-[10px] font-bold uppercase tracking-widest text-[#9A9483] block mb-2">
                                Kota / Daerah <span class="text-red-500">*</span>
                            </label>
                            <select v-model="selectedCity" @change="isCityError = false"
                                :class="['w-full border bg-white p-3 text-[#1A3C34] text-sm font-bold focus:outline-none cursor-pointer transition-colors', isCityError ? 'border-red-500' : 'border-[#E5E1D8] focus:border-[#1A3C34]']">
                                <option value="" disabled>- Pilih Kota -</option>
                                <option v-for="city in cityOptions" :key="city" :value="city">{{ city }}</option>
                            </select>
                            <span v-if="isCityError" class="text-red-500 text-[10px] mt-1 block">Silakan pilih kota
                                terlebih dahulu.</span>
                        </div>

                        <div>
                            <label class="text-[10px] font-bold uppercase tracking-widest text-[#9A9483] block mb-2">
                                Alamat Lengkap (Opsional)
                            </label>
                            <input type="text" v-model="address" placeholder="Contoh: Jl. Merdeka No. 10"
                                class="w-full border border-[#E5E1D8] bg-white p-3 text-[#1A3C34] text-sm focus:outline-none focus:border-[#1A3C34] transition-colors cursor-text" />
                        </div>

                        <div class="bg-white p-4 border border-[#E5E1D8] text-center mt-2">
                            <span
                                class="text-[10px] font-bold tracking-widest text-[#9A9483] uppercase block mb-1">{{ hasNumericTotal ? 'Total Estimasi' : 'Info Tarif' }}</span>
                            <p class="text-2xl font-bold text-[#1A3C34] transition-all">{{ formatRupiahOrText(totalPrice) }}
                            </p>
                        </div>

                        <div class="text-[10px] text-[#9A9483] text-left">*Bila Daerah tidak ada bisa kontak kami untuk
                            lebih lanjut</div>

                        <button @click="sendWhatsApp"
                            class="w-full py-3.5 bg-[#1A3C34] text-[#F9F7F2] text-[11px] font-bold tracking-[0.2em] hover:bg-[#254d43] transition-all uppercase active:scale-95 flex items-center justify-center gap-2 mt-2 cursor-pointer">
                            Lanjut ke WhatsApp
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </Transition>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
    transition: opacity 0.3s ease;
}

.modal-enter-active .modal-content,
.modal-leave-active .modal-content {
    transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.1) ease-out;
}

.modal-enter-from,
.modal-leave-to {
    opacity: 0;
}
</style>
<script setup>
const config = useRuntimeConfig();
const domain = (config.public.domain || '').toString().replace(/\/+$/, '');

const { data: response, pending, error } = await useFetch(`${domain}/home`, {
    key: 'home-data',
    headers: {
        accept: 'application/json'
    }
});

const { data: addressesResponse, error: addressesError } = await useFetch(`${domain}/rental-addresses`, {
    key: 'rental-addresses-data',
    headers: {
        accept: 'application/json'
    }
});

const pageData = computed(() => response.value?.data || {});

const mappedAddresses = computed(() => {
    const raw = addressesResponse.value?.data;
    if (!Array.isArray(raw)) return [];
    return [...raw]
        .sort((a, b) => (Number(a.sort_order) || 0) - (Number(b.sort_order) || 0))
        .map(item => ({
            id: item.id,
            area: item.area,
            full_address: item.full_address || '',
            link: item.link,
            embed_link: item.embed_link || ''
        }));
});

const heroImage = computed(() => {
    const raw = pageData.value?.heroImage1;
    if (typeof raw === 'string' && raw.trim()) {
        return raw.startsWith('http') ? raw : `${domain}${raw}`;
    }
    return 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2000';
});

const mappedCars = computed(() => {
    return (pageData.value?.carDisplay || []).map(car => ({
        id: car.id,
        name: car.name,
        price: car.price,
        seats: `${car.seats} Seat`,
        img: car.images && car.images.length > 0
            ? (car.images[0].startsWith('/') ? `${domain}${car.images[0]}` : car.images[0])
            : 'https://images.unsplash.com/photo-1590362891991-f776e747a588?q=80&w=800'
    }));
});

const mappedQuotes = computed(() => {
    return (pageData.value?.quotes || []).map(q => ({
        id: q.id,
        title: q.title,
        text: q.content
    }));
});

const fallbackGallery = [
    'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1200',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200',
    'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1200'
];

const mappedGallery = computed(() => {
    const archives = pageData.value?.travelArchives || [];
    if (archives.length === 0) return fallbackGallery;
    return archives
        .sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0))
        .map(a => (a.image_url && a.image_url.startsWith('/')) ? `${domain}${a.image_url}` : (a.image_url || fallbackGallery[0]));
});

const mappedFaqs = computed(() => {
    return (pageData.value?.information || [])
        .sort((a, b) => (a.sort || 0) - (b.sort || 0))
        .map(f => ({
            id: f.id,
            title: f.title,
            description: f.content
        }));
});

const mappedReviews = computed(() => {
    return (pageData.value?.customerReviews || []).map(r => ({
        id: r.id,
        rating: r.star,
        text: r.review,
        name: r.customer,
        role: r.job
    }));
});

useSeoMeta({
    title: 'Rental Mobil Magelang, Jogja, Solo, Surabaya & Bali | NafaRent',

    description:
        'NafaRent menyediakan layanan rental mobil untuk wisata dan perjalanan di Magelang, Jogja, Solo, Surabaya, dan Bali dengan pilihan mobil yang nyaman dan proses booking yang mudah.',

    ogTitle: 'Rental Mobil Magelang, Jogja, Solo, Surabaya & Bali | NafaRent',

    ogDescription:
        'Rental mobil untuk wisata dan perjalanan di Magelang, Jogja, Solo, Surabaya, dan Bali bersama NafaRent.',

    ogType: 'website',

    ogUrl: 'https://nafarent.com/',

    twitterCard: 'summary_large_image'
});

useHead({
    link: [
        {
            rel: 'canonical',
            href: 'https://nafarent.com/'
        },
        ...(heroImage.value ? [{
            rel: 'preload',
            as: 'image',
            href: heroImage.value,
            fetchpriority: 'high'
        }] : [])
    ]
});
</script>

<template>
    <main class="bg-[#F9F7F2] overflow-x-hidden min-h-screen">

        <HomeHeroSection :data="pageData.heroSection" :hero-img="heroImage" :locations="pageData.locations" :is-error="!!error" />

        <HomeCarSection :cars="mappedCars" :section-data="pageData.section2" :is-error="!!error" />

        <HomeValueSection :quotes="mappedQuotes" :header-quotes="pageData.headerQuotes" :is-error="!!error" />

        <HomeAddressSection :addresses="mappedAddresses" :is-error="!!addressesError" />

        <HomeGallerySection :images="mappedGallery" :is-error="!!error" />

        <HomeTestimonialSection :reviews="mappedReviews" :is-error="!!error" />

        <HomeFaqSection :faqs="mappedFaqs" :is-error="!!error" />

        <HomeWaFloating />

    </main>
</template>
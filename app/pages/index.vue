<script setup>
const config = useRuntimeConfig()
const { data: response, pending, error } = await useFetch(`${config.public.domain}/home`, {
    headers: {
        accept: 'application/json'
    }
});

const pageData = computed(() => response.value?.data || {});

const heroImage = computed(() => { return pageData.value.heroImage1.trim() ? config.public.domain + pageData.value.heroImage1 : ''})

const mappedCars = computed(() => {
    return (pageData.value.carDisplay || []).map(car => ({
        id: car.id,
        name: car.name,
        price: new Intl.NumberFormat('id-ID').format(car.price),
        seats: `${car.seats} Seat`,
        img: car.images && car.images.length > 0
            ? (car.images[0].startsWith('/') ? `${useRuntimeConfig().public.domain}${car.images[0]}` : car.images[0])
            : 'https://images.unsplash.com/photo-1590362891991-f776e747a588?q=80&w=800'
    }));
});

const mappedQuotes = computed(() => {
    return (pageData.value.quotes || []).map(q => ({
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
    const archives = pageData.value.travelArchives || [];
    if (archives.length === 0) return fallbackGallery;
    return archives
        .sort((a, b) => a.sort_order - b.sort_order)
        .map(a => a.image_url.startsWith('/') ? `${useRuntimeConfig().public.domain}${a.image_url}` : a.image_url);
});

const mappedFaqs = computed(() => {
    return (pageData.value.information || [])
        .sort((a, b) => a.sort - b.sort)
        .map(f => ({
            id: f.id,
            title: f.title,
            description: f.content
        }));
});

const mappedReviews = computed(() => {
    return (pageData.value.customerReviews || []).map(r => ({
        id: r.id,
        rating: r.star,
        text: r.review,
        name: r.customer,
        role: r.job
    }));
});

// const fallbackCities = [
//     { name: 'Magelang', desc: 'Kota Sejuta Bunga dengan banyak tempat wisata menarik', img: 'https://images.unsplash.com/photo-1596438459194-f275f413d6ff?q=80&w=800' },
//     { name: 'Muntilan', desc: 'Gerbang utama menuju kemegahan Candi Borobudur', img: 'https://images.unsplash.com/photo-1626244670050-488825c8989c?q=80&w=800' },
//     { name: 'Yogyakarta', desc: 'Kota Budaya yang selalu merindukan untuk dikunjungi', img: 'https://images.unsplash.com/photo-1584810359583-96fc3448beaa?q=80&w=800' },
//     { name: 'Semarang', desc: 'Harmoni sejarah kolonial dan kuliner pesisir Jawa', img: 'https://images.unsplash.com/photo-1627844007810-7212459e9842?q=80&w=800' },
//     { name: 'Solo', desc: 'Pusat tradisi Jawa yang kental dengan keramahan', img: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?q=80&w=800' },
//     { name: 'Bandung', desc: 'Paris van Java yang sejuk dan penuh tren gaya hidup', img: 'https://images.unsplash.com/photo-1596438459194-f275f413d6ff?q=80&w=800' }
// ];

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
        }
    ]
});

</script>

<template>
    <main class="bg-[#F9F7F2] overflow-x-hidden min-h-screen">

        <HomeHeroSection :data="pageData.heroSection" :heroImg="heroImage" :is-error="!!error" />

        <HomeCarSection :cars="mappedCars" :sectionData="pageData.section2" :is-error="!!error" />


        <HomeValueSection :quotes="mappedQuotes" :is-error="!!error" />

        <HomeGallerySection :images="mappedGallery" :is-error="!!error" />

        <HomeTestimonialSection :reviews="mappedReviews" :is-error="!!error" />

        <HomeFaqSection :faqs="mappedFaqs" :is-error="!!error" />

        <HomeFooterSection />

        <HomeWaFloating />

    </main>
</template>
/**
 * Mock Data Strategy - Campus Event Platform (Full Data Version)
 */
const mockEvents = [
    {
        id: 1,
        title: "Main Stage: The Great Gatsby",
        date: "20 Mei 2026",
        location: "Auditorium Lantai 3",
        image: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&q=80&w=800",
        price_start: 25000,
        status: "active",
        tickets: [
            { type: "VIP", price: 50000, stock: 10 },
            { type: "Reguler", price: 25000, stock: 50 }
        ],
        description: "Sebuah adaptasi teatrikal megah dari novel klasik F. Scott Fitzgerald, membawa Anda kembali ke era Jazz yang berkilauan."
    },
    {
        id: 2,
        title: "AI & Future Careers Seminar",
        date: "25 Mei 2026",
        location: "Auditorium Rektorat",
        image: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&q=80&w=800",
        price_start: 0,
        status: "active",
        tickets: [
            { type: "Free Pass", price: 0, stock: 250 },
            { type: "Cert + Snack", price: 25000, stock: 50 }
        ],
        description: "Mempersiapkan mahasiswa menghadapi era AI dalam dunia kerja profesional bersama para ahli industri."
    },
    {
        id: 3,
        title: "Jazz Music Concert",
        date: "02 Juni 2026",
        location: "Open Air Theater",
        image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=800",
        price_start: 35000,
        status: "active",
        tickets: [
            { type: "Early Bird", price: 35000, stock: 100 },
            { type: "Normal", price: 55000, stock: 400 }
        ],
        description: "Nikmati malam yang syahdu dengan alunan musik Jazz dari komunitas musik terbaik kampus."
    }
];

const mockTenants = [
    {
        id: 1,
        name: "Brew & Stage Coffee",
        category: "Beverage",
        description: "Espresso premium untuk menemani pengalaman menonton Anda.",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=200",
        contact: "08123456789"
    },
    {
        id: 2,
        name: "Gourmet Theater Snacks",
        category: "Food",
        description: "Makanan berat dan snack lezat untuk stamina Anda.",
        image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=200",
        contact: "08987654321"
    },
    {
        id: 3,
        name: "Official Merch Store",
        category: "Merchandise",
        description: "Koleksi kaos, totebag, dan aksesoris eksklusif dari berbagai pertunjukan.",
        image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=200",
        contact: "admin@eventmerch.com"
    }
];

const mockSponsors = [
    { id: 1, name: "Bank Mandiri", tier: "Platinum", logo: "https://logo.clearbit.com/bankmandiri.co.id" },
    { id: 2, name: "Telkomsel", tier: "Gold", logo: "https://logo.clearbit.com/telkomsel.com" },
    { id: 3, name: "Gojek Indonesia", tier: "Partner", logo: "https://logo.clearbit.com/gojek.com" }
];

const mockTransactions = [
    {
        id: "TX-2026-001",
        event_id: 1,
        user: "Galih Hirpana",
        category: "VIP",
        total: 50000,
        status: "success",
        date: "2026-05-01"
    }
];

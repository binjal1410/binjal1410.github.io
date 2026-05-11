/**
 * Simulated Navigation & Dynamic Rendering Router
 */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Handle Navigation Links (data-link)
    document.querySelectorAll('[data-link]').forEach(link => {
        link.onclick = (e) => {
            e.preventDefault();
            const target = link.dataset.link;
            document.body.style.transition = 'opacity 0.2s ease-in-out';
            document.body.style.opacity = '0.5';
            setTimeout(() => { window.location.href = target; }, 200);
        };
    });

    // 2. Page Specific Data Rendering
    const path = window.location.pathname;
    
    if (path.includes('index.html') || path.endsWith('/')) {
        renderEventCards('event-grid', 3);
    } else if (path.includes('events.html')) {
        renderEventCards('event-grid');
    } else if (path.includes('tenants.html')) {
        renderTenants('tenant-grid');
    } else if (path.includes('sponsors.html')) {
        renderSponsors();
    }
});

/**
 * Renders Event Cards
 */
function renderEventCards(containerId, limit = null) {
    const container = document.getElementById(containerId);
    if (!container || typeof mockEvents === 'undefined') return;

    const events = limit ? mockEvents.slice(0, limit) : mockEvents;
    container.innerHTML = events.map(event => `
        <div class="premium-card reveal group rounded-[2.5rem] overflow-hidden bg-white shadow-sm hover:shadow-2xl transition-all duration-500">
            <div class="relative h-64 overflow-hidden">
                <img src="${event.image}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="${event.title}">
                <div class="absolute top-4 left-4 bg-white/90 backdrop-blur-xl px-3 py-1.5 rounded-2xl text-[10px] font-black text-indigo-600 uppercase tracking-widest">
                    ${event.date.split(' ')[0]} ${event.date.split(' ')[1]}
                </div>
            </div>
            <div class="p-8">
                <h3 class="text-xl font-extrabold text-gray-900 group-hover:text-indigo-600 transition-colors mb-2">${event.title}</h3>
                <p class="text-sm text-gray-500 flex items-center gap-2"><i class="fas fa-map-marker-alt text-indigo-400"></i> ${event.location}</p>
                <div class="mt-8 pt-6 border-t border-gray-50 flex items-center justify-between">
                    <div>
                        <span class="block text-[10px] text-gray-400 uppercase font-black tracking-[0.2em] mb-1">Mulai Dari</span>
                        <span class="text-2xl font-black text-gray-900">Rp ${event.price_start.toLocaleString()}</span>
                    </div>
                    <button data-link="event-detail.html?id=${event.id}" class="w-14 h-14 bg-gray-50 text-gray-900 rounded-2xl flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all group/btn">
                        <i class="fas fa-arrow-right group-hover/btn:translate-x-1 transition-transform"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    // Bind data-link listeners for newly created elements
    container.querySelectorAll('[data-link]').forEach(btn => {
        btn.onclick = () => {
            document.body.style.opacity = '0.5';
            setTimeout(() => window.location.href = btn.dataset.link, 200);
        };
    });
}

/**
 * Renders Tenants
 */
function renderTenants(containerId) {
    const container = document.getElementById(containerId);
    if (!container || typeof mockTenants === 'undefined') return;

    container.innerHTML = mockTenants.map((tenant, idx) => `
        <div class="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-6 hover:border-indigo-100 transition-all reveal active" style="animation-delay: ${idx * 0.1}s">
            <div class="w-24 h-24 bg-gray-50 rounded-2xl overflow-hidden border border-gray-100">
                <img src="${tenant.image}" class="w-full h-full object-cover" alt="${tenant.name}">
            </div>
            <div class="flex-grow">
                <span class="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-bold uppercase tracking-wider">${tenant.category}</span>
                <h3 class="text-xl font-bold text-gray-900 mt-2">${tenant.name}</h3>
                <p class="text-sm text-gray-500 mb-4">${tenant.description}</p>
                <a href="https://wa.me/${tenant.contact}" target="_blank" class="text-indigo-600 font-bold text-sm hover:underline"><i class="fab fa-whatsapp mr-1"></i> Hubungi</a>
            </div>
        </div>
    `).join('');
}

/**
 * Renders Sponsors by Tier
 */
function renderSponsors() {
    const platinumContainer = document.getElementById('platinum-sponsors');
    const goldContainer = document.getElementById('gold-sponsors');
    if (typeof mockSponsors === 'undefined') return;

    if (platinumContainer) {
        platinumContainer.innerHTML = mockSponsors.filter(s => s.tier === 'Platinum').map(s => `
            <div class="w-48 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100 duration-500">
                <img src="${s.logo}" class="w-full h-auto" alt="${s.name}">
            </div>
        `).join('');
    }

    if (goldContainer) {
        goldContainer.innerHTML = mockSponsors.filter(s => s.tier !== 'Platinum').map(s => `
            <div class="w-32 grayscale hover:grayscale-0 transition-all opacity-40 hover:opacity-100 duration-500">
                <img src="${s.logo}" class="w-full h-auto" alt="${s.name}">
            </div>
        `).join('');
    }
}

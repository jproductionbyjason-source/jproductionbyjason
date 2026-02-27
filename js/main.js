/* 
  JProduction Portfolio Logic
  Manages dynamic gallery and admin-simulated data
*/

document.addEventListener('DOMContentLoaded', () => {
    initPortfolio();
    initSmoothScroll();
});

// Mock Initial Data
const INITIAL_WORK = [
    {
        id: 1,
        title: "The Royal Union",
        category: "Weddings",
        image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: 2,
        title: "Golden Hour Bride",
        category: "Bridal Shoots",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop"
    },
    {
        id: 3,
        title: "Midnight Elegance",
        category: "Event Highlights",
        image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop"
    },
    {
        id: 4,
        title: "Floral Grandeur",
        category: "Decor & Venue",
        image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2098&auto=format&fit=crop"
    },
    {
        id: 5,
        title: "Portrait of Power",
        category: "Studio Photography",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop"
    },
    {
        id: 6,
        title: "The Groom's Entrance",
        category: "Groom Entry",
        image: "https://images.unsplash.com/photo-1510002789148-b4aa98888034?q=80&w=2070&auto=format&fit=crop"
    }
];

function initPortfolio() {
    const grid = document.getElementById('featuredGrid');
    if (!grid) return;

    // Load from localStorage or use initial
    const storedWork = JSON.parse(localStorage.getItem('jproduction_portfolio')) || INITIAL_WORK;
    
    grid.innerHTML = storedWork.map(item => `
        <div class="portfolio-item">
            <img src="${item.image}" alt="${item.title}">
            <div class="portfolio-overlay">
                <span class="text-gold serif">${item.category}</span>
                <h3 class="text-white">${item.title}</h3>
            </div>
        </div>
    `).join('');
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
}

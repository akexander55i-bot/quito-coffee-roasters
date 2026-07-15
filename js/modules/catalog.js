/**
 * Módulo del Catálogo de Cafés
 * Maneja la visualización, filtros y búsqueda de productos
 * @module catalog
 */

// ============================================
// DATOS DE PRODUCTOS
// ============================================
const products = [
    { 
        id: 1, 
        name: 'Café Esmeralda', 
        origin: 'Ecuador', 
        notes: 'Cítrico, floral, chocolate', 
        price: 12.50 
    },
    { 
        id: 2, 
        name: 'Café Huila', 
        origin: 'Colombia', 
        notes: 'Caramelo, nuez, frutos rojos', 
        price: 10.80 
    },
    { 
        id: 3, 
        name: 'Café Cerrado', 
        origin: 'Brasil', 
        notes: 'Chocolate, castaña, miel', 
        price: 9.90 
    },
    { 
        id: 4, 
        name: 'Café Yirgacheffe', 
        origin: 'Etiopia', 
        notes: 'Jazmín, bergamota, té', 
        price: 14.20 
    },
    { 
        id: 5, 
        name: 'Café Galápagos', 
        origin: 'Ecuador', 
        notes: 'Maracuyá, mango, caramelo', 
        price: 13.75 
    },
    { 
        id: 6, 
        name: 'Café Supremo', 
        origin: 'Colombia', 
        notes: 'Chocolate, almendra, cítrico', 
        price: 11.30 
    },
    { 
        id: 7, 
        name: 'Café Mogiana', 
        origin: 'Brasil', 
        notes: 'Chocolate amargo, avellana', 
        price: 8.50 
    },
    { 
        id: 8, 
        name: 'Café Sidamo', 
        origin: 'Etiopia', 
        notes: 'Frutos rojos, vino, chocolate', 
        price: 13.00 
    }
];

// ============================================
// FUNCIONES DE RENDERIZADO
// ============================================

/**
 * Renderiza el catálogo en el grid
 * @param {Array} productsToShow - Lista de productos a mostrar
 */
export function renderCatalog(productsToShow) {
    const grid = document.getElementById('catalogGrid');
    if (!grid) return;
    
    // Verificar si hay productos
    if (!productsToShow || productsToShow.length === 0) {
        grid.innerHTML = `
            <p style="text-align:center;padding:3rem;color:#999;grid-column:1/-1;">
                🔍 No se encontraron cafés
            </p>
        `;
        return;
    }
    
    // Usar map() para generar las tarjetas
    grid.innerHTML = productsToShow.map(product => `
        <article class="product-card" role="listitem">
            <div class="product-card__image" aria-hidden="true">☕</div>
            <div class="product-card__body">
                <h3 class="product-card__title">${product.name}</h3>
                <p class="product-card__origin">📍 ${product.origin}</p>
                <p class="product-card__notes">${product.notes}</p>
                <div class="product-card__footer">
                    <span class="product-card__price">$${product.price.toFixed(2)}</span>
                    <button 
                        class="product-card__add" 
                        data-id="${product.id}"
                        aria-label="Agregar ${product.name} al carrito"
                    >
                        Agregar
                    </button>
                </div>
            </div>
        </article>
    `).join('');
    
    // Agregar event listeners a los botones "Agregar"
    document.querySelectorAll('.product-card__add').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            // Usar find() para buscar el producto
            const product = products.find(p => p.id === id);
            if (product) {
                // Disparar evento personalizado
                document.dispatchEvent(
                    new CustomEvent('addToCart', { 
                        detail: product 
                    })
                );
            }
        });
    });
}

/**
 * Filtra el catálogo por origen y término de búsqueda
 * @param {string} searchTerm - Término de búsqueda
 * @param {string} filter - Filtro por origen
 */
export function filterCatalog(searchTerm = '', filter = 'todos') {
    let filtered = [...products];
    
    // Filtrar por origen
    if (filter !== 'todos') {
        filtered = filtered.filter(p => 
            p.origin.toLowerCase() === filter.toLowerCase()
        );
    }
    
    // Filtrar por búsqueda (nombre u origen)
    if (searchTerm.trim()) {
        const term = searchTerm.toLowerCase().trim();
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(term) || 
            p.origin.toLowerCase().includes(term)
        );
    }
    
    renderCatalog(filtered);
}

/**
 * Carga el catálogo inicial
 */
export function loadCatalog() {
    renderCatalog(products);
}
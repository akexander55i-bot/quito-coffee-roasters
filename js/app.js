/**
 * Punto de Entrada de la Aplicación
 * Inicializa todos los módulos y configura eventos globales
 * @module app
 */

// Importar todos los módulos
import { loadWeather } from './modules/weather.js';
import { loadQuote } from './modules/quote.js';
import { loadCatalog, filterCatalog } from './modules/catalog.js';
import { initCart } from './modules/cart.js';
import { initContact } from './modules/contact.js';

// ============================================
// INICIALIZACIÓN DE LA APLICACIÓN
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('☕ Quito Coffee Roasters - App iniciada correctamente');
    
    // Cargar datos de APIs
    loadWeather();      // Open-Meteo API
    loadQuote();        // Quotable API
    
    // Inicializar módulos
    loadCatalog();      // Renderizar productos
    initCart();         // Carrito de compras
    initContact();      // Formulario de contacto
    
    // Configurar filtros y búsqueda
    setupFilters();
    
    // Configurar menú móvil
    setupMobileMenu();
});

// ============================================
// CONFIGURACIÓN DE FILTROS
// ============================================

/**
 * Configura los filtros y la búsqueda del catálogo
 */
function setupFilters() {
    const searchInput = document.getElementById('searchInput');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    // Búsqueda en tiempo real
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value;
            const activeFilter = getActiveFilter();
            filterCatalog(searchTerm, activeFilter);
        });
    }
    
    // Botones de filtro
    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            // Actualizar estado activo
            filterButtons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-pressed', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');
            
            // Aplicar filtro
            const filter = btn.dataset.filter;
            const searchTerm = searchInput ? searchInput.value : '';
            filterCatalog(searchTerm, filter);
        });
    });
}

/**
 * Obtiene el filtro activo actual
 * @returns {string} - Filtro activo
 */
function getActiveFilter() {
    const activeBtn = document.querySelector('.filter-btn.active');
    return activeBtn ? activeBtn.dataset.filter : 'todos';
}

// ============================================
// CONFIGURACIÓN DEL MENÚ MÓVIL
// ============================================

/**
 * Configura el menú hamburguesa para móvil
 */
function setupMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const navList = document.getElementById('navList');
    
    if (toggle && navList) {
        toggle.addEventListener('click', () => {
            const isOpen = navList.classList.toggle('open');
            toggle.setAttribute('aria-expanded', isOpen);
            toggle.setAttribute('aria-label', 
                isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
            );
        });
        
        // Cerrar menú al hacer clic en un enlace
        navList.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                navList.classList.remove('open');
                toggle.setAttribute('aria-expanded', 'false');
                toggle.setAttribute('aria-label', 'Abrir menú de navegación');
            });
        });
    }
}
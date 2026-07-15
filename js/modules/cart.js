/**
 * Módulo del Carrito de Compras
 * Maneja la lógica de agregar, eliminar y calcular productos
 * @module cart
 */

import { fetchData, getExchangeUrl } from './api.js';

// ============================================
// ESTADO DEL CARRITO
// ============================================
let cart = [];
let exchangeRate = 1;
const USD_TO_EUR = 0.92; // Fallback si la API falla

// ============================================
// FUNCIONES PRINCIPALES
// ============================================

/**
 * Inicializa el carrito y sus event listeners
 */
export function initCart() {
    // Escuchar evento de agregar al carrito
    document.addEventListener('addToCart', (e) => {
        addToCart(e.detail);
    });
    
    // Escuchar cambios en la zona de entrega
    const zoneSelect = document.getElementById('zoneSelect');
    if (zoneSelect) {
        zoneSelect.addEventListener('change', updateCart);
    }
    
    // Escuchar conversión a EUR
    const convertBtn = document.getElementById('convertBtn');
    if (convertBtn) {
        convertBtn.addEventListener('click', convertToEur);
    }
    
    // Cargar tipo de cambio
    loadExchangeRate();
}

/**
 * Agrega un producto al carrito
 * @param {Object} product - Producto a agregar
 */
function addToCart(product) {
    // Usar find() para buscar el producto en el carrito
    const existing = cart.find(item => item.id === product.id);
    
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCart();
    showFeedback(`✅ Agregado: ${product.name}`);
}

/**
 * Actualiza la interfaz del carrito
 * Usa map(), reduce() y template literals
 */
function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const subtotalSpan = document.getElementById('subtotal');
    const shippingSpan = document.getElementById('shipping');
    const totalSpan = document.getElementById('total');
    const eurTotalSpan = document.getElementById('eurTotal');
    
    // Calcular subtotal con reduce()
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    
    // Obtener costo de envío
    const shippingCost = parseFloat(document.getElementById('zoneSelect')?.value) || 0;
    const total = subtotal + shippingCost;
    
    // Renderizar items del carrito
    if (cart.length === 0) {
        cartItems.innerHTML = '<li class="cart-empty">🛒 El carrito está vacío</li>';
    } else {
        // Usar map() para generar HTML
        cartItems.innerHTML = cart.map(item => `
            <li>
                <span>${item.name} <strong>x${item.quantity}</strong></span>
                <span>
                    $${(item.price * item.quantity).toFixed(2)}
                    <button class="cart-remove" data-id="${item.id}" aria-label="Eliminar ${item.name}">
                        ✕
                    </button>
                </span>
            </li>
        `).join('');
        
        // Agregar event listeners a botones de eliminar
        document.querySelectorAll('.cart-remove').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.dataset.id);
                cart = cart.filter(item => item.id !== id);
                updateCart();
                showFeedback(`🗑️ Producto eliminado`);
            });
        });
    }
    
    // Actualizar totales
    subtotalSpan.textContent = `$${subtotal.toFixed(2)}`;
    shippingSpan.textContent = `$${shippingCost.toFixed(2)}`;
    totalSpan.textContent = `$${total.toFixed(2)}`;
    
    // Limpiar conversión EUR cuando se actualiza el carrito
    if (eurTotalSpan) {
        eurTotalSpan.textContent = '';
    }
}

/**
 * Convierte el total a Euros usando ExchangeRate-API
 */
async function convertToEur() {
    try {
        // Si no tenemos tipo de cambio, cargarlo
        if (exchangeRate === 1) {
            await loadExchangeRate();
        }
        
        const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const shippingCost = parseFloat(document.getElementById('zoneSelect')?.value) || 0;
        const total = (subtotal + shippingCost) * exchangeRate;
        
        const eurTotalSpan = document.getElementById('eurTotal');
        if (eurTotalSpan) {
            eurTotalSpan.textContent = `≈ €${total.toFixed(2)} EUR`;
            showFeedback(`💶 Conversión a Euros realizada`);
        }
    } catch (error) {
        console.error('Error en conversión:', error);
        showFeedback('⚠️ Error al convertir a Euros');
    }
}

/**
 * Carga el tipo de cambio desde la API
 */
async function loadExchangeRate() {
    try {
        const result = await fetchData(getExchangeUrl());
        
        if (result.success && result.data?.rates?.EUR) {
            exchangeRate = result.data.rates.EUR;
        } else {
            // Fallback si la API falla
            exchangeRate = USD_TO_EUR;
            console.warn('Usando tipo de cambio de respaldo:', exchangeRate);
        }
    } catch (error) {
        exchangeRate = USD_TO_EUR;
        console.warn('Error cargando tipo de cambio, usando respaldo:', error);
    }
}

/**
 * Muestra un feedback visual al usuario
 * @param {string} message - Mensaje a mostrar
 */
function showFeedback(message) {
    // Eliminar feedback existente
    const existing = document.querySelector('.feedback-toast');
    if (existing) {
        existing.remove();
    }
    
    const feedback = document.createElement('div');
    feedback.className = 'feedback-toast';
    feedback.textContent = message;
    feedback.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 12px 24px;
        background: var(--color-primary, #3E2723);
        color: white;
        border-radius: 12px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.15);
        font-weight: 600;
        z-index: 999;
        animation: fadeInUp 0.3s ease;
        max-width: 90%;
    `;
    
    document.body.appendChild(feedback);
    
    // Eliminar después de 2.5 segundos
    setTimeout(() => {
        feedback.style.opacity = '0';
        feedback.style.transform = 'translateY(-10px)';
        feedback.style.transition = 'all 0.3s ease';
        setTimeout(() => feedback.remove(), 300);
    }, 2500);
}
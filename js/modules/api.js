/**
 * Módulo de Configuración de APIs
 * Centraliza todas las URLs y funciones de petición
 * @module api
 */

// ============================================
// CONFIGURACIÓN DE APIS
// ============================================
const API_BASE = {
    WEATHER: 'https://api.open-meteo.com/v1/forecast',
    QUOTE: 'https://api.quotable.io/random',
    EXCHANGE: 'https://api.exchangerate-api.com/v4/latest/USD'
};

// ============================================
// FUNCIÓN GENÉRICA DE PETICIÓN
// ============================================

/**
 * Realiza una petición fetch con manejo de errores
 * @param {string} url - URL a consumir
 * @param {Object} options - Opciones de fetch (headers, method, etc.)
 * @returns {Promise<Object>} - { success: boolean, data: any, error: string }
 */
export async function fetchData(url, options = {}) {
    try {
        const response = await fetch(url, options);
        
        // Verificar si la respuesta es exitosa
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status} - ${response.statusText}`);
        }
        
        const data = await response.json();
        return { success: true, data };
        
    } catch (error) {
        console.error('Error en la petición:', error.message);
        return { 
            success: false, 
            error: error.message 
        };
    }
}

// ============================================
// URLs DE LAS APIs
// ============================================

/**
 * Obtiene la URL del clima en Quito (Open-Meteo)
 * @returns {string} URL completa con parámetros
 */
export function getWeatherUrl() {
    const params = new URLSearchParams({
        latitude: '-0.1807',
        longitude: '-78.4678',
        current_weather: 'true',
        timezone: 'America/Guayaquil',
        forecast_days: '1'
    });
    return `${API_BASE.WEATHER}?${params.toString()}`;
}

/**
 * Obtiene la URL de frases inspiracionales (Quotable)
 * @returns {string} URL de la API
 */
export function getQuoteUrl() {
    return API_BASE.QUOTE;
}

/**
 * Obtiene la URL de tipo de cambio (ExchangeRate-API)
 * @returns {string} URL de la API
 */
export function getExchangeUrl() {
    return API_BASE.EXCHANGE;
}
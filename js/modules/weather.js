/**
 * Módulo del Clima
 * Consume la API de Open-Meteo para mostrar el clima en Quito
 * @module weather
 */

import { fetchData, getWeatherUrl } from './api.js';

// ============================================
// MAPEO DE CÓDIGOS DE CLIMA
// ============================================
const WEATHER_MAP = {
    0: { icon: '☀️', text: 'Despejado' },
    1: { icon: '🌤️', text: 'Parcialmente nublado' },
    2: { icon: '⛅', text: 'Nublado' },
    3: { icon: '☁️', text: 'Muy nublado' },
    45: { icon: '🌫️', text: 'Niebla' },
    48: { icon: '🌫️', text: 'Niebla' },
    51: { icon: '🌦️', text: 'Llovizna ligera' },
    53: { icon: '🌦️', text: 'Llovizna moderada' },
    55: { icon: '🌧️', text: 'Llovizna intensa' },
    61: { icon: '🌧️', text: 'Lluvia ligera' },
    63: { icon: '🌧️', text: 'Lluvia moderada' },
    65: { icon: '🌧️', text: 'Lluvia intensa' },
    80: { icon: '🌧️', text: 'Lluvia ligera' },
    81: { icon: '🌧️', text: 'Lluvia moderada' },
    82: { icon: '⛈️', text: 'Lluvia intensa' }
};

// ============================================
// FUNCIÓN PRINCIPAL
// ============================================

/**
 * Carga y muestra el clima actual en Quito
 */
export async function loadWeather() {
    const weatherIcon = document.getElementById('weatherIcon');
    const weatherInfo = document.getElementById('weatherInfo');
    
    // Mostrar estado de carga
    weatherIcon.textContent = '⏳';
    weatherInfo.textContent = 'Cargando clima...';
    
    try {
        // Consumir API con async/await
        const result = await fetchData(getWeatherUrl());
        
        if (!result.success) {
            throw new Error(result.error || 'Error al cargar el clima');
        }
        
        const { data } = result;
        
        if (data.current_weather) {
            const temp = data.current_weather.temperature;
            const code = data.current_weather.weathercode;
            
            // Buscar descripción del clima
            const weather = WEATHER_MAP[code] || { 
                icon: '🌡️', 
                text: 'Clima variado' 
            };
            
            weatherIcon.textContent = weather.icon;
            weatherInfo.textContent = `${weather.text} | ${Math.round(temp)}°C`;
        } else {
            throw new Error('Datos de clima no disponibles');
        }
        
    } catch (error) {
        console.error('Error en loadWeather:', error.message);
        // Fallback amigable
        weatherIcon.textContent = '🌤️';
        weatherInfo.textContent = 'Clima en Quito: 18°C (aprox)';
    }
}
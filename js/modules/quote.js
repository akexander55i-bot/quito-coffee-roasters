/**
 * Módulo de Frases Inspiracionales
 * Consume la API de Quotable para frases del día
 * @module quote
 */

import { fetchData, getQuoteUrl } from './api.js';

// ============================================
// FRASES DE RESPALDO (FALLBACK)
// ============================================
const FALLBACK_QUOTES = [
    { content: 'El café es poesía en una taza', author: 'Anónimo' },
    { content: 'Donde hay café, hay esperanza', author: 'Proverbio' },
    { content: 'El café es el mejor amigo del escritor', author: 'Anónimo' },
    { content: 'Una taza de café y el mundo se ve mejor', author: 'Anónimo' }
];

// ============================================
// FUNCIÓN PRINCIPAL
// ============================================

/**
 * Carga y muestra una frase inspiracional
 */
export async function loadQuote() {
    const quoteText = document.getElementById('quoteText');
    const quoteAuthor = document.getElementById('quoteAuthor');
    
    // Mostrar estado de carga
    quoteText.textContent = '⏳ Cargando frase...';
    quoteAuthor.textContent = '';
    
    try {
        // Consumir API con async/await
        const result = await fetchData(getQuoteUrl());
        
        if (!result.success) {
            throw new Error(result.error || 'Error al cargar la frase');
        }
        
        const { data } = result;
        
        // Verificar datos de la API
        if (data.content && data.author) {
            quoteText.textContent = `"${data.content}"`;
            quoteAuthor.textContent = `— ${data.author}`;
        } else {
            throw new Error('Datos de frase incompletos');
        }
        
    } catch (error) {
        console.error('Error en loadQuote:', error.message);
        
        // Usar frase de respaldo aleatoria
        const fallback = FALLBACK_QUOTES[Math.floor(Math.random() * FALLBACK_QUOTES.length)];
        quoteText.textContent = `"${fallback.content}"`;
        quoteAuthor.textContent = `— ${fallback.author}`;
    }
}
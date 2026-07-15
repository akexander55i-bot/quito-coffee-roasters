/**
 * Módulo del Formulario de Contacto
 * Maneja validación en tiempo real y envío del formulario
 * @module contact
 */

// ============================================
// FUNCIÓN PRINCIPAL
// ============================================

/**
 * Inicializa el formulario de contacto
 */
export function initContact() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    const inputs = form.querySelectorAll('input, textarea');
    
    // Validación en tiempo real con eventos blur e input
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            validateField(input);
        });
        
        input.addEventListener('input', () => {
            // Si el campo tiene error, validar al escribir
            if (input.classList.contains('error')) {
                validateField(input);
            }
        });
    });
    
    // Manejar envío del formulario
    form.addEventListener('submit', handleSubmit);
}

// ============================================
// VALIDACIÓN DE CAMPOS
// ============================================

/**
 * Valida un campo del formulario
 * @param {HTMLElement} input - Elemento input a validar
 * @returns {boolean} - true si es válido
 */
function validateField(input) {
    const id = input.id;
    const value = input.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Validar según el campo
    switch (id) {
        case 'contactName':
            if (value.length < 3) {
                isValid = false;
                errorMessage = 'El nombre debe tener al menos 3 caracteres';
            }
            break;
            
        case 'contactEmail':
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                isValid = false;
                errorMessage = 'Ingresa un email válido (ej: nombre@dominio.com)';
            }
            break;
            
        case 'contactPhone':
            // Validación flexible: permite espacios y guiones
            const cleaned = value.replace(/[\s\-]/g, '');
            if (value && !/^[0-9]{10}$/.test(cleaned)) {
                isValid = false;
                errorMessage = 'El teléfono debe tener 10 dígitos';
            }
            break;
            
        case 'contactMessage':
            if (value.length < 10) {
                isValid = false;
                errorMessage = 'El mensaje debe tener al menos 10 caracteres';
            }
            break;
    }
    
    // Mostrar/ocultar error
    const errorSpan = document.getElementById(id + 'Error');
    if (errorSpan) {
        if (!isValid) {
            errorSpan.textContent = errorMessage;
            errorSpan.classList.add('visible');
            input.classList.add('error');
            input.setAttribute('aria-invalid', 'true');
        } else {
            errorSpan.textContent = '';
            errorSpan.classList.remove('visible');
            input.classList.remove('error');
            input.removeAttribute('aria-invalid');
        }
    }
    
    return isValid;
}

// ============================================
// MANEJO DEL ENVÍO
// ============================================

/**
 * Maneja el envío del formulario
 * @param {Event} e - Evento de submit
 */
function handleSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const inputs = form.querySelectorAll('input, textarea');
    let isValid = true;
    
    // Validar todos los campos requeridos
    inputs.forEach(input => {
        if (input.hasAttribute('required') && input.id !== 'contactPhone') {
            if (!validateField(input)) {
                isValid = false;
            }
        }
    });
    
    if (isValid) {
        // Simular envío exitoso
        showFormFeedback(
            '✅ ¡Mensaje enviado correctamente! Te contactaremos pronto.',
            'success'
        );
        form.reset();
        
        // Limpiar estados de error
        inputs.forEach(input => {
            input.classList.remove('error');
            input.removeAttribute('aria-invalid');
            const errorSpan = document.getElementById(input.id + 'Error');
            if (errorSpan) {
                errorSpan.classList.remove('visible');
                errorSpan.textContent = '';
            }
        });
    } else {
        showFormFeedback(
            '⚠️ Por favor, corrige los errores en el formulario.',
            'error'
        );
    }
}

/**
 * Muestra feedback del formulario
 * @param {string} message - Mensaje a mostrar
 * @param {string} type - Tipo de mensaje (success/error)
 */
function showFormFeedback(message, type) {
    const feedback = document.getElementById('formFeedback');
    if (!feedback) return;
    
    feedback.textContent = message;
    feedback.className = `form__feedback ${type}`;
    feedback.style.display = 'block';
    
    // Auto-ocultar después de 5 segundos
    clearTimeout(feedback._timeout);
    feedback._timeout = setTimeout(() => {
        feedback.style.display = 'none';
    }, 5000);
}
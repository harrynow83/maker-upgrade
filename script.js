/*
====================================
OBICO DOCS - JAVASCRIPT
====================================
Tecnología: Vanilla JavaScript (ES6+)
Funcionalidades:
- Toggle modo oscuro/claro
- Menú móvil responsive
- Header auto-hide en scroll
- Botón scroll to top
- Navegación activa automática
- LocalStorage para preferencias
====================================
*/

// ===== INICIALIZACIÓN AL CARGAR LA PÁGINA =====
document.addEventListener('DOMContentLoaded', function() {
    initThemeToggle();
    initMobileMenu();
    initScrollBehavior();
    initScrollToTop();
    initSearchFunctionality();
    initActiveNavigation();
    
    console.log('🚀 Obico Docs iniciado correctamente');
});

// ===== TOGGLE MODO OSCURO/CLARO =====
function initThemeToggle() {
    const themeToggle = document.querySelector('.theme-toggle');
    const body = document.body;
    
    // Cargar tema guardado
    const savedTheme = localStorage.getItem('obico-theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
    }
    
    // Event listener para cambiar tema
    themeToggle.addEventListener('click', function() {
        body.classList.toggle('dark-mode');
        
        // Guardar preferencia en localStorage
        const currentTheme = body.classList.contains('dark-mode') ? 'dark' : 'light';
        localStorage.setItem('obico-theme', currentTheme);
        
        console.log(`🌙 Tema cambiado a: ${currentTheme}`);
    });
}

// ===== MENÚ MÓVIL RESPONSIVE =====
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    
    // Toggle del menú móvil
    menuToggle.addEventListener('click', function() {
        sidebar.classList.toggle('open');
        
        // Cambiar icono del menú (opcional)
        const isOpen = sidebar.classList.contains('open');
        console.log(`📱 Menú móvil: ${isOpen ? 'abierto' : 'cerrado'}`);
    });
    
    // Cerrar sidebar al hacer clic fuera (solo en móviles)
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            // Si el clic no es en el sidebar ni en el botón de menú
            if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
                sidebar.classList.remove('open');
            }
        }
    });
    
    // Cerrar menú al cambiar el tamaño de pantalla
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            sidebar.classList.remove('open');
        }
    });
}

// ===== COMPORTAMIENTO DE SCROLL DEL HEADER =====
function initScrollBehavior() {
    const header = document.querySelector('.header');
    let lastScrollY = window.scrollY;
    let scrollTimeout;
    
    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;
        
        // Debounce para mejor rendimiento
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(function() {
            // Ocultar header al hacer scroll hacia abajo
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                header.classList.add('hidden');
            } 
            // Mostrar header al hacer scroll hacia arriba
            else {
                header.classList.remove('hidden');
            }
            
            lastScrollY = currentScrollY;
        }, 10);
    });
}

// ===== BOTÓN SCROLL TO TOP =====
function initScrollToTop() {
    const scrollToTopBtn = document.querySelector('.scroll-to-top');
    
    // Mostrar/ocultar botón según scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    });
    
    // Funcionalidad del botón
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({ 
            top: 0, 
            behavior: 'smooth' 
        });
        
        console.log('⬆️ Scroll to top activado');
    });
}

// ===== FUNCIONALIDAD DE BÚSQUEDA =====
function initSearchFunctionality() {
    const searchBtn = document.querySelector('.search-btn');
    
    searchBtn.addEventListener('click', function() {
        // TODO: Implementar modal de búsqueda o redirección
        // Por ahora mostramos un alert de placeholder
        
        // Ejemplo de implementación futura:
        showSearchModal();
        // o
     window.location.href = '/search';
        
        alert('🔍 Funcionalidad de búsqueda\n\nImplementar según necesidades:\n- Modal de búsqueda\n- Página de búsqueda\n- Búsqueda en tiempo real');
        
        console.log('🔍 Búsqueda activada');
    });
}



// ===== NAVEGACIÓN ACTIVA AUTOMÁTICA =====
function initActiveNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('h1, h2');
    
    // Función para actualizar navegación activa
    function updateActiveNavigation() {
        let current = '';
        
        // Encontrar la sección actual basada en scroll
        sections.forEach(function(section) {
            const sectionTop = section.offsetTop - 150; // Offset para header
            if (window.scrollY >= sectionTop) {
                current = section.textContent.trim();
            }
        });
        
        // Actualizar clases activas
        navItems.forEach(function(item) {
            item.classList.remove('active');
            
            // Comparar texto del item con sección actual
            if (current && item.textContent.trim().toLowerCase().includes(current.toLowerCase())) {
                item.classList.add('active');
            }
        });
    }
    
    // Escuchar scroll para actualizar navegación
    window.addEventListener('scroll', updateActiveNavigation);
    
    // Ejecutar una vez al cargar
    updateActiveNavigation();
}

// ===== FUNCIONES AUXILIARES =====

// Función para mostrar/ocultar elementos con animación
function toggleElement(element, show = null) {
    if (show === null) {
        show = !element.classList.contains('visible');
    }
    
    if (show) {
        element.classList.add('visible');
    } else {
        element.classList.remove('visible');
    }
}

// Función para smooth scroll a elemento específico
function scrollToElement(elementId, offset = 100) {
    const element = document.getElementById(elementId);
    if (element) {
        const targetPosition = element.offsetTop - offset;
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// Función para detectar si estamos en móvil
function isMobile() {
    return window.innerWidth <= 768;
}

// Función para detectar preferencia de tema del sistema
function getSystemTheme() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
    }
    return 'light';
}

// ===== EVENT LISTENERS ADICIONALES =====

// Escuchar cambios en preferencias de tema del sistema
if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
        // Solo aplicar si no hay preferencia guardada
        if (!localStorage.getItem('obico-theme')) {
            const body = document.body;
            if (e.matches) {
                body.classList.add('dark-mode');
            } else {
                body.classList.remove('dark-mode');
            }
            console.log('🎨 Tema del sistema detectado:', e.matches ? 'oscuro' : 'claro');
        }
    });
}

// ===== FUNCIONALIDADES ADICIONALES =====

// Función para manejar navegación con teclado
function initKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        // ESC para cerrar menú móvil
        if (e.key === 'Escape') {
            const sidebar = document.querySelector('.sidebar');
            if (sidebar.classList.contains('open')) {
                sidebar.classList.remove('open');
            }
        }
        
        // Ctrl/Cmd + K para búsqueda
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            document.querySelector('.search-btn').click();
        }
        
        // Flecha arriba + Ctrl para scroll to top
        if (e.ctrlKey && e.key === 'ArrowUp') {
            e.preventDefault();
            document.querySelector('.scroll-to-top').click();
        }
    });
}

// Función para lazy loading de imágenes (si las hay)
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(function(img) {
            imageObserver.observe(img);
        });
    }
}

// Función para mostrar notificaciones toast (opcional)
function showToast(message, type = 'info', duration = 3000) {
    // Crear elemento toast
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    
    // Estilos inline básicos
    Object.assign(toast.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '12px 20px',
        borderRadius: '8px',
        color: 'white',
        zIndex: '10000',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease',
        backgroundColor: type === 'error' ? '#ef4444' : type === 'success' ? '#10b981' : '#3b82f6'
    });
    
    // Añadir al DOM
    document.body.appendChild(toast);
    
    // Animación de entrada
    setTimeout(() => {
        toast.style.transform = 'translateX(0)';
    }, 100);
    
    // Remover después de duration
    setTimeout(() => {
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }, duration);
}

// Función para manejar enlaces externos
function initExternalLinks() {
    const externalLinks = document.querySelectorAll('a[href^="http"]');
    
    externalLinks.forEach(function(link) {
        // Añadir target="_blank" y rel="noopener noreferrer"
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
        
        // Añadir icono de enlace externo (opcional)
        if (!link.querySelector('.external-icon')) {
            const icon = document.createElement('span');
            icon.className = 'external-icon';
            icon.innerHTML = ' ↗';
            link.appendChild(icon);
        }
    });
}

// Función para copiar código al portapapeles
function initCodeCopy() {
    const codeBlocks = document.querySelectorAll('pre code');
    
    codeBlocks.forEach(function(block) {
        const pre = block.parentElement;
        
        // Crear botón de copiar
        const copyBtn = document.createElement('button');
        copyBtn.className = 'copy-btn';
        copyBtn.innerHTML = '📋 Copiar';
        copyBtn.setAttribute('aria-label', 'Copiar código');
        
        // Estilos del botón
        Object.assign(copyBtn.style, {
            position: 'absolute',
            top: '8px',
            right: '8px',
            background: 'rgba(0,0,0,0.7)',
            color: 'white',
            border: 'none',
            padding: '4px 8px',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '12px'
        });
        
        // Posicionar el pre como relativo
        pre.style.position = 'relative';
        
        // Event listener para copiar
        copyBtn.addEventListener('click', function() {
            const text = block.textContent;
            
            if (navigator.clipboard) {
                navigator.clipboard.writeText(text).then(function() {
                    copyBtn.innerHTML = '✅ Copiado';
                    showToast('Código copiado al portapapeles', 'success');
                    
                    setTimeout(() => {
                        copyBtn.innerHTML = '📋 Copiar';
                    }, 2000);
                });
            } else {
                // Fallback para navegadores antiguos
                const textArea = document.createElement('textarea');
                textArea.value = text;
                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand('copy');
                document.body.removeChild(textArea);
                
                copyBtn.innerHTML = '✅ Copiado';
                setTimeout(() => {
                    copyBtn.innerHTML = '📋 Copiar';
                }, 2000);
            }
        });
        
        pre.appendChild(copyBtn);
    });
}

// Inicializar funcionalidades adicionales
document.addEventListener('DOMContentLoaded', function() {
    initKeyboardNavigation();
    initLazyLoading();
    initExternalLinks();
    initCodeCopy();
});

// ===== PERFORMANCE Y OPTIMIZACIONES =====

// Throttle función para eventos de scroll
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Debounce función para eventos de resize
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===== ANALYTICS Y TRACKING (OPCIONAL) =====

// Función para trackear eventos (conectar con Google Analytics, etc.)
function trackEvent(eventName, eventData = {}) {
    // Ejemplo para Google Analytics 4
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, eventData);
    }
    
    // Ejemplo para otras plataformas
    console.log(`📊 Event tracked: ${eventName}`, eventData);
}

// Trackear navegación
document.addEventListener('click', function(e) {
    if (e.target.matches('.nav-item')) {
        trackEvent('navigation_click', {
            section: e.target.textContent.trim()
        });
    }
    
    if (e.target.matches('.theme-toggle')) {
        trackEvent('theme_toggle', {
            theme: document.body.classList.contains('dark-mode') ? 'dark' : 'light'
        });
    }
});

console.log('✅ MakerUp Docs JavaScript cargado completamente');

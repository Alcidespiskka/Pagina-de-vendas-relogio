/**
 * Luxe Watch - Lógica de Interatividade e Animações
 * Engenharia de Performance e UX Sênior
 */

document.addEventListener("DOMContentLoaded", () => {
    initScrollAnimations();
    initHeaderScrollEffect();
    initSmoothScrollForAnchors();
});

/**
 * Animações de Entrada (Fade-up) com Intersection Observer
 * Substitui de forma extremamente leve e performática as transições do Framer Motion,
 * garantindo uma experiência suave (60fps+) e excelente pontuação no Core Web Vitals.
 */
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll(".fade-up");

    const observerOptions = {
        root: null, // viewport do navegador
        rootMargin: "0px 0px -80px 0px", // ativa ligeiramente antes de entrar totalmente na tela
        threshold: 0.1, // ativado quando 10% do elemento está visível
    };

    const elementObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // Adiciona classe que dispara a transição CSS
                entry.target.classList.add("visible");
                // Para de observar o elemento após a animação ser exibida
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach((element) => {
        elementObserver.observe(element);
    });
}

/**
 * Efeito Dinâmico de Scroll no Header (TopNavBar)
 * Adiciona profundidade visual e melhora o contraste com o conteúdo
 * à medida que o usuário faz a rolagem da página.
 */
function initHeaderScrollEffect() {
    const navbar = document.querySelector(".navbar");
    if (!navbar) return;

    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.style.background = "rgba(13, 14, 18, 0.95)";
            navbar.style.borderBottomColor = "rgba(173, 198, 255, 0.15)";
            navbar.style.boxShadow = "0 4px 30px rgba(0, 0, 0, 0.5)";
        } else {
            navbar.style.background = "rgba(18, 19, 23, 0.8)";
            navbar.style.borderBottomColor = "rgba(65, 71, 85, 0.3)";
            navbar.style.boxShadow = "none";
        }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Execução inicial para checar posição pós-refresh
    handleScroll();
}

/**
 * Rolagem Suave Personalizada para Âncoras
 * Garante compatibilidade perfeita e suavidade em navegadores móveis antigos.
 */
function initSmoothScrollForAnchors() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach((link) => {
        link.addEventListener("click", function (e) {
            const href = this.getAttribute("href");
            if (href === "#") return;

            const targetElement = document.querySelector(href);
            if (targetElement) {
                e.preventDefault();
                
                // Calcula a altura da navbar para compensar no scroll (offset)
                const navbarHeight = document.querySelector(".navbar")?.offsetHeight || 0;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth",
                });
            }
        });
    });
}

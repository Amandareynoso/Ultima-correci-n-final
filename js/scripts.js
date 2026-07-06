window.addEventListener('DOMContentLoaded', () => {
    const pageNav = document.querySelector('body#page-top header nav');
    const menuButton = pageNav?.querySelector('button[aria-controls="menu-principal"]');
    const menuLinks = pageNav?.querySelectorAll('#menu-principal a') || [];

    if (pageNav && menuButton) {
        menuButton.addEventListener('click', () => {
            const isOpen = pageNav.classList.toggle('is-open');
            menuButton.setAttribute('aria-expanded', String(isOpen));
        });

        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                pageNav.classList.remove('is-open');
                menuButton.setAttribute('aria-expanded', 'false');
            });
        });
    }

    const parallaxImage = document.querySelector('.print-scroll-image');

    if (parallaxImage && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const updateParallax = () => {
            const rect = parallaxImage.getBoundingClientRect();
            const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
            const progress = Math.min(1, Math.max(0, (viewportHeight - rect.top) / (viewportHeight + rect.height)));
            const offset = (progress - 0.5) * 150;
            parallaxImage.style.setProperty('--parallax-y', offset.toFixed(2) + 'px');
        };

        updateParallax();
        window.addEventListener('scroll', updateParallax, { passive: true });
        window.addEventListener('resize', updateParallax);
    }

    const backgroundVideos = document.querySelectorAll('video[autoplay][muted]');

    backgroundVideos.forEach(video => {
        video.play().catch(() => {});
    });

    const colorSection = document.querySelector('.seccion-colores');
    const colorPreview = colorSection?.querySelector('.color-preview');
    const colorDescription = colorSection?.querySelector('.color-description');
    const colorButtons = colorSection?.querySelectorAll('.color-options button') || [];
    const desktopColors = window.matchMedia('(min-width: 901px)');
    const colorDescriptions = {
        onyx: 'Elegancia, seguridad y carácter; ideal para espacios modernos donde cada objeto se siente intencional.',
        topaz: 'Frescura, delicadeza y personalidad; perfecto para sumar un detalle original sin perder sofisticación.',
        pearl: 'Calma, claridad y simpleza; pensado para ambientes luminosos donde menos realmente se siente mejor.'
    };

    if (colorPreview && colorButtons.length) {
        const showColorDescription = (color) => {
            if (!colorDescription) return;

            colorDescription.classList.remove('is-visible');
            colorDescription.textContent = colorDescriptions[color] || '';
            void colorDescription.offsetWidth;
            colorDescription.classList.add('is-visible');
        };

        const hideColorDescription = () => {
            if (!colorDescription) return;

            colorDescription.classList.remove('is-visible');
        };

        const setMobileInitialState = () => {
            colorPreview.dataset.selectedColor = 'onyx';
            colorPreview.classList.remove('is-highlighted');
            colorButtons.forEach(button => button.setAttribute('aria-pressed', 'false'));
            hideColorDescription();
        };

        const setDesktopInitialState = () => {
            colorPreview.dataset.selectedColor = '';
            colorButtons.forEach(button => button.setAttribute('aria-pressed', 'false'));
            hideColorDescription();
        };

        const syncColorMode = () => {
            if (desktopColors.matches) {
                setDesktopInitialState();
            } else {
                setMobileInitialState();
            }
        };

        colorButtons.forEach((button, index) => {
            const selectedColor = button.textContent.trim().toLowerCase();

            button.addEventListener('mouseenter', () => {
                if (desktopColors.matches) {
                    showColorDescription(selectedColor);
                }
            });

            button.addEventListener('focus', () => {
                if (desktopColors.matches) {
                    showColorDescription(selectedColor);
                }
            });

            button.addEventListener('click', () => {
                if (desktopColors.matches) {
                    return;
                }

                if (button.getAttribute('aria-pressed') === 'true') {
                    colorPreview.classList.remove('is-highlighted');
                    colorButtons.forEach(option => option.setAttribute('aria-pressed', 'false'));
                    hideColorDescription();
                    return;
                }

                colorPreview.src = button.dataset.colorSrc;
                colorPreview.alt = button.dataset.colorAlt;
                colorPreview.dataset.selectedColor = selectedColor;
                colorPreview.classList.remove('is-highlighted');
                void colorPreview.offsetWidth;
                colorPreview.classList.add('is-highlighted');

                showColorDescription(selectedColor);

                colorButtons.forEach(option => option.setAttribute('aria-pressed', 'false'));
                button.setAttribute('aria-pressed', 'true');
            });
        });

        if (colorSection) {
            colorSection.addEventListener('mouseleave', () => {
                if (desktopColors.matches) {
                    hideColorDescription();
                }
            });
        }

        desktopColors.addEventListener('change', syncColorMode);
        syncColorMode();
    }
});










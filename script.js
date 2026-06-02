document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    /* ==========================================================================
       HEADER SCROLL & ACTIVE LINK
       ========================================================================== */
    const header = document.getElementById('header');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        // Toggle header scrolled styling
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Highlight active link based on scroll position
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    /* ==========================================================================
       MOBILE MENU TOGGLE
       ========================================================================== */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const menuIcon = document.getElementById('menu-icon');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            const isOpen = navMenu.classList.contains('open');
            
            // Switch icon using Lucide dynamically
            if (isOpen) {
                menuIcon.setAttribute('data-lucide', 'x');
            } else {
                menuIcon.setAttribute('data-lucide', 'menu');
            }
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        });

        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                menuIcon.setAttribute('data-lucide', 'menu');
                if (typeof lucide !== 'undefined') {
                    lucide.createIcons();
                }
            });
        });
    }

    /* ==========================================================================
       REAL-TIME STATS SIMULATION (HERO)
       ========================================================================== */
    const generationVal = document.getElementById('generation-value');
    if (generationVal) {
        let baseGen = 5.8;
        setInterval(() => {
            // Simulate slight fluctuations in sunlight generation
            const change = (Math.random() - 0.5) * 0.4;
            baseGen = Math.max(4.2, Math.min(7.8, baseGen + change));
            generationVal.textContent = baseGen.toFixed(1);
        }, 3000);
    }

    /* ==========================================================================
       SOLAR SAVINGS CALCULATOR
       ========================================================================== */
    const billRange = document.getElementById('bill-range');
    const billAmountDisp = document.getElementById('bill-amount');
    const newBillDisp = document.getElementById('new-bill');
    const percentSavedDisp = document.getElementById('percent-saved');
    const savings1YearDisp = document.getElementById('savings-1year');
    const savings25YearsDisp = document.getElementById('savings-25years');
    const panelsQtyDisp = document.getElementById('panels-qty');
    const paybackDisp = document.getElementById('payback-period');
    const treesDisp = document.getElementById('trees-planted');
    const co2Disp = document.getElementById('co2-avoided');
    const propertyRadios = document.querySelectorAll('input[name="property-type"]');

    function calculateSolar() {
        const bill = parseFloat(billRange.value);
        const isCommercial = document.querySelector('input[name="property-type"]:checked').value === 'comercial';
        
        billAmountDisp.textContent = bill.toLocaleString('pt-BR');

        // Solar saves around 90-95% but there is always a connection fee/minimum tariff
        const minFee = isCommercial ? 140 : 55;
        const reductionFactor = 0.08; // Pays 8% of original bill + minimum fee check
        let newBill = bill * reductionFactor;
        if (newBill < minFee) newBill = minFee;
        
        const monthlySavings = bill - newBill;
        const savings1Year = monthlySavings * 12;
        // 25 Years with a realistic 4% energy tariff inflation compound factor
        const savings25Years = monthlySavings * 12 * 25 * 1.35; 
        
        const percentSaved = Math.round((monthlySavings / bill) * 100);

        // Standard 550W panel generates roughly 65 kWh/month in standard Brazilian sun regions
        // Average tariff rate is roughly R$ 0.95 per kWh
        const kwhNeeded = monthlySavings / 0.95;
        const panelsQty = Math.max(2, Math.ceil(kwhNeeded / 65));

        // Investment costs: roughly R$ 2.400 per panel (includes panels, inverter, engineering & installation labor)
        // Basic costs fixed structure: residential R$ 4.500, commercial R$ 9.000
        const fixedStructureCost = isCommercial ? 9000 : 4500;
        const totalInvestment = (panelsQty * 2400) + fixedStructureCost;
        
        // Payback in years
        const paybackYears = totalInvestment / savings1Year;

        // Environmental stats
        const co2AvoidedKg = kwhNeeded * 12 * 0.12; // 0.12 kg CO2 per kWh saved
        const treesPlanted = Math.ceil(co2AvoidedKg / 7.2); // 1 tree absorbs ~7.2kg CO2/year in reforestation standard

        // Render Results
        newBillDisp.textContent = Math.round(newBill).toLocaleString('pt-BR');
        percentSavedDisp.textContent = percentSaved;
        savings1YearDisp.textContent = `R$ ${Math.round(savings1Year).toLocaleString('pt-BR')}`;
        savings25YearsDisp.textContent = `R$ ${Math.round(savings25Years).toLocaleString('pt-BR')}`;
        panelsQtyDisp.textContent = `${panelsQty} Placa${panelsQty > 1 ? 's' : ''}`;
        paybackDisp.textContent = `${paybackYears.toFixed(1)} Ano${paybackYears >= 1.5 ? 's' : ''}`;
        treesDisp.textContent = treesPlanted;
        co2Disp.textContent = `${(co2AvoidedKg / 1000).toFixed(1)}t`;
    }

    if (billRange) {
        billRange.addEventListener('input', calculateSolar);
        
        // Update radio state classes on property type selection change
        propertyRadios.forEach(radio => {
            radio.addEventListener('change', (e) => {
                document.querySelectorAll('.radio-label').forEach(label => {
                    label.classList.remove('active');
                });
                e.target.closest('.radio-label').classList.add('active');
                calculateSolar();
            });
        });

        // Run initial calculation
        calculateSolar();
    }

    /* ==========================================================================
       TESTIMONIALS SLIDER (CAROUSEL)
       ========================================================================== */
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot-indicator');
    const prevBtn = document.getElementById('prev-testimonial');
    const nextBtn = document.getElementById('next-testimonial');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        testimonialCards.forEach(card => card.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        currentSlide = (index + testimonialCards.length) % testimonialCards.length;
        
        testimonialCards[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    function startAutoSlide() {
        slideInterval = setInterval(nextSlide, 7000);
    }

    function stopAutoSlide() {
        clearInterval(slideInterval);
    }

    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            stopAutoSlide();
            startAutoSlide();
        });

        prevBtn.addEventListener('click', () => {
            prevSlide();
            stopAutoSlide();
            startAutoSlide();
        });

        dots.forEach(dot => {
            dot.addEventListener('click', (e) => {
                const index = parseInt(e.target.getAttribute('data-index'));
                showSlide(index);
                stopAutoSlide();
                startAutoSlide();
            });
        });

        // Start Auto Slide
        startAutoSlide();
    }

    /* ==========================================================================
       CONTACT & NEWSLETTER FORM SUBMISSIONS
       ========================================================================== */
    const leadForm = document.getElementById('lead-form');
    const submitBtn = document.getElementById('submit-btn');
    const formSuccess = document.getElementById('form-success');

    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Set sending animation state
            const btnSpan = submitBtn.querySelector('span');
            const btnIcon = submitBtn.querySelector('i');
            const origText = btnSpan.textContent;
            
            btnSpan.textContent = 'Enviando...';
            submitBtn.style.pointerEvents = 'none';
            submitBtn.style.opacity = '0.7';

            if (btnIcon && typeof lucide !== 'undefined') {
                btnIcon.setAttribute('data-lucide', 'loader-2');
                btnIcon.classList.add('animate-spin');
                lucide.createIcons();
            }

            // Simulate server request delay
            setTimeout(() => {
                leadForm.reset();
                formSuccess.style.display = 'flex';
                
                // Restore button
                btnSpan.textContent = origText;
                submitBtn.style.pointerEvents = 'auto';
                submitBtn.style.opacity = '1';
                if (btnIcon && typeof lucide !== 'undefined') {
                    btnIcon.setAttribute('data-lucide', 'send');
                    btnIcon.classList.remove('animate-spin');
                    lucide.createIcons();
                }

                // Hide success notification after 8 seconds
                setTimeout(() => {
                    formSuccess.style.display = 'none';
                }, 8000);
            }, 1800);
        });
    }

    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterSuccess = document.getElementById('newsletter-success');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            newsletterForm.style.display = 'none';
            newsletterSuccess.style.display = 'block';
            
            setTimeout(() => {
                newsletterForm.reset();
                newsletterForm.style.display = 'flex';
                newsletterSuccess.style.display = 'none';
            }, 5000);
        });
    }
});

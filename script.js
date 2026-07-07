document.addEventListener("DOMContentLoaded", () => {
    
    // --- Mobile Navigation Controller ---
    const burgerBtn = document.getElementById("burgerBtn");
    const navLinks = document.getElementById("navLinks");
    
    burgerBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        burgerBtn.classList.toggle("toggle");
    });

    // Close mobile nav when clicking a target link
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            burgerBtn.classList.remove("toggle");
        });
    });

    // --- Typewriter Effect ---
    const TxtType = function(el, toRotate, period) {
        this.toRotate = toRotate;
        this.el = el;
        this.loopNum = 0;
        this.period = parseInt(period, 10) || 2000;
        this.txt = '';
        this.tick();
        this.isDeleting = false;
    };

    TxtType.prototype.tick = function() {
        let i = this.loopNum % this.toRotate.length;
        let fullTxt = this.toRotate[i];

        if (this.isDeleting) {
            this.txt = fullTxt.substring(0, this.txt.length - 1);
        } else {
            this.txt = fullTxt.substring(0, this.txt.length + 1);
        }

        this.el.innerHTML = '<span class="wrap">'+this.txt+'</span>';

        let that = this;
        let delta = 150 - Math.random() * 100;

        if (this.isDeleting) { delta /= 2; }

        if (!this.isDeleting && this.txt === fullTxt) {
            delta = this.period;
            this.isDeleting = true;
        } else if (this.isDeleting && this.txt === '') {
            this.isDeleting = false;
            this.loopNum++;
            delta = 500;
        }

        setTimeout(function() { that.tick(); }, delta);
    };

    const typeElem = document.getElementById("typewriter");
    if(typeElem) {
        const words = JSON.parse(typeElem.getAttribute("data-words"));
        new TxtType(typeElem, words, 2000);
    }

    // --- Scroll Triggered Counter Animation ---
    const counters = document.querySelectorAll(".counter");
    const animateCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute("data-target");
            const count = +counter.innerText;
            const speed = target / 60; // scale progression rate

            if (count < target) {
                counter.innerText = Math.ceil(count + speed);
                setTimeout(animateCounters, 20);
            } else {
                counter.innerText = target;
            }
        });
    };

    // Intersection observer monitoring elements cross view thresholds
    const observerOptions = { threshold: 0.5 };
    const statObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const aboutSection = document.querySelector(".about");
    if(aboutSection) { statObserver.observe(aboutSection); }

    // --- Interactive Accordion Execution (FAQ) ---
    document.querySelectorAll(".faq-question").forEach(question => {
        question.addEventListener("click", () => {
            const currentItem = question.parentElement;
            currentItem.classList.toggle("active");
        });
    });

    // --- UI Back-To-Top Control Visibility Tracking ---
    const backTop = document.getElementById("backToTop");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 600) {
            backTop.classList.add("visible");
        } else {
            backTop.classList.remove("visible");
        }
    });

    // --- Programmatic WhatsApp Object Serializer ---
    const formElement = document.getElementById("whatsappForm");
    
    formElement.addEventListener("submit", (e) => {
        e.preventDefault();

        // Target Checked Option Lists Processing
        const selectedFeatures = [];
        document.querySelectorAll('input[name="features"]:checked').forEach(checkbox => {
            selectedFeatures.push(checkbox.value);
        });

        // Building complete client details configuration parameters mapping
        const clientSpecs = {
            name: document.getElementById("fullName").value,
            whatsapp: document.getElementById("whatsappNum").value,
            email: document.getElementById("email").value,
            business: document.getElementById("businessName").value || "N/A",
            siteName: document.getElementById("websiteName").value || "N/A",
            category: document.getElementById("category").value || "N/A",
            purpose: document.getElementById("purpose").value || "N/A",
            audience: document.getElementById("audience").value || "N/A",
            color: document.getElementById("themeColor").value || "N/A",
            fonts: document.getElementById("fonts").value || "N/A",
            pages: document.getElementById("pages").value || "N/A",
            logo: document.getElementById("logoAvailable").value,
            images: document.getElementById("imagesAvailable").value,
            domain: document.getElementById("needDomain").value,
            hosting: document.getElementById("needHosting").value,
            budget: document.getElementById("budget").value || "N/A",
            deadline: document.getElementById("deadline").value || "N/A",
            links: document.getElementById("exampleLinks").value || "N/A",
            features: selectedFeatures.length > 0 ? selectedFeatures.join(", ") : "None Selected",
            style: document.getElementById("preferredStyle").value,
            notes: document.getElementById("notes").value || "No additional parameters provided."
        };

        // Building the scannable, beautifully formatted text package payload
        const whatsappMessage = 
`⚡ *NEW INBOUND WEB PROJECT SPECIFICATION* ⚡

👤 *CLIENT PROFILE*
• *Name:* ${clientSpecs.name}
• *WhatsApp:* ${clientSpecs.whatsapp}
• *Email:* ${clientSpecs.email}

🏢 *BUSINESS LOGISTICS*
• *Business Name:* ${clientSpecs.business}
• *Desired Website Name:* ${clientSpecs.siteName}
• *Category:* ${clientSpecs.category}

🎯 *STRATEGIC CORE*
• *Purpose:* ${clientSpecs.purpose}
• *Audience:* ${clientSpecs.audience}

🎨 *AESTHETIC PARADIGMS*
• *Style Direction:* ${clientSpecs.style}
• *Color Theme:* ${clientSpecs.color}
• *Fonts:* ${clientSpecs.fonts}

🛠️ *SYSTEM REQUIREMENTS*
• *Pages Count:* ${clientSpecs.pages}
• *Logo Asset Ready:* ${clientSpecs.logo}
• *Images Sourced:* ${clientSpecs.images}
• *Requires Domain:* ${clientSpecs.domain}
• *Requires Hosting:* ${clientSpecs.hosting}
• *Features Required:* ${clientSpecs.features}

💰 *PROJECT MATRIX*
• *Budget Envelope:* ${clientSpecs.budget}
• *Target Deadline:* ${clientSpecs.deadline}
• *Reference Comp Links:* ${clientSpecs.links}

📝 *ADDITIONAL PARAMETERS*
"${clientSpecs.notes}"

---
✅ _Client confirmed information integrity protocol via local portal signature._`;

        // Safe conversion parsing string maps straight to target transmission API
        const targetUrl = `https://wa.me/7080945665?text=${encodeURIComponent(whatsappMessage)}`;
        
        // Execute instant device redirection layout pipeline
        window.open(targetUrl, '_blank');
    });
});
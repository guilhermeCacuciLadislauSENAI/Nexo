document.addEventListener("DOMContentLoaded", function () {

    const navbar = document.querySelector(".navbar");
    const sections = document.querySelectorAll(".section");
    const navLinks = document.querySelectorAll(".navbar a");
    const footerLinks = document.querySelectorAll(".footer a");
    const allLinks = [...navLinks, ...footerLinks];
    const backToTop = document.getElementById("backToTop");

    /* ================= SCROLL SUAVE NAVBAR + FOOTER ================= */
    allLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();

            const targetId = this.getAttribute("href");
            const target = document.querySelector(targetId);

            if (!target) return;

            const offset = 90;
            const elementPosition = target.getBoundingClientRect().top + window.pageYOffset;
            const offsetPosition = elementPosition - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        });
    });

    /* ================= SCROLL EVENTS (NAVBAR + BOTÃO TOPO + LINK ATIVO) ================= */
    window.addEventListener("scroll", function () {

        /* NAVBAR SHADOW */
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

        /* BOTÃO VOLTAR AO TOPO */
        if (window.scrollY > 300) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

        /* LINK ATIVO NAVBAR + FOOTER */
        let current = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute("id");
            }
        });

        allLinks.forEach(link => {
            link.classList.remove("active");

            const href = link.getAttribute("href");
            if (href === "#" + current) {
                link.classList.add("active");
            }
        });
    });

    /* ================= BOTÃO TOPO ================= */
    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    /* ================= ANIMAÇÃO DE ENTRADA SEÇÕES ================= */
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, { threshold: 0.2 });

    sections.forEach(section => {
        observer.observe(section);
    });

});
document.addEventListener("DOMContentLoaded", function() {
    const header = document.getElementById("main-header");
    
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.style.padding = "10px 50px";
            header.style.backgroundColor = "rgba(255, 255, 255, 0.98)";
            header.style.boxShadow = "0 4px 15px rgba(0,0,0,0.1)";
        } else {
            header.style.padding = "15px 50px";
            header.style.backgroundColor = "#ffffff";
            header.style.boxShadow = "0 4px 10px rgba(0,0,0,0.05)";
        }
    });
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const cards = document.querySelectorAll('.service-card');
    cards.forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";
        card.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
        observer.observe(card);
    });
    document.querySelectorAll('.nav-links a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 90; 
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
    const mobileBtn = document.querySelector('.massive-btn.mobile');
    if (mobileBtn) { 
        mobileBtn.addEventListener('click', function(e) {
            e.preventDefault(); // Evitamos que llame directamente sin preguntar

            // Preguntamos al usuario cómo prefiere contactar
            const action = confirm("¿Desea abrir un chat de WhatsApp con nuestros gestores?\n\n• Pulse [ACEPTAR] para WhatsApp.\n• Pulse [CANCELAR] para realizar una Llamada telefónica normal.");

            if (action) {
                window.open('https://wa.me/34615655572?text=Hola,%20visité%20su%20página%20web%20y%20me%20gustaría%20recibir%20asesoramiento%20de%20la%20Gestoría%20Alkanafani.', '_blank');
            } else {
                window.location.href = 'tel:+34615655572';
            }
        });
    }
});
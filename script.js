// Manejo del envío del formulario (Demo Drop)
document.getElementById('demoForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Aquí puedes integrar un servicio de correo o simplemente mostrar un mensaje
    alert('¡Demo recibida! El equipo de A&R de ROELA RECORDS revisará tu material pronto.');
    this.reset();
});

// Efecto de scroll para el Navbar
window.addEventListener('scroll', function() {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(0,0,0,1)';
        nav.style.padding = '15px 5%';
    } else {
        nav.style.background = 'rgba(0,0,0,0.9)';
        nav.style.padding = '20px 5%';
    }
});

// Desplazamiento suave para los links de la navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Configuración del Observador para el efecto de revelado
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
        }
    });
}, observerOptions);

// Seleccionamos las secciones que queremos que tengan el efecto
document.querySelectorAll('section, .s-card, .faq-item').forEach(section => {
    section.classList.add('reveal-hidden');
    observer.observe(section);
});

// Mantener el desplazamiento suave que ya te gustó
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
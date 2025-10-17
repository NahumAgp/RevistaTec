// Datos de las publicaciones
const publicaciones = {
    revista: [
        {
            titulo: "Vol. 15, No. 3 - 2025",
            imagen: "https://images.unsplash.com/photo-1588666309990-d68f08e3d4a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            descripcion: "Innovación tecnológica y desarrollo sostenible: enfoques multidisciplinarios para los desafíos contemporáneos.",
            articulos: "15 Artículos",
            fecha: "Septiembre 2025"
        },
        {
            titulo: "Vol. 15, No. 2 - 2025",
            imagen: "https://images.unsplash.com/photo-1532012197267-da84d127e765?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            descripcion: "Avances en ingeniería y ciencias aplicadas: desde la nanotecnología hasta las macroinfraestructuras.",
            articulos: "12 Artículos",
            fecha: "Junio 2025"
        },
        {
            titulo: "Edición Especial - Túnel de Viento",
            imagen: "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            descripcion: "Investigaciones y aplicaciones del nuevo túnel de viento del Instituto Tecnológico.",
            articulos: "8 Artículos",
            fecha: "Agosto 2025"
        },
        {
            titulo: "Vol. 15, No. 1 - 2025",
            imagen: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            descripcion: "Perspectivas en inteligencia artificial y su aplicación en la industria 4.0.",
            articulos: "10 Artículos",
            fecha: "Marzo 2025"
        }
    ],
    divulgacion: [
        {
            titulo: "Ciencia al Día",
            imagen: "https://quo.mx/wp-content/uploads/2023/08/por-que-es-importante-que-la-ciencia.webp",
            descripcion: "Artículos de divulgación sobre los avances científicos más recientes en lenguaje accesible.",
            frecuencia: "Trimestral",
            desde: "Desde 2018"
        },
        {
            titulo: "Tecnología Futura",
            imagen: "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            descripcion: "Análisis de tecnologías emergentes y su potencial impacto en la sociedad y la industria.",
            frecuencia: "Bimestral",
            desde: "Desde 2020"
        },
        {
            titulo: "Innovación Educativa",
            imagen: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            descripcion: "Propuestas y experiencias en la aplicación de nuevas metodologías educativas en STEM.",
            frecuencia: "Anual",
            desde: "Desde 2022"
        },
        {
            titulo: "Tecnología y Sociedad",
            imagen: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            descripcion: "Reflexiones sobre el impacto de la tecnología en la vida cotidiana y el desarrollo social.",
            frecuencia: "Semestral",
            desde: "Desde 2021"
        }
    ],
    libro: [
        {
            titulo: "50 Años de Innovación",
            imagen: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            descripcion: "Historia del Instituto Tecnológico y su contribución al desarrollo regional y nacional.",
            paginas: "350 páginas",
            año: "2023"
        },
        {
            titulo: "Investigaciones Destacadas",
            imagen: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            descripcion: "Compilación de los proyectos de investigación más relevantes de la última década.",
            paginas: "280 páginas",
            año: "2024"
        },
        {
            titulo: "Protagonistas del Cambio",
            imagen: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            descripcion: "Perfiles de egresados que han transformado sus comunidades mediante la tecnología.",
            paginas: "200 páginas",
            año: "2025"
        },
        {
            titulo: "Tecnología y Desarrollo",
            imagen: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            descripcion: "Análisis del impacto de las innovaciones tecnológicas en el desarrollo económico regional.",
            paginas: "320 páginas",
            año: "2022"
        }
    ]
};

// JavaScript para funcionalidades básicas
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling para enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Generar tarjetas de publicaciones
    generarPublicaciones('revista-carousel', publicaciones.revista, 'revista');
    generarPublicaciones('divulgacion-carousel', publicaciones.divulgacion, 'divulgacion');
    generarPublicaciones('libro-carousel', publicaciones.libro, 'libro');
    
    // Inicializar carruseles
    initCarousels();
});

// Función para generar las tarjetas de publicaciones
function generarPublicaciones(contenedorId, publicaciones, tipo) {
    const contenedor = document.getElementById(contenedorId);
    contenedor.innerHTML = '';
    
    publicaciones.forEach(publicacion => {
        let metaHtml = '';
        
        if (tipo === 'revista') {
            metaHtml = `
                <div class="publicacion-meta">
                    <span>${publicacion.articulos}</span>
                    <span>${publicacion.fecha}</span>
                </div>
            `;
        } else if (tipo === 'divulgacion') {
            metaHtml = `
                <div class="publicacion-meta">
                    <span>${publicacion.frecuencia}</span>
                    <span>${publicacion.desde}</span>
                </div>
            `;
        } else if (tipo === 'libro') {
            metaHtml = `
                <div class="publicacion-meta">
                    <span>${publicacion.paginas}</span>
                    <span>${publicacion.año}</span>
                </div>
            `;
        }
        
        const publicacionHtml = `
            <div class="publicacion-card">
                <div class="publicacion-img">
                    <img src="${publicacion.imagen}" alt="${publicacion.titulo}">
                </div>
                <div class="publicacion-content">
                    <h3>${publicacion.titulo}</h3>
                    <p>${publicacion.descripcion}</p>
                    <a href="revista.html" class="btn btn-primary">${tipo === 'libro' ? 'Leer más' : tipo === 'divulgacion' ? 'Explorar' : 'Leer ahora'}</a>
                    ${metaHtml}
                </div>
            </div>
        `;
        
        contenedor.innerHTML += publicacionHtml;
    });
}

// Función para mover el carrusel
function moveCarousel(carouselId, direction) {
    const carousel = document.getElementById(carouselId);
    const scrollAmount = carousel.querySelector('.publicacion-card').offsetWidth + 32; // 32px es el gap
    carousel.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
}

// Inicializar carruseles
function initCarousels() {
    // Configuración inicial para cada carrusel
    const carousels = ['revista-carousel', 'divulgacion-carousel', 'libro-carousel'];
    
    carousels.forEach(carouselId => {
        const carousel = document.getElementById(carouselId);
        // Asegurarse de que el scroll empiece desde el inicio
        carousel.scrollLeft = 0;
    });
}

// Actualizar visibilidad de flechas según la posición del scroll
function updateArrowVisibility() {
    const carousels = ['revista-carousel', 'divulgacion-carousel', 'libro-carousel'];
    
    carousels.forEach(carouselId => {
        const carousel = document.getElementById(carouselId);
        const prevBtn = carousel.previousElementSibling;
        const nextBtn = carousel.nextElementSibling;
        
        // Mostrar u ocultar flechas según la posición del scroll
        if (carousel.scrollLeft <= 10) {
            prevBtn.style.opacity = '0.3';
            prevBtn.style.pointerEvents = 'none';
        } else {
            prevBtn.style.opacity = '0.8';
            prevBtn.style.pointerEvents = 'auto';
        }
        
        if (carousel.scrollLeft >= carousel.scrollWidth - carousel.clientWidth - 10) {
            nextBtn.style.opacity = '0.3';
            nextBtn.style.pointerEvents = 'none';
        } else {
            nextBtn.style.opacity = '0.8';
            nextBtn.style.pointerEvents = 'auto';
        }
    });
}

// Event listeners para actualizar la visibilidad de las flechas
document.addEventListener('DOMContentLoaded', function() {
    const carousels = ['revista-carousel', 'divulgacion-carousel', 'libro-carousel'];
    
    carousels.forEach(carouselId => {
        const carousel = document.getElementById(carouselId);
        carousel.addEventListener('scroll', updateArrowVisibility);
    });
    
    // Actualizar visibilidad inicial
    updateArrowVisibility();
    
    // También actualizar en resize
    window.addEventListener('resize', updateArrowVisibility);
});
// Animación de navbar al hacer scroll
document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.querySelector('.navbar');
    const scrollThreshold = 100; // Píxeles a scrollear antes de contraer
    
    function updateNavbar() {
        if (window.scrollY > scrollThreshold) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    // Ejecutar al cargar la página
    updateNavbar();
    
    // Ejecutar al hacer scroll (con throttling para mejor rendimiento)
    let ticking = false;
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(function() {
                updateNavbar();
                ticking = false;
            });
            ticking = true;
        }
    });
    
    // También ejecutar al redimensionar la ventana
    window.addEventListener('resize', updateNavbar);
});

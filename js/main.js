// Funcionalidad del menú móvil
document.addEventListener('DOMContentLoaded', () => {
    const navMenu = document.querySelector('.nav-menu');
    const navToggle = document.createElement('button');
    navToggle.className = 'nav-toggle';
    navToggle.innerHTML = '<i class="fas fa-bars"></i>';
    document.querySelector('.nav').appendChild(navToggle);

    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.innerHTML = navMenu.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });

    // Cerrar menú al hacer clic en un enlace
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });

    // Cerrar menú al hacer scroll
    let lastScrollTop = 0;
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        if (scrollTop > lastScrollTop) {
            navMenu.classList.remove('active');
            navToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
        lastScrollTop = scrollTop;
    });
});

// Mantener la funcionalidad existente del cambio de idioma
document.addEventListener('DOMContentLoaded', () => {
    const translations = {
        es: {
            nav_home: "Inicio",
            nav_about: "Sobre Mí",
            nav_projects: "Proyectos",
            nav_skills: "Habilidades",
            nav_education: "Educación",
            nav_contact: "Contacto",
            hero_greeting: "¡Hola! Soy",
            hero_subtitle: "Desarrollador Full Stack",
            hero_cta_projects: "Ver Proyectos",
            hero_cta_cv: "Descargar CV",
            about_title: "Sobre Mí",
            projects_title: "Proyectos Principales",
            skills_title: "Habilidades Técnicas",
            education_title: "Formación Académica",
            contact_title: "Contacto",
            footer_rights: "Todos los derechos reservados"
        },
        en: {
            nav_home: "Home",
            nav_about: "About",
            nav_projects: "Projects",
            nav_skills: "Skills",
            nav_education: "Education",
            nav_contact: "Contact",
            hero_greeting: "Hi! I'm",
            hero_subtitle: "Full Stack Developer",
            hero_cta_projects: "View Projects",
            hero_cta_cv: "Download CV",
            about_title: "About Me",
            projects_title: "Main Projects",
            skills_title: "Technical Skills",
            education_title: "Education",
            contact_title: "Contact",
            footer_rights: "All rights reserved"
        },
        fr: {
            nav_home: "Accueil",
            nav_about: "À Propos",
            nav_projects: "Projets",
            nav_skills: "Compétences",
            nav_education: "Formation",
            nav_contact: "Contact",
            hero_greeting: "Salut! Je suis",
            hero_subtitle: "Développeur Full Stack",
            hero_cta_projects: "Voir les Projets",
            hero_cta_cv: "Télécharger CV",
            about_title: "À Propos de Moi",
            projects_title: "Projets Principaux",
            skills_title: "Compétences Techniques",
            education_title: "Formation",
            contact_title: "Contact",
            footer_rights: "Tous droits réservés"
        }
    };

    // Función para establecer el idioma
    function setLanguage(lang) {
        document.documentElement.setAttribute('lang', lang);
        localStorage.setItem('preferredLanguage', lang);

        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                element.textContent = translations[lang][key];
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            if (translations[lang] && translations[lang][key]) {
                element.placeholder = translations[lang][key];
            }
        });
    }

    // Configurar los event listeners para el cambio de idioma
    document.querySelectorAll('.language-switcher [data-lang]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const lang = link.getAttribute('data-lang');
            setLanguage(lang);
        });
    });

    // Establecer el idioma preferido al cargar la página
    const preferredLanguage = localStorage.getItem('preferredLanguage') || 'es';
    setLanguage(preferredLanguage);
});

// Detener la animación del fondo después de 12 segundos
setTimeout(() => {
    const aurora = document.querySelector('.aurora-background');
    if (aurora) {
        aurora.style.animation = 'fadeOut 2s forwards';
    }
}, 12000);
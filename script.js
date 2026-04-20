document.addEventListener('DOMContentLoaded', () => {

    // --- NAVEGACIÓN ACTIVA EN SCROLL ---
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // --- TERMINAL INTERACTIVA DE GIT ---
    const cmdBtns = document.querySelectorAll('.cmd-btn');
    const terminalText = document.getElementById('terminal-text');

    const gitCommands = {
        'definicion': 'Git es un sistema de control de versiones distribuido, gratuito y de código abierto, diseñado para rastrear cambios en el código fuente durante el desarrollo de software. Sirve para gestionar el historial de un proyecto, permitiendo a múltiples desarrolladores trabajar simultáneamente, revertir cambios y colaborar sin riesgo de sobrescribir el trabajo de otros.',
        'git init': 'Inicializa un nuevo repositorio Git local.\nCrea un directorio oculto .git donde se almacena todo el historial de versiones de tu proyecto.\n\n> git init\nInitialized empty Git repository in /home/user/project/.git/',
        'git add .': 'Añade todos los archivos modificados o nuevos al área de preparación (staging area).\nPrepara los cambios para ser empaquetados en el próximo commit.\n\n> git add .\n(No output means success)',
        'git commit -m': 'Guarda un "snapshot" o fotografía de los archivos que están en el área de preparación.\nSiempre requiere un mensaje descriptivo.\n\n> git commit -m "Initial commit"\n[master (root-commit) a1b2c3d] Initial commit\n 3 files changed, 100 insertions(+)',
        'git status': 'Muestra el estado actual del directorio de trabajo y del área de preparación.\nTe permite ver qué archivos han sido modificados pero aún no preparados (staged).\n\n> git status\nOn branch master\nnothing to commit, working tree clean',
        'git log': 'Muestra el historial completo de commits del repositorio.\nPermite ver quién hizo qué cambio, cuándo y el mensaje asociado.\n\n> git log\ncommit a1b2c3d9f8...\nAuthor: Dev <dev@hub.com>\nDate:   Sun Apr 19 20:00:00 2026 -0500\n\n    Initial commit'
    };

    let typeInterval;

    cmdBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remover clase active de todos
            cmdBtns.forEach(b => b.classList.remove('active'));
            // Añadir clase active al clickeado
            e.target.classList.add('active');

            const cmd = e.target.getAttribute('data-cmd');
            const textToType = gitCommands[cmd];

            clearInterval(typeInterval);
            terminalText.innerHTML = '';

            let i = 0;
            typeInterval = setInterval(() => {
                if (i < textToType.length) {
                    if (textToType.charAt(i) === '\n') {
                        terminalText.innerHTML += '<br>';
                    } else {
                        terminalText.innerHTML += textToType.charAt(i);
                    }
                    i++;
                } else {
                    clearInterval(typeInterval);
                }
            }, 30); // Velocidad de escritura en ms
        });
    });

    // --- EFECTO 3D PARA TARJETAS DE GITHUB (Vanilla JS Tilt) ---
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            // Posición del ratón relativa a la tarjeta
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Centro de la tarjeta
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Calcular rotación (máximo 10 grados para evitar distorsión extrema)
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });

        card.addEventListener('mouseleave', () => {
            // Resetear transformación suavemente
            card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) translateY(0)`;
        });
    });

    // --- MODAL DE GITHUB ---
    const modalData = {
        'definicion': {
            title: 'Definición de GitHub',
            img: 'assets/github_definicion.png',
            text: 'GitHub es una plataforma de alojamiento web dedicada al control de versiones usando Git. Permite a miles de desarrolladores en todo el mundo colaborar en proyectos open-source y privados. Es esencialmente la red social más grande para programadores, facilitando la integración continua y el despliegue automático.'
        },
        'repositorios': {
            title: 'Repositorios (Repos)',
            img: 'assets/github_repos.png',
            text: 'Un repositorio es el contenedor principal de tu proyecto. Almacena todos los archivos del proyecto y el historial completo de revisiones de Git. GitHub ofrece repositorios públicos y privados de forma gratuita, permitiendo tener tu código seguro y versionado en la nube.'
        },
        'forks': {
            title: 'Forks (Bifurcaciones)',
            img: 'assets/github_forks.png',
            text: 'Hacer un Fork es crear una copia exacta del repositorio de otro usuario en tu propia cuenta. Esto te da libertad absoluta para experimentar, modificar el código y probar cosas nuevas sin afectar el proyecto original bajo ninguna circunstancia.'
        },
        'pull_requests': {
            title: 'Pull Requests (PRs)',
            img: 'assets/github_prs.png',
            text: 'Un Pull Request es el corazón de la colaboración en GitHub. Cuando realizas cambios en tu Fork o rama, abres un PR para solicitar que el dueño del proyecto original integre tus mejoras. Permite revisiones de código exhaustivas y discusiones previas antes de fusionar los cambios.'
        },
        'actions': {
            title: 'GitHub Actions',
            img: 'assets/github_actions.png',
            text: 'GitHub Actions te ayuda a automatizar el ciclo de vida del desarrollo de software (CI/CD). Puedes construir pipelines personalizados para probar y compilar tu código automáticamente en cada commit, e incluso desplegar instantáneamente los cambios a producción a través de máquinas virtuales en los servidores de GitHub.'
        }
    };

    const modal = document.getElementById('github-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalImage = document.getElementById('modal-image');
    const modalText = document.getElementById('modal-text');
    const closeModal = document.querySelector('.modal-close');

    // Click en tarjetas
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const id = card.getAttribute('data-modal');
            if (id && modalData[id]) {
                modalTitle.textContent = modalData[id].title;
                modalImage.src = modalData[id].img;
                modalText.textContent = modalData[id].text;
                modal.classList.add('active');
            }
        });
    });

    // Cerrar modal
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }

    // Cerrar clickeando fuera del modal
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });

});
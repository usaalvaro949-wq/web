<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Álvaro Casla | Creador Audiovisual</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            background-color: #000;
            color: #fff;
            line-height: 1.6;
        }

        /* Navigation */
        nav {
            position: fixed;
            top: 0;
            width: 100%;
            background: rgba(0, 0, 0, 0.8);
            backdrop-filter: blur(10px);
            z-index: 50;
            border-bottom: 1px solid #1a1a1a;
        }

        .nav-container {
            max-width: 1280px;
            margin: 0 auto;
            padding: 0 1.5rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            height: 64px;
        }

        .logo {
            font-size: 1.5rem;
            font-weight: bold;
            background: linear-gradient(to right, #60a5fa, #a855f7);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }

        .nav-links {
            display: none;
            gap: 2rem;
        }

        .nav-links a {
            text-decoration: none;
            color: #fff;
            transition: color 0.3s;
        }

        .nav-links a:hover {
            color: #60a5fa;
        }

        @media (min-width: 768px) {
            .nav-links {
                display: flex;
            }
        }

        .menu-btn {
            display: none;
            background: none;
            border: none;
            color: #fff;
            font-size: 1.5rem;
            cursor: pointer;
        }

        @media (max-width: 767px) {
            .menu-btn {
                display: block;
            }
        }

        /* Hero Section */
        .hero {
            max-width: 1280px;
            margin: 0 auto;
            padding: 8rem 1.5rem 5rem;
            display: grid;
            grid-template-columns: 1fr;
            gap: 3rem;
            align-items: center;
        }

        @media (min-width: 768px) {
            .hero {
                grid-template-columns: 1fr 1fr;
                padding: 8rem 1.5rem 5rem;
            }
        }

        .hero-content h1 {
            font-size: 2.25rem;
            line-height: 1.2;
            margin-bottom: 1.5rem;
            font-weight: bold;
        }

        @media (min-width: 768px) {
            .hero-content h1 {
                font-size: 3.75rem;
            }
        }

        .gradient-text {
            background: linear-gradient(to right, #60a5fa, #a855f7);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }

        .hero-content p {
            font-size: 1.25rem;
            color: #d1d5db;
            margin-bottom: 2rem;
        }

        .hero-buttons {
            display: flex;
            gap: 1rem;
            flex-wrap: wrap;
        }

        .btn {
            padding: 0.75rem 2rem;
            border-radius: 0.5rem;
            font-weight: 600;
            text-decoration: none;
            transition: all 0.3s;
            border: none;
            cursor: pointer;
            font-size: 1rem;
        }

        .btn-primary {
            background-color: #3b82f6;
            color: #fff;
        }

        .btn-primary:hover {
            background-color: #2563eb;
        }

        .btn-secondary {
            border: 1px solid #6b7280;
            color: #fff;
            background: transparent;
        }

        .btn-secondary:hover {
            border-color: #60a5fa;
        }

        .hero-glow {
            display: none;
        }

        @media (min-width: 768px) {
            .hero-glow {
                display: block;
                width: 100%;
                height: 400px;
                background: linear-gradient(to bottom right, #3b82f6, #a855f7, #ec4899);
                border-radius: 1rem;
                opacity: 0.2;
                filter: blur(80px);
            }
        }

        /* Portfolio Section */
        .portfolio {
            background-color: #111;
            padding: 5rem 1.5rem;
        }

        .portfolio-container {
            max-width: 1280px;
            margin: 0 auto;
        }

        .portfolio h2 {
            font-size: 2.25rem;
            text-align: center;
            margin-bottom: 1rem;
        }

        .portfolio-subtitle {
            text-align: center;
            color: #9ca3af;
            margin-bottom: 3rem;
            max-width: 640px;
            margin-left: auto;
            margin-right: auto;
        }

        /* Filters */
        .filters {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 0.75rem;
            margin-bottom: 3rem;
        }

        .filter-btn {
            padding: 0.5rem 1.5rem;
            border-radius: 999px;
            font-weight: 600;
            border: none;
            cursor: pointer;
            transition: all 0.3s;
            background-color: #1f2937;
            color: #d1d5db;
        }

        .filter-btn.active {
            background-color: #3b82f6;
            color: #fff;
        }

        .filter-btn:hover {
            background-color: #374151;
        }

        /* Projects Grid */
        .projects-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 1.5rem;
        }

        @media (min-width: 768px) {
            .projects-grid {
                grid-template-columns: repeat(2, 1fr);
            }
        }

        @media (min-width: 1024px) {
            .projects-grid {
                grid-template-columns: repeat(3, 1fr);
            }
        }

        .project-card {
            border-radius: 0.75rem;
            overflow: hidden;
            cursor: pointer;
            transition: transform 0.3s;
        }

        .project-card:hover {
            transform: translateY(-5px);
        }

        .project-image {
            width: 100%;
            height: 256px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            position: relative;
            overflow: hidden;
            transition: transform 0.3s;
        }

        .project-card:hover .project-image {
            transform: scale(1.1);
        }

        .project-overlay {
            position: absolute;
            inset: 0;
            background: rgba(0, 0, 0, 0.4);
            display: flex;
            align-items: center;
            justify-content: center;
            transition: background 0.3s;
        }

        .project-card:hover .project-overlay {
            background: rgba(0, 0, 0, 0.6);
        }

        .play-icon {
            width: 64px;
            height: 64px;
            color: #fff;
            opacity: 0;
            transition: opacity 0.3s;
            fill: currentColor;
        }

        .project-card:hover .play-icon {
            opacity: 1;
        }

        .project-info {
            background-color: #1f2937;
            padding: 1.5rem;
        }

        .project-title {
            font-size: 1.125rem;
            font-weight: bold;
            margin-bottom: 0.5rem;
            transition: color 0.3s;
        }

        .project-card:hover .project-title {
            color: #60a5fa;
        }

        .project-desc {
            color: #9ca3af;
            font-size: 0.875rem;
        }

        /* Services Section */
        .services {
            max-width: 1280px;
            margin: 0 auto;
            padding: 5rem 1.5rem;
        }

        .services h2 {
            font-size: 2.25rem;
            text-align: center;
            margin-bottom: 3rem;
        }

        .services-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 1.5rem;
        }

        @media (min-width: 768px) {
            .services-grid {
                grid-template-columns: repeat(2, 1fr);
            }
        }

        @media (min-width: 1024px) {
            .services-grid {
                grid-template-columns: repeat(4, 1fr);
            }
        }

        .service-card {
            background-color: rgba(31, 41, 55, 0.5);
            border: 1px solid #374151;
            border-radius: 0.75rem;
            padding: 1.5rem;
            transition: border-color 0.3s;
        }

        .service-card:hover {
            border-color: #3b82f6;
        }

        .service-card h3 {
            color: #60a5fa;
            margin-bottom: 0.5rem;
        }

        .service-card p {
            color: #9ca3af;
        }

        /* Contact Section */
        .contact {
            background-color: #111;
            padding: 5rem 1.5rem;
            text-align: center;
        }

        .contact-container {
            max-width: 1024px;
            margin: 0 auto;
        }

        .contact h2 {
            font-size: 2.25rem;
            margin-bottom: 1.5rem;
        }

        .contact p {
            font-size: 1.25rem;
            color: #d1d5db;
            margin-bottom: 3rem;
        }

        .contact-buttons {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
            justify-content: center;
        }

        @media (min-width: 640px) {
            .contact-buttons {
                flex-direction: row;
            }
        }

        .contact-btn {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.75rem;
            padding: 1rem 2rem;
            border-radius: 0.5rem;
            font-weight: 600;
            text-decoration: none;
            transition: all 0.3s;
            border: 1px solid transparent;
        }

        .contact-btn-primary {
            background-color: #3b82f6;
            color: #fff;
        }

        .contact-btn-primary:hover {
            background-color: #2563eb;
        }

        .contact-btn-secondary {
            background-color: #1f2937;
            color: #fff;
            border-color: #374151;
        }

        .contact-btn-secondary:hover {
            border-color: #3b82f6;
        }

        /* Footer */
        footer {
            border-top: 1px solid #1a1a1a;
            padding: 2rem;
            text-align: center;
            color: #6b7280;
        }

        /* Modal */
        .modal {
            display: none;
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.8);
            z-index: 100;
            align-items: center;
            justify-content: center;
            padding: 1rem;
        }

        .modal.active {
            display: flex;
        }

        .modal-content {
            background-color: #111;
            border-radius: 1rem;
            max-width: 672px;
            width: 100%;
            padding: 2rem;
            border: 1px solid #374151;
            max-height: 90vh;
            overflow-y: auto;
        }

        .modal-image {
            width: 100%;
            height: 256px;
            border-radius: 0.5rem;
            margin-bottom: 1.5rem;
        }

        .modal-title {
            font-size: 1.5rem;
            font-weight: bold;
            margin-bottom: 0.5rem;
        }

        .modal-desc {
            color: #9ca3af;
            margin-bottom: 1.5rem;
        }

        .close-btn {
            width: 100%;
            background-color: #3b82f6;
            color: #fff;
            padding: 0.75rem;
            border-radius: 0.5rem;
            font-weight: 600;
            border: none;
            cursor: pointer;
            transition: background-color 0.3s;
        }

        .close-btn:hover {
            background-color: #2563eb;
        }
    </style>
</head>
<body>
    <!-- Navigation -->
    <nav>
        <div class="nav-container">
            <div class="logo">Álvaro Casla</div>
            <div class="nav-links">
                <a href="#portfolio">Portfolio</a>
                <a href="#servicios">Servicios</a>
                <a href="#contacto">Contacto</a>
            </div>
            <button class="menu-btn" id="menuBtn">☰</button>
        </div>
    </nav>

    <!-- Hero Section -->
    <section class="hero">
        <div class="hero-content">
            <h1>Creador de <span class="gradient-text">Contenido Audiovisual</span></h1>
            <p>Transformo ideas en historias visuales impactantes. Desde eventos corporativos hasta contenido viral, creo experiencias audiovisuales que cautivan.</p>
            <div class="hero-buttons">
                <a href="#contacto" class="btn btn-primary">Trabajar Conmigo</a>
                <a href="#portfolio" class="btn btn-secondary">Ver Portfolio</a>
            </div>
        </div>
        <div class="hero-glow"></div>
    </section>

    <!-- Portfolio Section -->
    <section id="portfolio" class="portfolio">
        <div class="portfolio-container">
            <h2>Mi Portfolio</h2>
            <p class="portfolio-subtitle">Explora una selección de mis trabajos más destacados. Cada proyecto refleja mi pasión por la calidad y la innovación audiovisual.</p>

            <div class="filters">
                <button class="filter-btn active" data-filter="todos">Todos</button>
                <button class="filter-btn" data-filter="eventos">Eventos</button>
                <button class="filter-btn" data-filter="corporativos">Corporativos</button>
                <button class="filter-btn" data-filter="publicidad">Publicidad</button>
                <button class="filter-btn" data-filter="redes_sociales">Redes Sociales</button>
            </div>

            <div class="projects-grid" id="projectsGrid">
                <!-- Proyectos se generarán con JavaScript -->
            </div>
        </div>
    </section>

    <!-- Services Section -->
    <section id="servicios" class="services">
        <h2>Servicios</h2>
        <div class="services-grid">
            <div class="service-card">
                <h3>Producción de Eventos</h3>
                <p>Grabación profesional de eventos corporativos y sociales</p>
            </div>
            <div class="service-card">
                <h3>Publicidad</h3>
                <p>Spots y anuncios publicitarios creativos e impactantes</p>
            </div>
            <div class="service-card">
                <h3>Contenido Redes Sociales</h3>
                <p>Reels, TikToks y contenido viral optimizado</p>
            </div>
            <div class="service-card">
                <h3>Video Corporativo</h3>
                <p>Videos institucionales y presentaciones de empresas</p>
            </div>
        </div>
    </section>

    <!-- Contact Section -->
    <section id="contacto" class="contact">
        <div class="contact-container">
            <h2>Conectemos</h2>
            <p>¿Tienes un proyecto en mente? Me encantaría hablar sobre cómo puedo ayudarte a contar tu historia.</p>
            <div class="contact-buttons">
                <a href="mailto:alvarocaslag@gmail.com" class="contact-btn contact-btn-primary">
                    ✉️ alvarocaslag@gmail.com
                </a>
                <a href="https://www.linkedin.com/in/alvarocasla" target="_blank" class="contact-btn contact-btn-secondary">
                    🔗 LinkedIn ↗
                </a>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer>
        <p>© 2025 Álvaro Casla. Creador de Contenido Audiovisual. Todos los derechos reservados.</p>
    </footer>

    <!-- Modal -->
    <div class="modal" id="modal">
        <div class="modal-content">
            <div class="modal-image" id="modalImage"></div>
            <h3 class="modal-title" id="modalTitle"></h3>
            <p class="modal-desc" id="modalDesc"></p>
            <button class="close-btn" onclick="closeModal()">Cerrar</button>
        </div>
    </div>

    <script>
        const projects = [
            { id: 1, title: 'Evento Corporativo - Conferencia Tech', category: 'eventos', image: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', description: 'Cobertura completa de evento corporativo con múltiples ángulos' },
            { id: 2, title: 'Publicidad - Marca de Moda', category: 'publicidad', image: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', description: 'Spot publicitario para campaña de verano' },
            { id: 3, title: 'Reel Instagram - Tendencia', category: 'redes_sociales', image: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', description: 'Contenido viral para redes sociales' },
            { id: 4, title: 'Video Corporativo - Presentación', category: 'corporativos', image: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', description: 'Vídeo de presentación empresarial profesional' },
            { id: 5, title: 'Contenido Redes - TikTok', category: 'redes_sociales', image: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)', description: 'Series de contenido corto para TikTok' },
            { id: 6, title: 'Evento - Lanzamiento de Producto', category: 'eventos', image: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)', description: 'Grabación y edición del evento de lanzamiento' },
            { id: 7, title: 'Anuncio - E-commerce', category: 'publicidad', image: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)', description: 'Spot publicitario para tienda online' },
            { id: 8, title: 'Video Testimonial - Cliente', category: 'corporativos', image: 'linear-gradient(135deg, #ff9a56 0%, #ff6a88 100%)', description: 'Video testimonial de cliente satisfecho' }
        ];

        let activeFilter = 'todos';

        function renderProjects() {
            const grid = document.getElementById('projectsGrid');
            grid.innerHTML = '';
            
            const filtered = activeFilter === 'todos' ? projects : projects.filter(p => p.category === activeFilter);
            
            filtered.forEach(project => {
                const card = document.createElement('div');
                card.className = 'project-card';
                card.innerHTML = `
                    <div class="project-image" style="background: ${project.image}">
                        <div class="project-overlay">
                            <svg class="play-icon" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z"/>
                            </svg>
                        </div>
                    </div>
                    <div class="project-info">
                        <div class="project-title">${project.title}</div>
                        <div class="project-desc">${project.description}</div>
                    </div>
                `;
                card.onclick = () => openModal(project);
                grid.appendChild(card);
            });
        }

        function openModal(project) {
            const modal = document.getElementById('modal');
            document.getElementById('modalImage').style.background = project.image;
            document.getElementById('modalTitle').textContent = project.title;
            document.getElementById('modalDesc').textContent = project.description;
            modal.classList.add('active');
        }

        function closeModal() {
            document.getElementById('modal').classList.remove('active');
        }

        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                activeFilter = btn.dataset.filter;
                renderProjects();
            });
        });

        document.getElementById('modal').addEventListener('click', (e) => {
            if (e.target === document.getElementById('modal')) {
                closeModal();
            }
        });

        renderProjects();
    </script>
</body>
</html>
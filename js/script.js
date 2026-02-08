document.addEventListener('DOMContentLoaded', () => {
    // Theme switcher
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Check for saved theme preference
    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-mode');
        themeToggle.checked = true;
    }

    themeToggle.addEventListener('change', () => {
        if (themeToggle.checked) {
            body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light');
        }
    });

    // Smooth scrolling for anchor links within the same page (only for index.html)
    if (window.location.pathname === '/' || window.location.pathname.endsWith('index.html')) {
        const anchorLinks = document.querySelectorAll('.nav-links a[href^="#"], .hero .cta-button[href^="#"]');
        for (const link of anchorLinks) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);

                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            });
        }
    }


    // Add some subtle scroll animations
    const animatedElements = document.querySelectorAll('.about-content, .portfolio-grid, form, .skills-grid');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(element);
    });



    // Portfolio Modal Functionality
    const modal = document.getElementById('portfolioModal');
    const closeBtn = document.querySelector('.close-modal');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    // Project data
    const projectData = {
        1: {
            title: 'Project 1 Sistem Absensi Berbasis Web',
            description: 'Project 1 ini saya buat bersama rekan saya untuk memenuhi tugas akhir dari Mata Kuliah Rekayasa Perangkat Lunak. Sistem Absensi Berbasis Web ini memungkinkan pengguna untuk melakukan absensi secara online dengan fitur-fitur seperti Profil pengguna, laporan absensi, dan notifikasi, web ini saya buat menggunakan bahasa pemrograman HTML, CSS, dan JavaScript, dikarenakan saya hanya membuat frontend nya saja maka untuk backend nya web masih dalam tahap pemgembangan.',
            tech: 'HTML, CSS, JavaScript',
            link: 'https://github.com/zalfamulki/ProjectAbsensi.git'
        },
        2: {
            title: 'Project 2 Sistem To Do List',
            description: 'Project 2 ini saya buat untuk memenuhi task/tugas akhir pada Coding Camp revou. Sistem To Do List ini memungkinkan pengguna untuk membuat daftar tugas harian, mengelola tugas, dan menandai tugas yang telah selesai, lalu bisa juga untuk memfilter agar memudahkan dalam mengelola tugas, menggunakan bahasa pemrograman HTML, CSS, dan JavaScript dengan ui yang menarik dan unik serta interaktif juga, kedepannya saya ingin mengembangkan web ini untuk membantu pengguna dalam mengelola tugas harian mereka.',
            tech: 'HTML, CSS, JavaScript',
            link: 'https://github.com/Revou-Coding-Camp/codingcamp-21-jul-25-zalfamulki.git'
        },
        3: {
            title: 'Project 3 Rundown Acara',
            description: 'Project 3 ini saya buat sebagai bentuk apresiasi dan surprise terhadap relationship yang telah terjalin selama ini, project ini saya buat dengan tujuan untuk memberikan kesan dan kebahagiaan kepada orang yang saya cintai, web ini menggunakan bahasa pemrograman HTML, CSS, dan JavaScript, lalu web ini juga penuh dengan interaktifitas dan animasi yang menarik dengan menambahkan juga lagu yang kita sukai, dan tidak lupa juga album kenangan.',
            tech: 'HTML, CSS, JavaScript',
            link: 'https://github.com/zalfamulki/rundown.git'
        }
    };

    // Open modal when portfolio item is clicked
    portfolioItems.forEach(item => {
        item.addEventListener('click', (event) => {
            // Check if the clicked element or its parent is the 'view-project-btn'
            if (event.target.classList.contains('view-project-btn') || event.target.closest('.view-project-btn')) {
                // If it's the view project button, let the default link behavior happen
                return;
            }

            const projectId = item.getAttribute('data-id');
            const project = projectData[projectId];

            if (project) {
                document.getElementById('modal-title').textContent = project.title;
                document.getElementById('modal-description').textContent = project.description;
                document.getElementById('modal-tech').textContent = project.tech;
                document.getElementById('modal-img').src = item.querySelector('img').src;
                document.getElementById('modal-link').href = project.link;

                modal.classList.add('show');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Close modal
    closeBtn.addEventListener('click', closeModal);

    function closeModal() {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }

    // Close modal when clicking outside of it
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.classList.contains('show')) {
            closeModal();
        }
    });
});

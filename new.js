document.addEventListener('DOMContentLoaded', function() {
            const hamburger = document.getElementById('hamburger');
            const nav = document.getElementById('nav');
            const overlay = document.getElementById('overlay');
            
            // Функция для открытия/закрытия меню
            function toggleMenu() {
                hamburger.classList.toggle('active');
                nav.classList.toggle('active');
                overlay.classList.toggle('active');
                
                // Блокировка прокрутки тела при открытом меню
                if (nav.classList.contains('active')) {
                    document.body.style.overflow = 'hidden';
                } else {
                    document.body.style.overflow = '';
                }
            }
            
            // Обработчик клика по гамбургеру
            hamburger.addEventListener('click', toggleMenu);
            
            // Обработчик клика по оверлею
            overlay.addEventListener('click', toggleMenu);
            
            // Закрытие меню при клике на ссылку
            const navLinks = document.querySelectorAll('nav ul li a');
            navLinks.forEach(link => {
                link.addEventListener('click', function() {
                    hamburger.classList.remove('active');
                    nav.classList.remove('active');
                    overlay.classList.remove('active');
                    document.body.style.overflow = '';
                });
            });
            
            // Закрытие меню при изменении размера окна (если перешли на десктопный вид)
            window.addEventListener('resize', function() {
                if (window.innerWidth > 768) {
                    hamburger.classList.remove('active');
                    nav.classList.remove('active');
                    overlay.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        });
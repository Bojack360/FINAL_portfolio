document.addEventListener('DOMContentLoaded', function() {
 
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const inquiries = formData.get('inquiries');
            
           
            if (!name || !email || !inquiries) {
                alert('Please fill in all fields.');
                return;
            }
            
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            
            alert('Thank you for your message! I will get back to you soon.');
            contactForm.reset();
        });
    }

    
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.style.color = '#fff';
            link.style.fontWeight = 'bold';
        }
    });

    
    const progressBars = document.querySelectorAll('.progress');
    progressBars.forEach(progress => {
        const width = progress.getAttribute('data-width');
        
        setTimeout(() => {
            progress.style.width = width + '%';
        }, 100);
    });

    
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.project-item, .service-item, .skill-item, .contact-form, .about-content p');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.style.opacity = '1';
                element.style.animationPlayState = 'running';
            }
        });
    };

    
    animateOnScroll();
    
    
    window.addEventListener('scroll', animateOnScroll);
});
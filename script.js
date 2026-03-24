// Initialize Animation on Scroll (AOS)
document.addEventListener('DOMContentLoaded', () => {
    AOS.init({
        once: true,
        offset: 50,
        duration: 800,
        easing: 'ease-in-out-cubic',
    });

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Typewriter Effect
    const phrases = [
        "Machine Learning Enthusiast",
        "Data Analyst",
        "AI Problem Solver",
        "Future Tech Leader"
    ];
    
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typewriterElement = document.getElementById('typewriter');
    
    // Typing speeds
    const typeSpeed = 100;
    const deleteSpeed = 50;
    const delayBetweenPhrases = 2000;
    
    function typeEffect() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typewriterElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }
        
        // Determine what happens next based on state
        let nextTimeout = isDeleting ? deleteSpeed : typeSpeed;
        
        if (!isDeleting && charIndex === currentPhrase.length) {
            // Finished typing word, wait before deleting
            nextTimeout = delayBetweenPhrases;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // Finished deleting, move to next word
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            nextTimeout = 500; // brief pause before new word
        }
        
        setTimeout(typeEffect, nextTimeout);
    }
    
    // Start typing effect
    setTimeout(typeEffect, 1000);
});
// script.js
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const responseMsg = document.getElementById('responseMsg');
    
    // Simple button animation
    const btn = this.querySelector('button');
    btn.innerText = "Sending...";
    btn.style.opacity = "0.7";

    setTimeout(() => {
        btn.innerText = "Send Message";
        btn.style.opacity = "1";
        responseMsg.style.color = "#4ade80";
        responseMsg.innerText = `Success! Thanks for reaching out, ${name}.`;
        this.reset();
    }, 1500);
});

// Adding a subtle reveal animation on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    sections.forEach(sec => {
        const top = window.scrollY;
        const offset = sec.offsetTop - 400;
        if (top >= offset) {
            sec.style.opacity = "1";
            sec.style.transform = "translateY(0)";
        }
    });
});
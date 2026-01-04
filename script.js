document.addEventListener("DOMContentLoaded", () => {
    
    const tl = gsap.timeline();
    
    tl.to("#progress-bar", {
        width: "100%",
        duration: 2,
        ease: "power2.inOut"
    })
    .to("#loader", {
        opacity: 0,
        duration: 0.5,
        onComplete: () => {
            document.getElementById('loader').style.display = 'none';
        }
    })
    .to("header", {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out"
    })
    .from(".border-tech", {
        scale: 0.9,
        opacity: 0,
        duration: 0.8
    }, "-=0.5");

    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_#@";
    
    document.querySelectorAll('h1, h2').forEach(header => {
        if(!header.dataset.value) header.dataset.value = header.innerText;

        header.onmouseover = event => {
            let iterations = 0;
            const interval = setInterval(() => {
                event.target.innerText = event.target.innerText
                    .split("")
                    .map((letter, index) => {
                        if(index < iterations) {
                            return event.target.dataset.value[index];
                        }
                        return letters[Math.floor(Math.random() * 26)]
                    })
                    .join("");
                
                if(iterations >= event.target.dataset.value.length) { 
                    clearInterval(interval);
                }
                
                iterations += 1 / 3;
            }, 30);
        }
    });

    if (window.VANTA) {
        VANTA.NET({
            el: "#vanta-bg",
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.00,
            minWidth: 200.00,
            scale: 1.00,
            scaleMobile: 1.00,
            color: 0x3d3d3d,       
            backgroundColor: 0x050505, 
            points: 12.00,
            maxDistance: 22.00,
            spacing: 18.00,
            showDots: true
        });
    }

    if (window.VanillaTilt) {
        VanillaTilt.init(document.querySelectorAll(".tilt-card"), {
            max: 15,
            speed: 400,
            glare: true,
            "max-glare": 0.2,
            scale: 1.02
        });
    }

    const dateElement = document.getElementById('date-display');
    if (dateElement) {
        const date = new Date();
        dateElement.innerText = date.toISOString().split('T')[0];
    }
});
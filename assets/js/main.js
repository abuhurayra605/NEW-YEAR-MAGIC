const canvas = document.getElementById("particles");

if (canvas) {
    const ctx = canvas.getContext("2d");

    if (ctx) {
        let particles = [];
        const mobile = window.matchMedia("(max-width: 700px)").matches;
        const particleCount = mobile ? 35 : 75;

        function resize() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            particles = Array.from({ length: particleCount }, () => ({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2 + 0.4,
                speed: Math.random() * 0.6 + 0.15,
                alpha: Math.random()
            }));
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            ctx.shadowBlur = mobile ? 3 : 8;
            ctx.shadowColor = "#168bff";

            particles.forEach(p => {
                p.y -= p.speed;
                p.alpha += (Math.random() - 0.5) * 0.04;

                if (p.y < 0) {
                    p.y = canvas.height;
                    p.x = Math.random() * canvas.width;
                }

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(100,185,255,${Math.max(0.1, Math.min(1, p.alpha))})`;
                ctx.fill();
            });

            requestAnimationFrame(animate);
        }

        resize();
        animate();
        window.addEventListener("resize", resize);
    }
}

function startJourney() {
    const btn = document.getElementById("startBtn");
    if (!btn) return;

    btn.innerHTML = "OPENING YOUR SURPRISE ✨";
    btn.disabled = true;

    const welcome = document.querySelector(".welcome");
    if (welcome) {
        welcome.style.transition = "1s";
        welcome.style.opacity = "0";
    }

    setTimeout(() => {
        window.location.href = "letter.html";
    }, 1000);
}

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particles = Array.from({length:100}, () => ({
        x: Math.random()*canvas.width,
        y: Math.random()*canvas.height,
        size: Math.random()*2+0.4,
        speed: Math.random()*0.6+0.15,
        alpha: Math.random()
    }));
}

function animate() {
    ctx.clearRect(0,0,canvas.width,canvas.height);

    particles.forEach(p => {
        p.y -= p.speed;
        p.alpha += (Math.random()-.5)*.04;

        if(p.y < 0) {
            p.y = canvas.height;
            p.x = Math.random()*canvas.width;
        }

        ctx.beginPath();
        ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
        ctx.fillStyle = `rgba(100,185,255,${Math.max(.1,Math.min(1,p.alpha))})`;
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#168bff";
        ctx.fill();
    });

    requestAnimationFrame(animate);
}

resize();
animate();
window.addEventListener("resize",resize);

function startJourney() {
    const btn = document.getElementById("startBtn");
    btn.innerHTML = "OPENING YOUR SURPRISE ✨";
    btn.disabled = true;

    document.querySelector(".welcome").style.transition = "1s";
    document.querySelector(".welcome").style.opacity = "0";

    setTimeout(() => {
        window.location.href = "letter.html";
    },1000);
}


// 1. Lógica del Contador
function updateTimer() {
    const start = new Date(START_DATE).getTime();
    const now = new Date().getTime();
    const distance = now - start;

    if (distance < 0) {
        document.getElementById("counter").innerHTML = "El amor está por comenzar...";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("counter").innerHTML = 
        `${days} Días, ${hours} Horas, ${minutes} Min y ${seconds} Seg`;
}

setInterval(updateTimer, 1000);
updateTimer();

// 2. Lógica del Árbol (Canvas)
const canvas = document.getElementById('treeCanvas');
const ctx = canvas.getContext('2d');

// Ajustar tamaño del canvas
canvas.width = window.innerWidth > 600 ? 600 : window.innerWidth - 40;
canvas.height = 400;

function drawHeart(x, y, size, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-size / 2, -size / 2, -size, size / 3, 0, size);
    ctx.bezierCurveTo(size, size / 3, size / 2, -size / 2, 0, 0);
    ctx.fill();
    ctx.restore();
}

function drawBranch(startX, startY, length, angle, branchWidth, depth) {
    ctx.beginPath();
    ctx.save();
    ctx.translate(startX, startY);
    ctx.rotate(angle * Math.PI / 180);
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -length);
    ctx.strokeStyle = '#5d4037'; // Color tronco
    ctx.lineWidth = branchWidth;
    ctx.stroke();

    if (length < 10) {
        // Dibujar hojas (corazones) al final de las ramas
        drawHeart(0, -length, 10 + Math.random() * 5, '#ff4d6d');
        ctx.restore();
        return;
    }

    // Recursividad para crear ramas
    drawBranch(0, -length, length * 0.75, angle - 20, branchWidth * 0.7, depth + 1);
    drawBranch(0, -length, length * 0.75, angle + 20, branchWidth * 0.7, depth + 1);
    
    ctx.restore();
}

// Iniciar animación del árbol
let growStep = 0;
function animateTree() {
    if (growStep < 100) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        // El árbol crece cambiando la longitud inicial
        drawBranch(canvas.width / 2, canvas.height, growStep, 0, 10, 0);
        growStep += 1.5; // Velocidad de crecimiento
        requestAnimationFrame(animateTree);
    } else {
        // Dibujar estático una vez termina de crecer
        drawBranch(canvas.width / 2, canvas.height, 100, 0, 10, 0);
    }
}

// Iniciar animación
setTimeout(animateTree, 500);

// 3. Corazones flotantes en el fondo
function createFloatingHearts() {
    const bg = document.getElementById('bg-hearts');
    const heart = document.createElement('div');
    heart.classList.add('heart-bg');
    heart.innerHTML = '❤';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 4 + 's'; 
    heart.style.fontSize = Math.random() * 20 + 10 + 'px';
    
    bg.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 8000);
}

setInterval(createFloatingHearts, 300);

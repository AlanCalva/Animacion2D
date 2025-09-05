const canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");

// ---------------- Tamaño fijo del canvas ----------------
const canvas_width = 600;
const canvas_height = 400;

canvas.width = canvas_width;
canvas.height = canvas_height;
canvas.style.background = "#ff8";

// ---------------- Clase Circle ----------------
class Circle {
  constructor(x, y, radius, color, text, speed) {
    this.posX = x;
    this.posY = y;
    this.radius = radius;
    this.color = color;
    this.text = text;
    this.speed = speed;
    this.dx = 1 * this.speed;
    this.dy = 1 * this.speed;
  }

  draw(context) {
    context.beginPath();
    context.strokeStyle = this.color;
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = "20px Arial";
    context.fillText(this.text, this.posX, this.posY);
    context.lineWidth = 2;
    context.arc(this.posX, this.posY, this.radius, 0, Math.PI * 2, false);
    context.stroke();
    context.closePath();
  }

  update(context) {
    this.draw(context);

    // Rebote en los bordes
    if (this.posX + this.radius > canvas_width || this.posX - this.radius < 0) {
      this.dx = -this.dx;
    }

    if (this.posY + this.radius > canvas_height || this.posY - this.radius < 0) {
      this.dy = -this.dy;
    }

    this.posX += this.dx;
    this.posY += this.dy;
  }
}

// ---------------- Función para color aleatorio ----------------
function getRandomColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

// ---------------- Generar 10 círculos aleatorios ----------------
let arrayCircle = [];

for (let i = 0; i < 10; i++) {
  let randomRadius = Math.floor(Math.random() * 50 + 20);

  let randomX =
    Math.random() * (canvas_width - 2 * randomRadius) + randomRadius;
  let randomY =
    Math.random() * (canvas_height - 2 * randomRadius) + randomRadius;

  let speed = Math.floor(Math.random() * 5 + 1); // velocidad aleatoria
  let randomColor = getRandomColor(); // color distinto

  let miCirculo = new Circle(randomX, randomY, randomRadius, randomColor, i + 1, speed);
  arrayCircle.push(miCirculo);
}

// ---------------- Animación ----------------
let updateCircle = function () {
  requestAnimationFrame(updateCircle);
  ctx.clearRect(0, 0, canvas_width, canvas_height);

  for (let i = 0; i < arrayCircle.length; i++) {
    arrayCircle[i].update(ctx);
  }
};

updateCircle();

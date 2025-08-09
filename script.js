    
    const canvas = document.getElementById("myCanvas");
    const scoreDisplay = document.getElementById("score");
    const resultDisplay = document.getElementById("result");

    let score = 0;
    const maxScore = 30;
    let radius = 15;
    let x = Math.floor(Math.random() * (385 - 15 + 1)) + 15;
    let y = Math.floor(Math.random() * (385 - 15 + 1)) + 15;
    let gameOver = false;

    const ctx = canvas.getContext("2d");

    function draw() {
      ctx.clearRect(0, 0, 400, 400);
      if (!gameOver) {
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = "red";
        ctx.fill();
      }
    }

    function isInsideCircle(clickX, clickY) {
      const dx = clickX - x;
      const dy = clickY - y;
      return dx * dx + dy * dy <= radius * radius;
    }

    function getRandomRadius() {
      return Math.floor(Math.random() * (20 - 10 + 1)) + 10;
    }

    canvas.addEventListener("click", (e) => {
      if (gameOver) return;

      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      if (isInsideCircle(clickX, clickY)) {
        score++;
        scoreDisplay.textContent = score;

        if (score >= maxScore) {
          gameOver = true;
          resultDisplay.textContent = "ゲームクリア！おめでとうございます！";
          draw();
          return;
        }

        radius = getRandomRadius();

        x = Math.floor(Math.random() * (400 - radius * 2)) + radius;
        y = Math.floor(Math.random() * (400 - radius * 2)) + radius;

        draw();
      }
    });

    draw();
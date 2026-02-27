// Initialize game elements
const canvas = document.getElementById('farm-canvas');
const ctx = canvas.getContext('2d');
const moneyDisplay = document.getElementById('money');

// Set canvas dimensions
canvas.width = 500;
canvas.height = 500;

// Game state
let gameState = {
  money: 100,
  grid: Array(10).fill().map(() => Array(10).fill(null)), // 10x10 grid
  seeds: 10
};

// Draw the grid
function drawGrid() {
  const cellSize = canvas.width / gameState.grid.length;

  for (let row = 0; row < gameState.grid.length; row++) {
    for (let col = 0; col < gameState.grid[row].length; col++) {
      const x = col * cellSize;
      const y = row * cellSize;

      // Draw soil
      ctx.fillStyle = '#8B4513';
      ctx.fillRect(x, y, cellSize, cellSize);

      // Draw grid lines
      ctx.strokeStyle = '#5D2906';
      ctx.strokeRect(x, y, cellSize, cellSize);

      // Draw plant if exists
      const cell = gameState.grid[row][col];
      if (cell) {
        ctx.fillStyle = cell.type === 'seed' ? '#32CD32' : '#228B22';
        ctx.beginPath();
        ctx.arc(x + cellSize / 2, y + cellSize / 2, cellSize / 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
}

// Handle click to plant seed
canvas.addEventListener('click', (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const cellSize = canvas.width / gameState.grid.length;
  const col = Math.floor(x / cellSize);
  const row = Math.floor(y / cellSize);

  if (row >= 0 && row < gameState.grid.length && col >= 0 && col < gameState.grid[0].length) {
    if (!gameState.grid[row][col] && gameState.seeds > 0) {
      gameState.grid[row][col] = { type: 'seed', plantedAt: Date.now() };
      gameState.seeds--;
      updateUI();
      drawGrid();
    }
  }
});

// Update UI elements
function updateUI() {
  moneyDisplay.textContent = gameState.money;
}

// Initialize the game
drawGrid();
updateUI();

// Shop button event
document.getElementById('buy-seed').addEventListener('click', () => {
  if (gameState.money >= 10) {
    gameState.money -= 10;
    gameState.seeds += 1;
    updateUI();
  }
});
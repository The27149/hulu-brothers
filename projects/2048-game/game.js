class Game2048 {
    constructor() {
        this.gridSize = 4;
        this.cellSize = 100;
        this.gap = 15;
        this.grid = [];
        this.score = 0;
        this.bestScore = parseInt(localStorage.getItem('bestScore2048')) || 0;
        this.gameOver = false;
        this.gameWon = false;
        
        this.tileContainer = document.getElementById('tile-container');
        this.scoreElement = document.getElementById('score');
        this.bestScoreElement = document.getElementById('best-score');
        this.gameMessage = document.getElementById('game-message');
        
        // 检测是否为移动端
        this.isMobile = window.innerWidth <= 520;
        if (this.isMobile) {
            this.cellSize = 70;
            this.gap = 10;
        }
        
        this.init();
    }
    
    init() {
        this.setupInputHandlers();
        this.newGame();
        this.updateBestScore();
    }
    
    newGame() {
        this.grid = Array(this.gridSize).fill(null).map(() => Array(this.gridSize).fill(0));
        this.score = 0;
        this.gameOver = false;
        this.gameWon = false;
        
        this.tileContainer.innerHTML = '';
        this.gameMessage.classList.remove('active');
        
        this.addRandomTile();
        this.addRandomTile();
        this.updateDisplay();
    }
    
    addRandomTile() {
        const emptyCells = [];
        for (let i = 0; i < this.gridSize; i++) {
            for (let j = 0; j < this.gridSize; j++) {
                if (this.grid[i][j] === 0) {
                    emptyCells.push({row: i, col: j});
                }
            }
        }
        
        if (emptyCells.length > 0) {
            const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
            this.grid[randomCell.row][randomCell.col] = Math.random() < 0.9 ? 2 : 4;
            this.createTileElement(randomCell.row, randomCell.col, this.grid[randomCell.row][randomCell.col], true);
        }
    }
    
    createTileElement(row, col, value, isNew = false) {
        const tile = document.createElement('div');
        tile.className = `tile tile-${value}`;
        if (isNew) {
            tile.classList.add('new');
        }
        tile.textContent = value;
        
        // 计算正确的位置
        const left = col * (this.cellSize + this.gap);
        const top = row * (this.cellSize + this.gap);
        
        tile.style.top = `${top}px`;
        tile.style.left = `${left}px`;
        tile.style.width = `${this.cellSize}px`;
        tile.style.height = `${this.cellSize}px`;
        tile.style.fontSize = `${this.cellSize / 2}px`;
        
        // 根据数字大小调整字体
        if (value >= 128) {
            tile.style.fontSize = `${this.cellSize / 2.5}px`;
        }
        if (value >= 1024) {
            tile.style.fontSize = `${this.cellSize / 3}px`;
        }
        
        this.tileContainer.appendChild(tile);
    }
    
    updateDisplay() {
        this.tileContainer.innerHTML = '';
        for (let i = 0; i < this.gridSize; i++) {
            for (let j = 0; j < this.gridSize; j++) {
                if (this.grid[i][j] !== 0) {
                    this.createTileElement(i, j, this.grid[i][j]);
                }
            }
        }
        this.scoreElement.textContent = this.score;
        
        if (this.score > this.bestScore) {
            this.bestScore = this.score;
            localStorage.setItem('bestScore2048', this.bestScore);
            this.updateBestScore();
        }
    }
    
    updateBestScore() {
        this.bestScoreElement.textContent = this.bestScore;
    }
    
    move(direction) {
        if (this.gameOver) return;
        
        let moved = false;
        
        switch (direction) {
            case 'up':
                moved = this.moveUp();
                break;
            case 'down':
                moved = this.moveDown();
                break;
            case 'left':
                moved = this.moveLeft();
                break;
            case 'right':
                moved = this.moveRight();
                break;
        }
        
        if (moved) {
            this.addRandomTile();
            this.updateDisplay();
            
            if (this.checkWin()) {
                this.gameWon = true;
                this.showGameMessage('你赢了！', '继续游戏');
            } else if (this.checkGameOver()) {
                this.gameOver = true;
                this.showGameMessage('游戏结束', '再来一局');
            }
        }
    }
    
    moveLeft() {
        let moved = false;
        for (let i = 0; i < this.gridSize; i++) {
            const row = this.grid[i].filter(val => val !== 0);
            const newRow = [];
            
            for (let j = 0; j < row.length; j++) {
                if (j + 1 < row.length && row[j] === row[j + 1]) {
                    newRow.push(row[j] * 2);
                    this.score += row[j] * 2;
                    j++;
                } else {
                    newRow.push(row[j]);
                }
            }
            
            while (newRow.length < this.gridSize) {
                newRow.push(0);
            }
            
            for (let j = 0; j < this.gridSize; j++) {
                if (this.grid[i][j] !== newRow[j]) {
                    moved = true;
                }
                this.grid[i][j] = newRow[j];
            }
        }
        return moved;
    }
    
    moveRight() {
        let moved = false;
        for (let i = 0; i < this.gridSize; i++) {
            const row = this.grid[i].filter(val => val !== 0).reverse();
            const newRow = [];
            
            for (let j = 0; j < row.length; j++) {
                if (j + 1 < row.length && row[j] === row[j + 1]) {
                    newRow.push(row[j] * 2);
                    this.score += row[j] * 2;
                    j++;
                } else {
                    newRow.push(row[j]);
                }
            }
            
            while (newRow.length < this.gridSize) {
                newRow.push(0);
            }
            
            newRow.reverse();
            
            for (let j = 0; j < this.gridSize; j++) {
                if (this.grid[i][j] !== newRow[j]) {
                    moved = true;
                }
                this.grid[i][j] = newRow[j];
            }
        }
        return moved;
    }
    
    moveUp() {
        let moved = false;
        for (let j = 0; j < this.gridSize; j++) {
            const col = [];
            for (let i = 0; i < this.gridSize; i++) {
                if (this.grid[i][j] !== 0) {
                    col.push(this.grid[i][j]);
                }
            }
            
            const newCol = [];
            for (let i = 0; i < col.length; i++) {
                if (i + 1 < col.length && col[i] === col[i + 1]) {
                    newCol.push(col[i] * 2);
                    this.score += col[i] * 2;
                    i++;
                } else {
                    newCol.push(col[i]);
                }
            }
            
            while (newCol.length < this.gridSize) {
                newCol.push(0);
            }
            
            for (let i = 0; i < this.gridSize; i++) {
                if (this.grid[i][j] !== newCol[i]) {
                    moved = true;
                }
                this.grid[i][j] = newCol[i];
            }
        }
        return moved;
    }
    
    moveDown() {
        let moved = false;
        for (let j = 0; j < this.gridSize; j++) {
            const col = [];
            for (let i = 0; i < this.gridSize; i++) {
                if (this.grid[i][j] !== 0) {
                    col.push(this.grid[i][j]);
                }
            }
            col.reverse();
            
            const newCol = [];
            for (let i = 0; i < col.length; i++) {
                if (i + 1 < col.length && col[i] === col[i + 1]) {
                    newCol.push(col[i] * 2);
                    this.score += col[i] * 2;
                    i++;
                } else {
                    newCol.push(col[i]);
                }
            }
            
            while (newCol.length < this.gridSize) {
                newCol.push(0);
            }
            
            newCol.reverse();
            
            for (let i = 0; i < this.gridSize; i++) {
                if (this.grid[i][j] !== newCol[i]) {
                    moved = true;
                }
                this.grid[i][j] = newCol[i];
            }
        }
        return moved;
    }
    
    checkWin() {
        if (this.gameWon) return false;
        
        for (let i = 0; i < this.gridSize; i++) {
            for (let j = 0; j < this.gridSize; j++) {
                if (this.grid[i][j] === 2048) {
                    return true;
                }
            }
        }
        return false;
    }
    
    checkGameOver() {
        for (let i = 0; i < this.gridSize; i++) {
            for (let j = 0; j < this.gridSize; j++) {
                if (this.grid[i][j] === 0) {
                    return false;
                }
            }
        }
        
        for (let i = 0; i < this.gridSize; i++) {
            for (let j = 0; j < this.gridSize; j++) {
                if (j + 1 < this.gridSize && this.grid[i][j] === this.grid[i][j + 1]) {
                    return false;
                }
                if (i + 1 < this.gridSize && this.grid[i][j] === this.grid[i + 1][j]) {
                    return false;
                }
            }
        }
        
        return true;
    }
    
    showGameMessage(message, buttonText) {
        this.gameMessage.innerHTML = `
            <p>${message}</p>
            <button onclick="newGame()">${buttonText}</button>
        `;
        this.gameMessage.classList.add('active');
    }
    
    setupInputHandlers() {
        document.addEventListener('keydown', (e) => {
            switch (e.key) {
                case 'ArrowUp':
                    e.preventDefault();
                    this.move('up');
                    break;
                case 'ArrowDown':
                    e.preventDefault();
                    this.move('down');
                    break;
                case 'ArrowLeft':
                    e.preventDefault();
                    this.move('left');
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    this.move('right');
                    break;
            }
        });
        
        let touchStartX = 0;
        let touchStartY = 0;
        
        this.tileContainer.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        });
        
        this.tileContainer.addEventListener('touchend', (e) => {
            if (!touchStartX || !touchStartY) return;
            
            const touchEndX = e.changedTouches[0].clientX;
            const touchEndY = e.changedTouches[0].clientY;
            
            const diffX = touchEndX - touchStartX;
            const diffY = touchEndY - touchStartY;
            
            if (Math.abs(diffX) > Math.abs(diffY)) {
                if (Math.abs(diffX) > 30) {
                    if (diffX > 0) {
                        this.move('right');
                    } else {
                        this.move('left');
                    }
                }
            } else {
                if (Math.abs(diffY) > 30) {
                    if (diffY > 0) {
                        this.move('down');
                    } else {
                        this.move('up');
                    }
                }
            }
            
            touchStartX = 0;
            touchStartY = 0;
        });
    }
}

let game;

function newGame() {
    game = new Game2048();
}

document.addEventListener('DOMContentLoaded', () => {
    newGame();
});
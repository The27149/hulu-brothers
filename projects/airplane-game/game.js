class GameEngine {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.width = 600;
        this.height = 800;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
        
        this.gameState = 'idle'; // idle, playing, paused, gameover
        this.score = 0;
        this.lives = 3;
        
        this.player = null;
        this.enemies = [];
        this.bullets = [];
        this.particles = [];
        
        this.keys = {};
        this.lastShot = 0;
        this.shootCooldown = 200;
        
        this.enemySpawnRate = 60;
        this.enemySpawnTimer = 0;
        this.difficulty = 1;
        
        this.scoreElement = document.getElementById('score');
        this.livesElement = document.getElementById('lives');
        this.startBtn = document.getElementById('startBtn');
        this.pauseBtn = document.getElementById('pauseBtn');
        
        this.setupEventListeners();
        this.gameLoop();
    }
    
    setupEventListeners() {
        document.addEventListener('keydown', (e) => {
            this.keys[e.key] = true;
            if (e.key === 'p' || e.key === 'P') {
                this.togglePause();
            }
            if (e.key === ' ') {
                e.preventDefault();
            }
        });
        
        document.addEventListener('keyup', (e) => {
            this.keys[e.key] = false;
        });
        
        this.startBtn.addEventListener('click', () => this.startGame());
        this.pauseBtn.addEventListener('click', () => this.togglePause());
    }
    
    startGame() {
        this.gameState = 'playing';
        this.score = 0;
        this.lives = 3;
        this.difficulty = 1;
        this.player = new Player(this.width / 2, this.height - 100);
        this.enemies = [];
        this.bullets = [];
        this.particles = [];
        this.enemySpawnTimer = 0;
        
        this.startBtn.disabled = true;
        this.pauseBtn.disabled = false;
        
        this.updateUI();
    }
    
    togglePause() {
        if (this.gameState === 'playing') {
            this.gameState = 'paused';
            this.pauseBtn.textContent = '继续';
        } else if (this.gameState === 'paused') {
            this.gameState = 'playing';
            this.pauseBtn.textContent = '暂停';
        }
    }
    
    gameOver() {
        this.gameState = 'gameover';
        this.startBtn.disabled = false;
        this.pauseBtn.disabled = true;
        this.startBtn.textContent = '重新开始';
    }
    
    update() {
        if (this.gameState !== 'playing') return;
        
        // 更新玩家
        this.player.update(this.keys, this.width, this.height);
        
        // 玩家射击
        const now = Date.now();
        if (this.keys[' '] && now - this.lastShot > this.shootCooldown) {
            this.bullets.push(new Bullet(this.player.x, this.player.y - 20));
            this.lastShot = now;
        }
        
        // 生成敌人
        this.enemySpawnTimer++;
        if (this.enemySpawnTimer >= this.enemySpawnRate) {
            this.spawnEnemy();
            this.enemySpawnTimer = 0;
        }
        
        // 增加难度
        if (this.score > 0 && this.score % 500 === 0) {
            this.difficulty = 1 + this.score / 1000;
            this.enemySpawnRate = Math.max(30, 60 - this.difficulty * 5);
        }
        
        // 更新敌人
        this.enemies.forEach((enemy, index) => {
            enemy.update(this.difficulty);
            if (enemy.y > this.height + 50) {
                this.enemies.splice(index, 1);
            }
        });
        
        // 更新子弹
        this.bullets.forEach((bullet, index) => {
            bullet.update();
            if (bullet.y < -20) {
                this.bullets.splice(index, 1);
            }
        });
        
        // 更新粒子
        this.particles.forEach((particle, index) => {
            particle.update();
            if (particle.life <= 0) {
                this.particles.splice(index, 1);
            }
        });
        
        // 碰撞检测
        this.checkCollisions();
        
        // 更新UI
        this.updateUI();
    }
    
    spawnEnemy() {
        const x = Math.random() * (this.width - 60) + 30;
        const type = Math.random() < 0.8 ? 'normal' : 'strong';
        this.enemies.push(new Enemy(x, -50, type));
    }
    
    checkCollisions() {
        // 子弹与敌人碰撞
        this.bullets.forEach((bullet, bIndex) => {
            this.enemies.forEach((enemy, eIndex) => {
                if (this.isColliding(bullet, enemy)) {
                    this.bullets.splice(bIndex, 1);
                    enemy.hp--;
                    if (enemy.hp <= 0) {
                        this.createExplosion(enemy.x, enemy.y, enemy.color);
                        this.enemies.splice(eIndex, 1);
                        this.score += enemy.points;
                    } else {
                        enemy.hit();
                    }
                }
            });
        });
        
        // 玩家与敌人碰撞
        this.enemies.forEach((enemy, index) => {
            if (this.isColliding(this.player, enemy)) {
                this.enemies.splice(index, 1);
                this.createExplosion(enemy.x, enemy.y, '#ff0000');
                this.lives--;
                if (this.lives <= 0) {
                    this.gameOver();
                }
            }
        });
    }
    
    isColliding(obj1, obj2) {
        return obj1.x < obj2.x + obj2.width &&
               obj1.x + obj1.width > obj2.x &&
               obj1.y < obj2.y + obj2.height &&
               obj1.y + obj1.height > obj2.y;
    }
    
    createExplosion(x, y, color) {
        for (let i = 0; i < 15; i++) {
            this.particles.push(new Particle(x, y, color));
        }
    }
    
    updateUI() {
        this.scoreElement.textContent = this.score;
        this.livesElement.textContent = this.lives;
    }
    
    draw() {
        // 清空画布
        this.ctx.fillStyle = '#0a0a1a';
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        // 绘制星星背景
        this.drawStars();
        
        // 绘制玩家
        if (this.player) {
            this.player.draw(this.ctx);
        }
        
        // 绘制敌人
        this.enemies.forEach(enemy => enemy.draw(this.ctx));
        
        // 绘制子弹
        this.bullets.forEach(bullet => bullet.draw(this.ctx));
        
        // 绘制粒子
        this.particles.forEach(particle => particle.draw(this.ctx));
        
        // 绘制游戏状态
        if (this.gameState === 'idle') {
            this.drawMessage('按"开始游戏"开始');
        } else if (this.gameState === 'paused') {
            this.drawMessage('游戏暂停');
        } else if (this.gameState === 'gameover') {
            this.drawMessage(`游戏结束！得分：${this.score}`);
        }
    }
    
    drawStars() {
        for (let i = 0; i < 50; i++) {
            const x = (i * 137) % this.width;
            const y = (i * 253) % this.height;
            const size = (i % 3) + 1;
            this.ctx.fillStyle = `rgba(255, 255, 255, ${0.3 + (i % 5) * 0.1})`;
            this.ctx.beginPath();
            this.ctx.arc(x, y, size, 0, Math.PI * 2);
            this.ctx.fill();
        }
    }
    
    drawMessage(message) {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        this.ctx.fillRect(0, this.height / 2 - 50, this.width, 100);
        this.ctx.fillStyle = '#fff';
        this.ctx.font = 'bold 24px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(message, this.width / 2, this.height / 2 + 8);
    }
    
    gameLoop() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    }
}

class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 40;
        this.height = 40;
        this.speed = 5;
    }
    
    update(keys, canvasWidth, canvasHeight) {
        if (keys['ArrowLeft'] || keys['a'] || keys['A']) {
            this.x -= this.speed;
        }
        if (keys['ArrowRight'] || keys['d'] || keys['D']) {
            this.x += this.speed;
        }
        
        // 边界限制
        this.x = Math.max(this.width / 2, Math.min(canvasWidth - this.width / 2, this.x));
    }
    
    draw(ctx) {
        // 绘制飞机
        ctx.fillStyle = '#4CAF50';
        ctx.beginPath();
        ctx.moveTo(this.x, this.y - this.height / 2);
        ctx.lineTo(this.x - this.width / 2, this.y + this.height / 2);
        ctx.lineTo(this.x + this.width / 2, this.y + this.height / 2);
        ctx.closePath();
        ctx.fill();
        
        // 绘制机翼
        ctx.fillStyle = '#45a049';
        ctx.fillRect(this.x - this.width, this.y + this.height / 4, this.width * 2, 5);
    }
}

class Enemy {
    constructor(x, y, type) {
        this.x = x;
        this.y = y;
        this.type = type;
        this.width = 40;
        this.height = 40;
        this.speed = 2;
        this.hp = type === 'normal' ? 1 : 3;
        this.points = type === 'normal' ? 10 : 30;
        this.color = type === 'normal' ? '#f44336' : '#ff9800';
        this.hitTimer = 0;
    }
    
    update(difficulty) {
        this.y += this.speed * difficulty;
        if (this.hitTimer > 0) {
            this.hitTimer--;
        }
    }
    
    hit() {
        this.hitTimer = 10;
    }
    
    draw(ctx) {
        ctx.fillStyle = this.hitTimer > 0 ? '#fff' : this.color;
        
        if (this.type === 'normal') {
            // 普通敌人 - 圆形
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.width / 2, 0, Math.PI * 2);
            ctx.fill();
        } else {
            // 强力敌人 - 方形
            ctx.fillRect(this.x - this.width / 2, this.y - this.height / 2, this.width, this.height);
            
            // 绘制血量
            ctx.fillStyle = '#fff';
            ctx.font = '12px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(this.hp, this.x, this.y + 4);
        }
    }
}

class Bullet {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 6;
        this.height = 15;
        this.speed = 10;
    }
    
    update() {
        this.y -= this.speed;
    }
    
    draw(ctx) {
        ctx.fillStyle = '#ffff00';
        ctx.fillRect(this.x - this.width / 2, this.y - this.height / 2, this.width, this.height);
    }
}

class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.size = Math.random() * 5 + 2;
        this.speedX = (Math.random() - 0.5) * 8;
        this.speedY = (Math.random() - 0.5) * 8;
        this.life = 30;
    }
    
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life--;
        this.size *= 0.95;
    }
    
    draw(ctx) {
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.life / 30;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

// 初始化游戏
let game;
document.addEventListener('DOMContentLoaded', () => {
    game = new GameEngine();
});
class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
        this.player = null;
        this.cursors = null;
        this.score = 0;
        this.scoreText = null;
    }

    preload() {
        // Carregar assets
        this.load.image('player', 'assets/player.png');
        this.load.image('background', 'assets/background.png');
    }

    create() {
        // Afegir fons
        this.add.image(400, 300, 'background');
        
        // Crear jugador
        this.player = this.physics.add.sprite(400, 500, 'player');
        this.player.setCollideWorldBounds(true);
        
        // Configurar controls
        this.cursors = this.input.keyboard.createCursorKeys();
        
        // Text de puntuació
        this.scoreText = this.add.text(16, 16, 'Puntuació: 0', {
            fontSize: '32px',
            fill: '#fff'
        });
        
        // Afegir física
        this.physics.world.setBoundsCollision(true, true, true, true);
    }

    update() {
        // Moviment del jugador
        if (this.cursors.left.isDown) {
            this.player.setVelocityX(-160);
        } else if (this.cursors.right.isDown) {
            this.player.setVelocityX(160);
        } else {
            this.player.setVelocityX(0);
        }

        if (this.cursors.up.isDown) {
            this.player.setVelocityY(-160);
        } else if (this.cursors.down.isDown) {
            this.player.setVelocityY(160);
        } else {
            this.player.setVelocityY(0);
        }
    }
}

// Configuració del joc
const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'game-container',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    scene: GameScene
};

// Inicialitzar el joc
const game = new Phaser.Game(config);